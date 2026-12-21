// Reusable, illustrative airport scenery for the static Three.js scene.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AirportAssets = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var catalog = Object.freeze({
    z8: Object.freeze({ name:'Z-Class Z8', category:'fire-rescue', status:'simulation' }),
    boardingBridge: Object.freeze({ name:'CIMC Tianda 登机桥', category:'boarding', status:'interactive' }),
    airportBus: Object.freeze({ name:'机场巴士', category:'ground-support', status:'scenery' }),
    deicingTruck: Object.freeze({ name:'飞机除冰车', category:'ground-support', status:'scenery' }),
    airportFireTruck: Object.freeze({ name:'其他机场消防车', category:'fire-rescue', status:'planned' }),
    cateringTruck: Object.freeze({ name:'航空食品车', category:'ground-support', status:'planned' }),
    cargoLoader: Object.freeze({ name:'货物装载设备', category:'ground-support', status:'planned' }),
    bridgeServices: Object.freeze({ name:'桥载电源与空调', category:'boarding', status:'planned' })
  });
  var bridgeLimits = Object.freeze({ yawDegrees:12, extensionM:4 });

  function createMaterials(THREE, glassMaterial, facadeTexture) {
    function standard(color, roughness, metalness) {
      return new THREE.MeshStandardMaterial({ color:color, roughness:roughness, metalness:metalness || 0 });
    }
    return {
      concrete:standard(0xb9c6d1, 0.79), steel:standard(0xdce5ec, 0.34, 0.38),
      roof:standard(0xa6b7c8, 0.4, 0.35), dark:standard(0x26303b, 0.75),
      blue:standard(0x0065a9, 0.38), yellow:standard(0xf4bf25, 0.43),
      glass:glassMaterial || standard(0x285678, 0.22, 0.35),
      facade:new THREE.MeshStandardMaterial({ color:0xffffff, map:facadeTexture || null, roughness:0.24, metalness:0.38 }),
      window:standard(0x214664, 0.19, 0.42), white:standard(0xf0f4f6, 0.4),
      tire:standard(0x161b22, 0.92), hub:standard(0x9caab6, 0.33, 0.6),
      light:new THREE.MeshBasicMaterial({ color:0xffe7a3 })
    };
  }

  function helpers(THREE) {
    function box(parent, material, x, y, z, sx, sy, sz) {
      var mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), material);
      mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true;
      parent.add(mesh); return mesh;
    }
    function cylinder(parent, material, x, y, z, top, bottom, height, segments) {
      var mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, segments || 12), material);
      mesh.position.set(x, y, z); mesh.castShadow = true; parent.add(mesh); return mesh;
    }
    function bar(parent, material, a, b, radius) {
      var start = new THREE.Vector3(a[0], a[1], a[2]);
      var end = new THREE.Vector3(b[0], b[1], b[2]);
      var direction = end.clone().sub(start);
      var mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, direction.length(), 8), material);
      mesh.position.copy(start).add(end).multiplyScalar(0.5);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
      parent.add(mesh); return mesh;
    }
    return { box:box, cylinder:cylinder, bar:bar };
  }

  // A curved terminal roof, glazed elevations and repeated structural members.
  function createTerminal(THREE, materials, length) {
    var m = materials, h = helpers(THREE), group = new THREE.Group();
    length = Number.isFinite(length) && length >= 25 ? length : 354;
    var bayCount = Math.floor(length / 12.65), roofHalf = length / 2 + 4;
    group.name = 'Terminal T1';
    h.box(group, m.concrete, 0, 9.8, 0, 58, 19.6, length);
    h.box(group, m.steel, 0, 1.0, 0, 59, 2, length + 2);

    function instances(geometry, material, transforms, colors) {
      var mesh = new THREE.InstancedMesh(geometry, material, transforms.length);
      var dummy = new THREE.Object3D();
      transforms.forEach(function (t, i) {
        dummy.position.set(t[0], t[1], t[2]);
        if (t[3]) dummy.quaternion.copy(t[3]); else dummy.quaternion.identity();
        dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
        if (colors) mesh.setColorAt(i, new THREE.Color(colors[i]));
      });
      mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh);
    }
    var panes = [], shades = [], posts = [], rails = [];
    var palette = [0xe3edf6, 0xcbdde9, 0xd7e6f0, 0xe9f1f8];
    [-1, 1].forEach(function (side) {
      for (var bay = 0; bay < bayCount; bay++) {
        var z = (bay - (bayCount - 1) / 2) * 12.65;
        for (var floor = 0; floor < 3; floor++) {
          panes.push([side * 29.16, 5.2 + floor * 5.1, z]);
          shades.push(palette[(bay * 3 + floor + (side > 0 ? 1 : 0)) % palette.length]);
        }
        posts.push([side * 29.42, 10.4, z - 6.05]);
      }
      [2.8, 7.7, 12.8, 17.9].forEach(function (y) { rails.push([side * 29.45, y, 0]); });
    });
    instances(new THREE.BoxGeometry(0.25, 4.35, 11.9), m.facade, panes, shades);
    instances(new THREE.BoxGeometry(0.65, 16.3, 0.24), m.steel, posts);
    instances(new THREE.BoxGeometry(0.75, 0.22, length - 1.5), m.steel, rails);
    [-1, 1].forEach(function (side) {
      [7.7, 12.8].forEach(function (y) {
        h.box(group, m.window, side*29.31, y - 0.3, 0, 0.2, 0.34, length - 1.5);
      });
    });
    h.box(group, m.blue, 29.5, 19.1, 0, 1.0, 0.42, length + 3);
    h.box(group, m.blue, -29.5, 19.1, 0, 1.0, 0.42, length + 3);

    function roofY(x) { return 19.8 + 4.4 * (1 - (x / 33) * (x / 33)); }
    function roofSurface(x0, x1, material, lift) {
      var vertices = [], indices = [], steps = 20;
      for (var i = 0; i <= steps; i++) {
        var x = x0 + (x1 - x0) * i / steps, y = roofY(x) + lift;
        vertices.push(x, y, -roofHalf, x, y, roofHalf);
        if (i < steps) { var n = i * 2; indices.push(n, n+1, n+2, n+1, n+3, n+2); }
      }
      var geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
      geometry.setIndex(indices); geometry.computeVertexNormals();
      var surface = new THREE.Mesh(geometry, material); surface.receiveShadow = true; group.add(surface);
    }
    roofSurface(-33, 33, m.roof, 0);
    roofSurface(-8, 8, m.window, 0.12);
    var ribs = [];
    for (var rz = -roofHalf + 1; rz <= roofHalf - 1; rz += 9) {
      for (var rx = -33; rx < 33; rx += 6) {
        var a = new THREE.Vector3(rx, roofY(rx) + 0.22, rz);
        var b = new THREE.Vector3(rx + 6, roofY(rx + 6) + 0.22, rz);
        var delta = b.clone().sub(a), midpoint = a.clone().add(b).multiplyScalar(0.5);
        var rotation = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), delta.normalize());
        ribs.push([midpoint.x, midpoint.y, midpoint.z, rotation]);
      }
    }
    instances(new THREE.BoxGeometry(6.12, 0.15, 0.24), m.steel, ribs);
    return group;
  }

  // All positions and limits are schematic scene values, not equipment settings.
  function createBoardingBridge(THREE, materials) {
    var m = materials, h = helpers(THREE);
    var group = new THREE.Group(), moving = new THREE.Group();
    group.name = 'Boarding bridge'; group.add(moving);
    h.cylinder(group, m.steel, 0, 2.4, 0, 1.15, 1.35, 4.8);
    h.cylinder(group, m.yellow, 0, 0.48, 0, 1.42, 1.42, 0.65);
    h.cylinder(group, m.steel, 0, 6.1, 0, 2.55, 2.55, 3.8, 20);
    h.cylinder(group, m.window, 0, 6.2, 0, 2.62, 2.62, 1.8, 20);
    h.cylinder(group, m.blue, 0, 7.95, 0, 2.65, 2.65, 0.18, 20);

    var segments = [
      { x:8.1, length:12.2, height:3.1, width:2.45, y:5.75, slide:0 },
      { x:17.6, length:11.8, height:3.38, width:2.72, y:5.30, slide:0.5 },
      { x:26.6, length:11.8, height:3.66, width:3.00, y:4.85, slide:1 }
    ];
    segments.forEach(function (s) {
      var section = new THREE.Group(); section.position.set(s.x, s.y, 0); moving.add(section);
      s.group = section;
      var tunnel = h.box(section, [m.steel, m.steel, m.roof, m.dark, m.glass, m.glass],
        0, 0, 0, s.length, s.height, s.width);
      tunnel.name = 'Glazed tunnel section';
      h.box(section, m.blue, 0, -s.height/2 + 0.16, 0, s.length + 0.04, 0.18, s.width + 0.08);
      h.box(section, m.steel, 0, s.height/2 + 0.05, 0, s.length + 0.12, 0.16, s.width + 0.16);
      [-1, 1].forEach(function (side) {
        for (var x = -s.length/2 + 0.15; x < s.length/2; x += 2.35) {
          h.box(section, m.steel, x, 0.12, side * (s.width/2 + 0.025), 0.10, s.height - 0.4, 0.08);
        }
      });
      for (var rx = -s.length/2 + 1; rx < s.length/2; rx += 2.4) {
        h.box(section, m.steel, rx, s.height/2 + 0.17, 0, 0.13, 0.13, s.width + 0.22);
      }
    });

    var bogie = new THREE.Group(); moving.add(bogie);
    [-1.78, 1.78].forEach(function (z) {
      h.cylinder(bogie, m.steel, 0, 2.95, z, 0.30, 0.34, 4.9);
      var wheel = h.cylinder(bogie, m.tire, 0, 0.76, z, 0.76, 0.76, 0.56, 16);
      wheel.rotation.x = Math.PI/2;
      var hub = h.cylinder(bogie, m.hub, 0, 0.76, z, 0.34, 0.34, 0.59, 12);
      hub.rotation.x = Math.PI/2;
    });
    h.box(bogie, m.steel, 0, 5.3, 0, 1.1, 0.55, 4.1);
    h.box(bogie, m.yellow, 0, 0.85, 0, 2.6, 0.65, 4.3);
    var beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), m.light);
    beacon.position.set(0, 1.38, 1.9); bogie.add(beacon);

    var cab = new THREE.Group(); moving.add(cab);
    h.cylinder(cab, m.steel, 0, 4.75, 0, 2.1, 2.1, 3.6, 18);
    h.box(cab, m.dark, 2.1, 4.65, 0, 2.9, 3.25, 2.75);
    for (var rib = 0; rib < 5; rib++) {
      h.box(cab, m.roof, 0.8 + rib * 0.55, 4.65, 0, 0.12, 3.35, 2.85);
    }
    h.box(cab, m.blue, 3.55, 3.1, 0, 0.25, 0.20, 2.9);
    // A compact stair and handrails beneath the cab.
    for (var step = 0; step < 8; step++) {
      h.box(cab, m.steel, -0.5, 0.25 + step * 0.38, -5.3 + step * 0.46, 1.05, 0.13, 0.55);
    }
    [-1.05, 0.05].forEach(function (x) {
      h.bar(cab, m.yellow, [x, 1.2, -5.5], [x, 4.2, -1.9], 0.055);
      h.bar(cab, m.steel, [x, 0.18, -5.5], [x, 1.2, -5.5], 0.05);
      h.bar(cab, m.steel, [x, 3.15, -1.9], [x, 4.2, -1.9], 0.05);
    });
    var services = new THREE.Group(); moving.add(services);
    h.box(services, m.blue, 0, 3.15, 0, 2.2, 1.25, 1.6);
    h.box(services, m.steel, -2.3, 3.2, 1.1, 1.3, 1.1, 1.0);
    h.bar(services, m.yellow, [0.8, 2.9, -1], [1.6, 1.1, -1.3], 0.2);

    var current = { yawDegrees:0, extensionM:0 }, target = { yawDegrees:0, extensionM:0 };
    function clamp(value, limit) { return Number.isFinite(value) ? Math.max(-limit, Math.min(limit, value)) : 0; }
    function setPose(pose) {
      if (pose.yawDegrees !== undefined) target.yawDegrees = clamp(pose.yawDegrees, bridgeLimits.yawDegrees);
      if (pose.extensionM !== undefined) target.extensionM = clamp(pose.extensionM, bridgeLimits.extensionM);
    }
    function advance(dt) {
      if (!(dt > 0) || !Number.isFinite(dt)) return;
      var blend = 1 - Math.exp(-5 * dt);
      current.yawDegrees += (target.yawDegrees - current.yawDegrees) * blend;
      current.extensionM += (target.extensionM - current.extensionM) * blend;
      moving.rotation.y = current.yawDegrees * Math.PI / 180;
      segments.forEach(function (s) { s.group.position.x = s.x + current.extensionM * s.slide; });
      bogie.position.x = 27.8 + current.extensionM;
      cab.position.x = 32.5 + current.extensionM;
      services.position.x = 23.5 + current.extensionM;
    }
    advance(0.01);
    return {
      group:group, beacon:beacon, setPose:setPose, advance:advance,
      getTarget:function () { return { yawDegrees:target.yawDegrees, extensionM:target.extensionM }; },
      getPose:function () { return { yawDegrees:current.yawDegrees, extensionM:current.extensionM }; },
      getFocus:function () { return moving.localToWorld(new THREE.Vector3(17, 5, 0)); }
    };
  }

  var groundBuilders = Object.create(null);
  function registerGroundVehicle(id, builder) {
    if (!catalog[id] || typeof builder !== 'function' || groundBuilders[id]) {
      throw new Error('Invalid or duplicate ground vehicle registration: ' + id);
    }
    groundBuilders[id] = builder;
  }
  registerGroundVehicle('airportBus', function (g, h, m, wheels) {
    h.box(g, m.dark, 0, 0.74, 0, 2.65, 0.48, 12.2);
    h.box(g, m.white, 0, 2.08, 0, 2.85, 2.55, 12.5);
    h.box(g, m.blue, 0, 1.38, 0, 2.90, 0.42, 12.4);
    h.box(g, m.roof, 0, 3.43, 0, 2.9, 0.22, 12.5);
    h.box(g, m.steel, 0, 3.65, -1.0, 1.8, 0.25, 4.0);
    [-1, 1].forEach(function (side) {
      for (var z = -5.2; z <= 4.8; z += 1.45) {
        h.box(g, m.window, side*1.44, 2.55, z, 0.08, 1.30, 1.30);
      }
    });
    h.box(g, m.window, 0, 2.45, 6.27, 2.55, 1.45, 0.08);
    h.box(g, m.dark, 1.47, 1.95, 4.65, 0.09, 2.4, 1.05);
    h.box(g, m.window, 1.53, 2.3, 4.65, 0.04, 1.45, 0.82);
    [-0.95, 0.95].forEach(function (x) { h.box(g, m.light, x, 1.18, 6.32, 0.42, 0.22, 0.10); });
    wheels([-4.1, 3.8], 1.4, 0.64);
  });
  registerGroundVehicle('deicingTruck', function (g, h, m, wheels) {
    h.box(g, m.dark, 0, 0.72, 0, 2.45, 0.45, 8.8);
    h.box(g, m.white, 0, 1.85, 3.1, 2.65, 2.2, 2.55);
    h.box(g, m.window, 0, 2.22, 4.39, 2.35, 1.03, 0.08);
    [-1, 1].forEach(function (side) { h.box(g, m.window, side*1.34, 2.22, 3.1, 0.07, 1.03, 1.85); });
    h.box(g, m.blue, 0, 1.85, -1.3, 2.45, 1.6, 4.8);
    h.box(g, m.steel, 0, 2.73, -1.3, 2.5, 0.2, 4.9);
    h.box(g, m.yellow, 0, 2.97, -2.7, 1.85, 0.25, 1.75);
    [-1, 1].forEach(function (side) { h.bar(g, m.yellow, [side*0.82, 3.0, -3.4], [side*0.82, 4.0, -3.4], 0.07); });
    h.bar(g, m.yellow, [-0.82, 4.0, -3.4], [0.82, 4.0, -3.4], 0.07);
    wheels([-3.0, -1.4, 3.15], 1.3, 0.59);
  });

  function createGroundVehicle(THREE, materials, id) {
    if (!groundBuilders[id]) throw new Error('No scenery model for ' + id);
    var m = materials, h = helpers(THREE), g = new THREE.Group();
    g.name = catalog[id].name; g.userData.productId = id;
    function wheels(zs, halfWidth, radius) {
      zs.forEach(function (z) {
        [-1, 1].forEach(function (side) {
          var wheel = h.cylinder(g, m.tire, side * halfWidth, radius, z, radius, radius, 0.34, 14);
          wheel.rotation.z = Math.PI/2;
          var hub = h.cylinder(g, m.hub, side * (halfWidth + 0.02), radius, z, radius*0.48, radius*0.48, 0.37, 12);
          hub.rotation.z = Math.PI/2;
        });
      });
    }
    groundBuilders[id](g, h, m, wheels);
    return g;
  }

  return Object.freeze({ catalog:catalog, bridgeLimits:bridgeLimits, createMaterials:createMaterials,
    createTerminal:createTerminal, createBoardingBridge:createBoardingBridge, createGroundVehicle:createGroundVehicle,
    registerGroundVehicle:registerGroundVehicle });
});
