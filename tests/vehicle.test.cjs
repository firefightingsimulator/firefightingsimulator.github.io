const test = require('node:test');
const assert = require('node:assert/strict');
const vehicle = require('../vehicle-config.js');

test('Z8 reference dimensions and axle spacing', () => {
  const { reference: r, model: m } = vehicle;
  assert.deepEqual([r.lengthM, r.widthM, r.heightM], [12.5, 3, 3.8]);
  assert.equal(m.axleZ.length, 4);
  const gaps = m.axleZ.slice(1).map((z, i) => Number((m.axleZ[i] - z).toFixed(3)));
  assert.deepEqual(gaps, [r.tandemSpacingM, r.wheelbaseM, r.tandemSpacingM]);
  assert.ok(m.wheelCenterXM + m.tireWidthM / 2 <= r.widthM / 2 + 1e-9);
  assert.equal(r.axleLoadKg * m.axleZ.length, r.grossMassKg);
});

test('illustrative acceleration meets the published 0–80 bound', () => {
  const dt = 0.001;
  let speed = 0;
  let time = 0;
  while (speed < 80 / 3.6 && time < 60) {
    speed += vehicle.accelerationAt(speed) * dt;
    time += dt;
  }
  assert.ok(time < vehicle.reference.zeroToEightySeconds, `0–80 took ${time}s`);
  assert.ok(vehicle.accelerationAt(0) > vehicle.accelerationAt(80 / 3.6));
});

test('display gears stay within the seven-speed range', () => {
  assert.equal(vehicle.gearForSpeed(0), 1);
  assert.equal(vehicle.gearForSpeed(vehicle.reference.maxSpeedKmh / 3.6), 7);
  assert.equal(vehicle.gearForSpeed(-100), 7);
});

function initialDrive(overrides = {}) {
  return { speed:0, gear:'D', park:false, braking:false, revHoldTimer:0, reverseFromBrake:false, ...overrides };
}

function advance(state, input, seconds) {
  const dt = 0.01;
  for (let i=0; i<Math.round(seconds/dt); i++) {
    state = { ...state, ...vehicle.stepDrive(state, input, dt) };
  }
  return state;
}

test('driving reaches the reference speed bound and respects the speed limit', () => {
  const atTwenty = advance(initialDrive(), { gas:true }, 20);
  assert.ok(atTwenty.speed >= 80/3.6);
  const top = advance(atTwenty, { gas:true }, 120);
  assert.equal(top.speed, vehicle.reference.maxSpeedKmh/3.6);
  assert.equal(top.gear, 'D');
});

test('braking stops without crossing into reverse and parking holds', () => {
  const start = initialDrive({ speed:12 });
  const brake = vehicle.stepDrive(start, { brake:true }, 0.01);
  assert.equal(brake.airBrake, true);
  assert.equal(vehicle.stepDrive({ ...start, ...brake }, { brake:true }, 0.01).airBrake, false);
  const stopped = advance(start, { brake:true }, 2.86);
  assert.equal(stopped.speed, 0);
  const parked = advance(initialDrive({ speed:-1, gear:'R', park:true }), { gas:true }, 1);
  assert.equal(parked.speed, 0);
  assert.equal(parked.braking, true);
});

test('holding the brake at rest selects reverse and a later brake press stops it', () => {
  const reversing = advance(initialDrive(), { brake:true }, 1);
  assert.equal(reversing.gear, 'R');
  assert.ok(reversing.speed < 0);
  const released = advance(reversing, {}, 0.01);
  const stopped = advance(released, { brake:true }, 1);
  assert.equal(stopped.speed, 0);
  assert.equal(stopped.gear, 'R');
  const backedUp = advance(stopped, { gas:true }, 10);
  assert.equal(backedUp.speed, -6.7);
});
