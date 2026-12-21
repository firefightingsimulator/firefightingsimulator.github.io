const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('inline scripts compile and local scripts exist in dependency order', () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const local = [];
  for (const [, attributes, body] of scripts) {
    const src = attributes.match(/\bsrc="\.\/([^"]+)"/);
    if (src) {
      local.push(src[1]);
      assert.ok(fs.existsSync(path.join(root, src[1])), `Missing ${src[1]}`);
    } else {
      assert.doesNotThrow(() => new vm.Script(body, { filename: 'index.html' }));
    }
  }
  assert.deepEqual(local, ['three.min.js', 'vehicle-config.js', 'airport-assets.js', 'aircraft-model.js']);
});

test('static element IDs are unique and referenced controls exist', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  const unique = new Set(ids);
  assert.equal(unique.size, ids.length, 'Duplicate element ID');
  for (const [, id] of html.matchAll(/document\.getElementById\('([^']+)'\)/g)) {
    assert.ok(unique.has(id), `Missing element: ${id}`);
  }
});
