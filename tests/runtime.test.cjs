const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const three = require('../three.min.js');
const vehicle = require('../vehicle-config.js');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(match => match[1]);

function eventTarget() {
  const listeners = new Map();
  return {
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
    dispatchEvent(event) {
      for (const fn of [...(listeners.get(event.type) || [])]) fn.call(this, event);
    }
  };
}

function element() {
  const classes = new Set();
  return Object.assign(eventTarget(), {
    style: {},
    textContent: '',
    classList: {
      add: name => classes.add(name),
      remove: name => classes.delete(name),
      contains: name => classes.has(name),
      toggle(name, force) {
        const enabled = force === undefined ? !classes.has(name) : !!force;
        if (enabled) classes.add(name); else classes.delete(name);
        return enabled;
      }
    },
    appendChild() {},
    setPointerCapture() {},
    getBoundingClientRect() { return { left:0, top:0, width:200, height:60 }; }
  });
}

function canvas() {
  const gradient = { addColorStop() {} };
  const context = new Proxy({}, {
    get(target, key) {
      if (key in target) return target[key];
      if (key === 'createLinearGradient' || key === 'createRadialGradient') return () => gradient;
      return () => {};
    }
  });
  return Object.assign(element(), { getContext: () => context });
}

function startPreview(width, height) {
  const elements = new Map(), frames = [];
  let renders = 0;
  const document = Object.assign(eventTarget(), {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, element());
      return elements.get(id);
    },
    createElement: name => name === 'canvas' ? canvas() : element(),
    querySelectorAll: () => []
  });
  class Renderer {
    constructor() { this.domElement = canvas(); this.shadowMap = {}; }
    setPixelRatio() {}
    setSize() {}
    render(scene, camera) {
      assert.ok(scene.isScene && camera.isCamera);
      assert.ok(camera.position.toArray().every(Number.isFinite));
      renders++;
    }
  }
  class Clock { getDelta() { return 0.05; } }
  class Event { constructor(type) { this.type = type; } }
  const THREE = { ...three, WebGLRenderer:Renderer, Clock };
  const navigator = { userAgent:width < 860 ? 'Mobile' : 'Desktop' };
  const window = Object.assign(eventTarget(), {
    THREE, Z8Vehicle:vehicle, document, innerWidth:width, innerHeight:height, devicePixelRatio:1
  });
  const context = vm.createContext({
    window, document, navigator, THREE, Event,
    requestAnimationFrame: fn => frames.push(fn),
    setTimeout: () => 1, clearTimeout: () => {}
  });
  scripts.forEach(script => vm.runInContext(script, context));
  window.dispatchEvent(new Event('DOMContentLoaded'));
  const error = document.getElementById('err-banner');
  assert.notEqual(error.style.display, 'block', error.textContent);
  assert.ok(renders > 0, 'Initial scene should render');
  return {
    window, document,
    frame() { const next = frames.shift(); assert.ok(next, 'Animation frame scheduled'); next(); },
    get renders() { return renders; }
  };
}

test('scene initializes and driving updates the HUD on desktop and mobile', () => {
  for (const [width, height] of [[1280,720], [390,844]]) {
    const preview = startPreview(width, height);
    preview.window.dispatchEvent({ type:'keydown', code:'KeyW', preventDefault() {} });
    for (let i=0;i<20;i++) preview.frame();
    assert.ok(Number(preview.document.getElementById('speed-val').textContent) > 0);
    preview.window.dispatchEvent({ type:'keyup', code:'KeyW' });
    preview.window.dispatchEvent({ type:'keydown', code:'Digit3', preventDefault() {} });
    preview.frame();
    assert.ok(preview.document.getElementById('cab-pill').classList.contains('show'));
    assert.ok(preview.renders > 20);
  }
});
