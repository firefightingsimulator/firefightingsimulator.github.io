const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const THREE = require('../three.min.js');
const aircraft = require('../aircraft-model.js');

test('anonymous aircraft have complete, finite geometry and fit the airport scene', () => {
  for (let i=0;i<aircraft.palettes.length;i++) {
    const model = aircraft.createAircraft(THREE, i, { crashed:i===5 });
    const bounds = new THREE.Box3().setFromObject(model.group);
    assert.ok(bounds.min.toArray().concat(bounds.max.toArray()).every(Number.isFinite));
    assert.ok(bounds.min.x < -34 && bounds.max.x > 24);
    assert.ok(bounds.min.z < -28 && bounds.max.z > 28);
    assert.ok(bounds.min.y >= -0.02 && bounds.max.y > 17);
    assert.ok(model.group.getObjectByName('Fuselage'));
    assert.ok(model.group.getObjectByName('Vertical stabilizer'));
    assert.equal(model.group.children.filter(child => child.name === 'Turbofan nacelle').length, 2);
    assert.ok(model.beacons.length > 0);
    model.group.traverse(object => {
      if (object.geometry?.attributes.position) {
        assert.ok(object.geometry.attributes.position.array.every(Number.isFinite));
      }
    });
  }
});

test('aircraft artwork has no airline or aircraft manufacturer labels', () => {
  const source = ['aircraft-model.js', 'index.html'].map(file =>
    fs.readFileSync(path.join(__dirname, '..', file), 'utf8')).join('\n');
  assert.doesNotMatch(source, /AIR CHINA|LUFTHANSA|EVA AIR|EMIRATES|UNITED AIRLINES|TRANSWORLD|EURO AIRLINES|A350|B777|Boeing|Airbus|B-308E|D-AIXA|N775UA/i);
  assert.match(aircraft.createAircraft(THREE, 0).group.name, /^Aircraft SIM \d+$/);
});
