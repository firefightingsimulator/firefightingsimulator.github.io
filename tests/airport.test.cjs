const test = require('node:test');
const assert = require('node:assert/strict');
const THREE = require('../three.min.js');
const assets = require('../airport-assets.js');

test('terminal and ground-support scenery have finite geometry and catalog entries', () => {
  const materials = assets.createMaterials(THREE);
  for (const id of ['airportBus', 'deicingTruck']) {
    const model = assets.createGroundVehicle(THREE, materials, id);
    assert.equal(model.userData.productId, id);
    assert.equal(assets.catalog[id].status, 'scenery');
    const bounds = new THREE.Box3().setFromObject(model);
    assert.ok(!bounds.isEmpty());
    assert.ok(bounds.min.toArray().concat(bounds.max.toArray()).every(Number.isFinite));
  }
  const terminal = assets.createTerminal(THREE, materials);
  assert.ok(new THREE.Box3().setFromObject(terminal).isEmpty() === false);
  const extended = new THREE.Box3().setFromObject(assets.createTerminal(THREE, materials, 438));
  assert.ok(extended.min.z < -219 && extended.max.z > 219);
  assert.ok(new THREE.Box3().setFromObject(terminal).max.z < 190);
  assert.throws(() => assets.createGroundVehicle(THREE, materials, 'airportFireTruck'));
  assert.equal(assets.catalog.airportFireTruck.status, 'planned');
});

test('bridges interpolate within schematic limits and keep independent poses', () => {
  const materials = assets.createMaterials(THREE);
  const first = assets.createBoardingBridge(THREE, materials);
  const second = assets.createBoardingBridge(THREE, materials);
  first.group.position.set(-228, 0, 540);
  first.setPose({ yawDegrees:100, extensionM:-100 });
  assert.deepEqual(first.getTarget(), { yawDegrees:12, extensionM:-4 });
  assert.deepEqual(second.getTarget(), { yawDegrees:0, extensionM:0 });
  first.advance(1);
  assert.ok(first.getPose().yawDegrees > 11);
  assert.ok(first.getPose().extensionM < -3.5);
  assert.ok(first.getFocus().toArray().every(Number.isFinite));
  first.setPose({ yawDegrees:NaN, extensionM:Infinity });
  assert.deepEqual(first.getTarget(), { yawDegrees:0, extensionM:0 });
  first.advance(-1);
  assert.ok(first.getPose().yawDegrees > 11);
});

test('additional catalog vehicles can register their own scenery builder', () => {
  const materials = assets.createMaterials(THREE);
  assert.throws(() => assets.registerGroundVehicle('unknown', () => {}));
  assets.registerGroundVehicle('airportFireTruck', (group, helpers, m) => {
    helpers.box(group, m.white, 0, 1, 0, 2, 2, 4);
  });
  const model = assets.createGroundVehicle(THREE, materials, 'airportFireTruck');
  assert.equal(model.userData.productId, 'airportFireTruck');
  assert.equal(model.children.length, 1);
  assert.throws(() => assets.registerGroundVehicle('airportFireTruck', () => {}));
});
