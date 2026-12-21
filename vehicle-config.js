// Shared Z8 reference data and simplified simulation parameters.
(function (root, factory) {
  var vehicle = factory();
  if (typeof module === 'object' && module.exports) module.exports = vehicle;
  else root.Z8Vehicle = vehicle;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // Source: resource/ziegler-datenblatt-z8-deu-web.pdf, page 1.
  var reference = Object.freeze({
    name: 'ZIEGLER Z-Class Z8',
    lengthM: 12.5,
    widthM: 3.0,
    heightM: 3.8,
    grossMassKg: 52000,
    axleLoadKg: 13000,
    wheelbaseM: 4.5,
    tandemSpacingM: 1.6,
    maxSpeedKmh: 140,
    zeroToEightySeconds: 20,
    stageVPowerKw: 1132,
    euro6PowerKw: 1044,
    transmissionGears: 7,
    waterMaxL: 17000,
    foamMaxL: 2000,
    crewMax: 6
  });

  // The model faces +Z. The origin and tire radius are visual choices.
  var frontAxleZ = 3.35;
  var axleZ = Object.freeze([
    frontAxleZ,
    frontAxleZ - reference.tandemSpacingM,
    frontAxleZ - reference.tandemSpacingM - reference.wheelbaseM,
    frontAxleZ - 2 * reference.tandemSpacingM - reference.wheelbaseM
  ]);
  var model = Object.freeze({
    axleZ: axleZ,
    tireRadiusM: 0.72,
    tireWidthM: 0.52,
    wheelCenterXM: 1.24,
    effectiveWheelbaseM: reference.wheelbaseM + reference.tandemSpacingM
  });

  // An illustrative acceleration curve, calibrated to the published 0-80 bound.
  // It is not a drivetrain model or a measured performance curve.
  function accelerationAt(speedMs) {
    var maxMs = reference.maxSpeedKmh / 3.6;
    var fraction = Math.max(0, Math.min(1, speedMs / maxMs));
    return 1.65 - 1.15 * fraction;
  }

  // Display/audio shift bands are illustrative.
  function gearForSpeed(speedMs) {
    var fraction = Math.max(0, Math.min(1, Math.abs(speedMs) / (reference.maxSpeedKmh / 3.6)));
    return Math.min(reference.transmissionGears, Math.floor(fraction * reference.transmissionGears) + 1);
  }

  // Advance the simplified longitudinal driving state by one frame.
  function stepDrive(current, input, dt) {
    var speed = current.speed, gear = current.gear, hold = current.revHoldTimer || 0;
    var reverseFromBrake = !!current.reverseFromBrake;
    var accel = 0, braking = false;
    if (!(dt > 0) || !Number.isFinite(dt)) {
      return { speed:speed, gear:gear, revHoldTimer:hold, reverseFromBrake:reverseFromBrake,
        acceleration:0, braking:!!current.braking, airBrake:false };
    }
    if (current.park) {
      accel = -Math.sign(speed) * Math.min(5, Math.abs(speed)/dt);
      braking = true;
      hold = 0;
      reverseFromBrake = false;
    } else if (input.gas) {
      hold = 0;
      reverseFromBrake = false;
      if (gear === 'R') accel = -1.05;
      else if (speed < 0) {
        accel = Math.min(4.2, -speed/dt);
        braking = true;
      } else {
        gear = 'D';
        accel = accelerationAt(speed);
      }
    } else if (input.brake) {
      if (speed > 0) {
        accel = -Math.min(4.2, speed/dt);
        braking = true;
        hold = 0;
      } else if (speed < 0 && !reverseFromBrake) {
        accel = Math.min(4.2, -speed/dt);
        braking = true;
        hold = 0;
      } else if (reverseFromBrake) {
        accel = -1.05;
      } else if (gear === 'R') {
        braking = true;
      } else {
        hold += dt;
        if (hold >= 0.25) {
          gear = 'R';
          reverseFromBrake = true;
          accel = -1.05;
        } else braking = true;
      }
    } else {
      hold = 0;
      reverseFromBrake = false;
      accel = -Math.sign(speed) * Math.min(0.18, Math.abs(speed)/dt);
    }
    var airBrake = braking && !current.braking && Math.abs(speed) > 2.5;
    speed += accel * dt;
    if (Math.abs(speed) < 0.001) speed = 0;
    speed = Math.max(-6.7, Math.min(reference.maxSpeedKmh/3.6, speed));
    return { speed:speed, gear:gear, revHoldTimer:hold, reverseFromBrake:reverseFromBrake,
      acceleration:accel, braking:braking, airBrake:airBrake };
  }

  return Object.freeze({
    reference: reference, model: model, accelerationAt: accelerationAt,
    gearForSpeed: gearForSpeed, stepDrive: stepDrive
  });
});
