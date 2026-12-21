// Anonymous, illustrative passenger aircraft for the airport scene.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AirportAircraft = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // Abstract color schemes and simulation IDs have no airline branding.
  var palettes = Object.freeze([
    Object.freeze({ body:0xf2f5f7, belly:0xbec9d2, tail:0x176c83, accent:0x61c5c6 }),
    Object.freeze({ body:0xf4f3ef, belly:0xc2c9d0, tail:0x574e82, accent:0x9c83c5 }),
    Object.freeze({ body:0xeef3f4, belly:0xb9c6cf, tail:0x386950, accent:0x8dbd83 }),
    Object.freeze({ body:0xf4f2ee, belly:0xc3c9cf, tail:0x99582f, accent:0xe7a857 }),
    Object.freeze({ body:0xeef1f6, belly:0xb8c3d0, tail:0x344c7b, accent:0x789fd5 }),
    Object.freeze({ body:0xf2f3f5, belly:0xbec6d0, tail:0x495963, accent:0x87a9ac })
  ]);
  // x, center height, vertical radius, lateral radius. The nose points along +X.
  var bodyStations = [
    [-34.6,4.78,0.06,0.06], [-33.0,4.78,0.53,0.52], [-30.3,4.75,1.30,1.25],
    [-27.0,4.60,2.13,2.06], [-23.3,4.38,2.77,2.70], [-20.0,4.35,2.98,2.94],
    [13.5,4.35,2.98,2.94], [17.0,4.32,2.88,2.84], [19.5,4.23,2.59,2.58],
    [21.4,4.10,2.12,2.13], [22.9,4.00,1.46,1.49], [24.0,3.98,0.72,0.75],
    [24.45,3.99,0.04,0.04]
  ];

  function sampleStations(stations, x) {
    var last = stations.length - 1;
    if (x <= stations[0][0]) return stations[0].slice();
    if (x >= stations[last][0]) return stations[last].slice();
    var i = 0;
    while (stations[i+1][0] < x) i++;
    var a = stations[i], b = stations[i+1], before = stations[Math.max(0,i-1)], after = stations[Math.min(last,i+2)];
    var dx = b[0]-a[0], t = (x-a[0])/dx, t2 = t*t, t3 = t2*t, result = [x];
    for (var k=1; k<a.length; k++) {
      var ma = (b[k]-before[k]) / (b[0]-before[0]) * dx;
      var mb = (after[k]-a[k]) / (after[0]-a[0]) * dx;
      var value = (2*t3-3*t2+1)*a[k] + (t3-2*t2+t)*ma + (-2*t3+3*t2)*b[k] + (t3-t2)*mb;
      result.push(Math.max(Math.min(a[k],b[k]), Math.min(Math.max(a[k],b[k]),value)));
    }
    return result;
  }
  function bodyProfile(x) { return sampleStations(bodyStations, x); }

  function createAircraft(THREE, variant, options) {
    options = options || {};
    var index = Number.isInteger(variant) ? ((variant % palettes.length) + palettes.length) % palettes.length : 0;
    var p = palettes[index], group = new THREE.Group(), beacons = [];
    group.name = 'Aircraft SIM ' + String(index+1).padStart(2, '0');
    group.userData.aircraftVariant = index;
    function material(color, roughness, metalness, side) {
      return new THREE.MeshStandardMaterial({ color:color, roughness:roughness, metalness:metalness || 0,
        side:side === undefined ? THREE.FrontSide : side });
    }
    var white = material(p.body, 0.30, 0.16, THREE.DoubleSide);
    var belly = material(p.belly, 0.38, 0.22, THREE.DoubleSide);
    var tail = material(p.tail, 0.34, 0.20, THREE.DoubleSide);
    var accent = material(p.accent, 0.36, 0.16, THREE.DoubleSide);
    var glass = material(0x17394f, 0.16, 0.44, THREE.DoubleSide);
    var seals = material(0x697a89, 0.46, 0.25, THREE.DoubleSide);
    var dark = material(0x1b2530, 0.58, 0.30, THREE.DoubleSide);
    var rubber = material(0x171b20, 0.88, 0.02);
    var metal = material(0xa6b6c4, 0.23, 0.70, THREE.DoubleSide);
    var bladeMat = material(0x647585, 0.30, 0.68, THREE.DoubleSide);
    function mesh(geometry, mat, parent, shadow) {
      var object = new THREE.Mesh(geometry, mat);
      if (shadow) { object.castShadow = true; object.receiveShadow = true; }
      (parent || group).add(object); return object;
    }
    function geometry(positions, indices, colors) {
      var geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      if (colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geo.setIndex(indices); geo.computeVertexNormals(); return geo;
    }
    function bar(parent, a, b, radius, mat) {
      var start = new THREE.Vector3(a[0],a[1],a[2]), end = new THREE.Vector3(b[0],b[1],b[2]);
      var dir = end.clone().sub(start);
      var object = mesh(new THREE.CylinderGeometry(radius, radius, dir.length(), 8), mat, parent);
      object.position.copy(start).add(end).multiplyScalar(0.5);
      object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.normalize()); return object;
    }

    // Smooth, tapered fuselage with a subtly darker underside.
    var pos = [], idx = [], col = [], rings = 144, sides = 48;
    var baseColor = new THREE.Color(p.body), underside = new THREE.Color(p.belly), tint = new THREE.Color();
    for (var i=0; i<=rings; i++) {
      var x = -34.6 + (24.45+34.6)*i/rings, section = bodyProfile(x);
      for (var j=0; j<sides; j++) {
        var angle = 2*Math.PI*j/sides, height = Math.sin(angle), lateral = Math.cos(angle);
        pos.push(x, section[1]+section[2]*height, section[3]*lateral);
        var shade = Math.max(0, Math.min(1, (-height-0.18)/0.70));
        shade = shade*shade*(3-2*shade);
        tint.copy(baseColor).lerp(underside, shade*0.82); col.push(tint.r,tint.g,tint.b);
        if (i<rings) {
          var a = i*sides+j, b = (i+1)*sides+j, next = (j+1)%sides;
          idx.push(a,b,i*sides+next,b,(i+1)*sides+next,i*sides+next);
        }
      }
    }
    var hullMat = new THREE.MeshStandardMaterial({ color:0xffffff, vertexColors:true,
      roughness:0.29, metalness:0.16, side:THREE.DoubleSide });
    mesh(geometry(pos,idx,col), hullMat, group, true).name = 'Fuselage';

    function skin(x, y, side, offset) {
      var s = bodyProfile(x), v = Math.max(-0.997, Math.min(0.997, (y-s[1])/s[2]));
      return [x, y, side*(s[3]*Math.sqrt(1-v*v) + (offset || 0.018))];
    }
    // Collect surface markings into a few meshes per material.
    var batches = new Map();
    function polygon(points, mat, reverse) {
      if (!batches.has(mat)) batches.set(mat, { pos:[], idx:[] });
      var batch = batches.get(mat), start = batch.pos.length/3;
      points.forEach(function (v) { batch.pos.push(v[0],v[1],v[2]); });
      for (var n=1;n<points.length-1;n++) {
        if (reverse) batch.idx.push(start,start+n+1,start+n);
        else batch.idx.push(start,start+n,start+n+1);
      }
    }
    function patch(x0,x1,y0,y1,r,side,offset,mat) {
      r = Math.min(r,(x1-x0)/2,(y1-y0)/2);
      var centers = [[x1-r,y1-r],[x0+r,y1-r],[x0+r,y0+r],[x1-r,y0+r]], outline = [];
      for (var c=0;c<4;c++) {
        for (var step=0;step<=3;step++) {
          var a = c*Math.PI/2 + step*Math.PI/6;
          outline.push([centers[c][0]+r*Math.cos(a),centers[c][1]+r*Math.sin(a)]);
        }
      }
      if (y1-y0 <= 1) {
        polygon(outline.map(function (v) { return skin(v[0],v[1],side,offset); }),mat,side<0);
        return;
      }
      var cx=(x0+x1)/2, cy=(y0+y1)/2, previous;
      for (var layer=1;layer<=4;layer++) {
        var current=outline.map(function (v) {
          return skin(cx+(v[0]-cx)*layer/4,cy+(v[1]-cy)*layer/4,side,offset);
        });
        for (var q=0;q<current.length;q++) {
          var next=(q+1)%current.length;
          if (previous) polygon([previous[q],current[q],current[next],previous[next]],mat,side<0);
          else polygon([skin(cx,cy,side,offset),current[q],current[next]],mat,side<0);
        }
        previous=current;
      }
    }
    function skinPolygon(xys, side, offset, mat) {
      polygon(xys.map(function (v) { return skin(v[0],v[1],side,offset); }), mat, side<0);
    }
    function stripe(side, mat, yBase, width, x0, x1) {
      for (var k=0;k<76;k++) {
        var xa=x0+(x1-x0)*k/76, xb=x0+(x1-x0)*(k+1)/76;
        var ya=yBase+0.22*Math.pow((xa-1)/30,2), yb=yBase+0.22*Math.pow((xb-1)/30,2);
        skinPolygon([[xa,ya],[xb,yb],[xb,yb+width],[xa,ya+width]],side,0.026,mat);
      }
    }
    [-1,1].forEach(function (side) {
      stripe(side,tail,4.23,0.19,-27.5,20.0);
      stripe(side,accent,4.02,0.08,-26.5,18.5);
      var doors = [-20.5,-8.0,5.0,16.7];
      for (var x=-22.0;x<16.1;x+=1.02) {
        if (doors.some(function (d) { return Math.abs(x-d)<0.90; })) continue;
        patch(x-0.24,x+0.24,5.05,5.76,0.20,side,0.028,seals);
        patch(x-0.18,x+0.18,5.12,5.69,0.16,side,0.042,glass);
      }
      doors.forEach(function (x) {
        patch(x-0.48,x+0.48,3.28,5.98,0.18,side,0.045,seals);
        patch(x-0.41,x+0.41,3.36,5.90,0.15,side,0.057,white);
        patch(x-0.19,x+0.19,5.14,5.65,0.14,side,0.070,glass);
        patch(x+0.16,x+0.33,4.54,4.63,0.04,side,0.071,metal);
      });
      // Separate, inset-looking flight deck panes follow the nose surface.
      skinPolygon([[18.15,5.12],[19.65,5.10],[19.86,5.99],[18.48,6.12]],side,0.04,glass);
      skinPolygon([[19.88,5.10],[21.03,5.03],[21.22,5.83],[20.08,5.98]],side,0.04,glass);
      skinPolygon([[21.25,5.00],[22.24,4.89],[22.44,5.40],[21.47,5.77]],side,0.04,glass);
      if (options.crashed && side>0) {
        var soot = material(0x50545a,0.90,0.02,THREE.DoubleSide);
        skinPolygon([[3.3,3.8],[5.3,3.5],[8.0,4.1],[7.2,4.9],[5.0,5.05],[3.6,4.65]],side,0.08,soot);
      }
    });
    // Crown glazing wraps around the nose with narrow frames between panes.
    function crown(x,a,offset) {
      var s=bodyProfile(x);
      return [x,s[1]+(s[2]+offset)*Math.sin(a),(s[3]+offset)*Math.cos(a)];
    }
    [[0.43,0.93],[0.99,1.51],[1.63,2.15],[2.21,2.71]].forEach(function (range) {
      for(var ix=0;ix<6;ix++) for(var ia=0;ia<4;ia++) {
        var xa=21.35+1.50*ix/6, xb=21.35+1.50*(ix+1)/6;
        var aa=range[0]+(range[1]-range[0])*ia/4, ab=range[0]+(range[1]-range[0])*(ia+1)/4;
        polygon([crown(xa,aa,0.035),crown(xb,aa,0.035),crown(xb,ab,0.035),crown(xa,ab,0.035)],glass,false);
      }
    });
    for (var j=0;j<48;j++) {
      var aa=2*Math.PI*j/48, ab=2*Math.PI*(j+1)/48;
      polygon([crown(23.03,aa,0.014),crown(23.07,aa,0.014),
        crown(23.07,ab,0.014),crown(23.03,ab,0.014)],seals,false);
    }
    batches.forEach(function (batch, mat) { mesh(geometry(batch.pos,batch.idx),mat); });

    // Airfoil lofts use tapered, swept sections with rounded leading edges.
    function wingPoint(s, phi, side) {
      var t = (1-Math.cos(phi))/2;
      return [s[2]-s[3]*t, s[1]+Math.sin(phi)*s[4]*(1-0.24*t)+s[4]*0.13*Math.sin(Math.PI*t), side*s[0]];
    }
    function wing(sections, side, mat, name) {
      var vertices=[], triangles=[], count=24;
      sections.forEach(function (s,i) {
        for (var j=0;j<count;j++) {
          var v=wingPoint(s,2*Math.PI*j/count,side); vertices.push(v[0],v[1],v[2]);
          if (i<sections.length-1) {
            var a=i*count+j, b=(i+1)*count+j, n=(j+1)%count;
            triangles.push(a,b,i*count+n,b,(i+1)*count+n,i*count+n);
          }
        }
      });
      var w=mesh(geometry(vertices,triangles),mat,group,true); w.name=name;
    }
    var wingSections = [[0,3.35,5.2,11.4,0.69],[4,3.42,4.7,10.6,0.64],
      [10.5,3.66,2.4,8.5,0.51],[18.5,4.18,-1.7,6.0,0.36],
      [25.5,4.86,-5.7,3.5,0.21],[28.2,5.22,-7.2,1.7,0.12]];
    var fairing=mesh(new THREE.SphereGeometry(1,24,12),belly,group,true);
    fairing.name='Wing root fairing'; fairing.position.set(-1.1,2.70,0); fairing.scale.set(8.0,1.05,3.22);
    var linePositions = [];
    function line(a,b) { linePositions.push(a[0],a[1],a[2],b[0],b[1],b[2]); }
    [-1,1].forEach(function (side) {
      wing(wingSections,side,white,'Swept wing');
      wing([ [0,5.0,-21.5,7.1,0.42],[3.5,5.3,-23.0,5.6,0.33],
        [8.8,5.9,-26.7,2.6,0.15] ],side,belly,'Horizontal stabilizer');
      // Small raised wingtip surfaces.
      var tip = mesh(new THREE.SphereGeometry(1,12,8),tail);
      tip.scale.set(0.66,0.80,0.12); tip.rotation.z=0.28;
      tip.position.set(-7.7,5.77,side*28.15);
      var nav=mesh(new THREE.SphereGeometry(0.16,8,6),
        new THREE.MeshBasicMaterial({ color:side>0 ? 0x54d99c : 0xff4545 }));
      nav.position.set(-7.25,5.25,side*28.25);
      [0.76,0.94].forEach(function (frac) {
        var phi=Math.acos(1-2*frac);
        for (var i=1;i<wingSections.length;i++) {
          var a=wingPoint(wingSections[i-1],phi,side), b=wingPoint(wingSections[i],phi,side);
          a[1]+=0.024; b[1]+=0.024; line(a,b);
        }
      });
      for (var k=1;k<wingSections.length-1;k++) {
        var s=wingSections[k], a=wingPoint(s,Math.acos(1-2*0.76),side), b=wingPoint(s,Math.acos(1-2*0.94),side);
        a[1]+=0.025; b[1]+=0.025; line(a,b);
      }
    });
    var lineGeo=new THREE.BufferGeometry();
    lineGeo.setAttribute('position',new THREE.Float32BufferAttribute(linePositions,3));
    group.add(new THREE.LineSegments(lineGeo,new THREE.LineBasicMaterial({ color:0x8797a5, transparent:true, opacity:0.65 })));

    // Vertical tail with a tapered airfoil section and abstract color bands.
    var finSections = [[5.6,-19.8,9.5,0.45],[8.0,-21.5,8.0,0.39],
      [12.5,-24.4,5.0,0.26],[16.9,-26.9,2.4,0.13],[17.55,-27.5,1.55,0.07]];
    var fp=[], fi=[], fs=24;
    finSections.forEach(function (s,i) {
      for (var j=0;j<fs;j++) {
        var a=2*Math.PI*j/fs, t=(1-Math.cos(a))/2;
        fp.push(s[1]-s[2]*t,s[0],Math.sin(a)*s[3]);
        if(i<finSections.length-1) {
          var n=(j+1)%fs, v=i*fs+j, w=(i+1)*fs+j;
          fi.push(v,i*fs+n,w,w,i*fs+n,(i+1)*fs+n);
        }
      }
    });
    mesh(geometry(fp,fi),tail,group,true).name='Vertical stabilizer';
    [-1,1].forEach(function (side) {
      var bandPos=[], bandIdx=[];
      finSections.forEach(function (s,i) {
        var middle=0.30+i*0.105;
        [middle-0.085,middle+0.085].forEach(function (t) {
          bandPos.push(s[1]-s[2]*t,s[0],side*(s[3]*2*Math.sqrt(t*(1-t))+0.012));
        });
        if(i<finSections.length-1) { var v=i*2; bandIdx.push(v,v+1,v+2,v+1,v+3,v+2); }
      });
      mesh(geometry(bandPos,bandIdx),accent);
    });
    var tailLight=mesh(new THREE.SphereGeometry(0.16,8,6),new THREE.MeshBasicMaterial({color:0xff3d35}));
    tailLight.position.set(-28.2,17.55,0); beacons.push(tailLight);

    function engine(side) {
      var e=new THREE.Group(); e.name='Turbofan nacelle'; group.add(e); e.position.set(4.8,2.25,side*10.4);
      var sections=[[-2.8,0.75,0x82919c],[-2.2,1.20,p.body],[-1.2,1.53,p.body],
        [0.6,1.66,p.body],[1.7,1.62,0xc3cdd5],[2.12,1.48,0xb6c4cf],
        [2.26,1.28,0x9eabb6],[2.08,1.16,0x566776],[1.55,1.15,0x303d49]];
      var ep=[], ei=[], ec=[], radial=32;
      sections.forEach(function (s,i) {
        var c=new THREE.Color(s[2]);
        for(var j=0;j<radial;j++) {
          var a=2*Math.PI*j/radial;
          ep.push(s[0],s[1]*Math.cos(a),s[1]*Math.sin(a)); ec.push(c.r,c.g,c.b);
          if(i<sections.length-1) {
            var n=(j+1)%radial, v=i*radial+j, w=(i+1)*radial+j;
            ei.push(v,w,i*radial+n,w,(i+1)*radial+n,i*radial+n);
          }
        }
      });
      mesh(geometry(ep,ei,ec),new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,
        roughness:0.28,metalness:0.30,side:THREE.DoubleSide}),e,true);
      var disk=mesh(new THREE.CircleGeometry(1.16,32),dark,e);
      disk.rotation.y=Math.PI/2; disk.position.x=1.54;
      var bp=[], bi=[];
      for(var k=0;k<22;k++) {
        var a=k*2*Math.PI/22, v=bp.length/3;
        [[0.28,a],[1.10,a+0.24],[1.10,a+0.38],[0.31,a+0.25]].forEach(function (q) {
          bp.push(1.57+0.025*q[0],q[0]*Math.cos(q[1]),q[0]*Math.sin(q[1]));
        });
        bi.push(v,v+1,v+2,v,v+2,v+3);
      }
      mesh(geometry(bp,bi),bladeMat,e);
      var spinner=mesh(new THREE.ConeGeometry(0.31,0.66,18),metal,e);
      spinner.rotation.z=-Math.PI/2; spinner.position.x=1.86;
      var lip=mesh(new THREE.TorusGeometry(1.41,0.065,8,32),metal,e);
      lip.rotation.y=Math.PI/2; lip.position.x=2.19;
      var pylon=mesh(new THREE.BoxGeometry(3.2,1.05,0.52),belly,group,true);
      pylon.position.set(4.0,3.75,side*10.4); pylon.rotation.z=-0.14;
    }
    engine(-1); engine(1);

    function wheel(x,y,z,r,width) {
      var tire=mesh(new THREE.CylinderGeometry(r,r,width,16),rubber);
      tire.rotation.x=Math.PI/2; tire.position.set(x,y,z);
      var hub=mesh(new THREE.CylinderGeometry(r*0.47,r*0.47,width+0.025,12),metal);
      hub.rotation.x=Math.PI/2; hub.position.set(x,y,z);
    }
    bar(group,[19.2,1.0,0],[19.0,2.2,0],0.13,metal);
    [-0.36,0.36].forEach(function (z) { wheel(19.2,0.53,z,0.53,0.28); });
    [-4.6,4.6].forEach(function (z) {
      bar(group,[-1.5,0.9,z],[-0.8,2.8,z*0.92],0.19,metal);
      bar(group,[-2.6,1.1,z],[-0.8,2.8,z*0.92],0.10,metal);
      [-1.0,0,1.0].forEach(function (dx) {
        [-0.48,0.48].forEach(function (dz) { wheel(-1.5+dx,0.65,z+dz,0.65,0.34); });
      });
    });
    if(options.crashed) {
      var slideMat=material(0xe5a731,0.65,0.02);
      [16.7,5.0].forEach(function (x) {
        var slide=mesh(new THREE.BoxGeometry(1.5,0.28,7.0),slideMat);
        slide.position.set(x,1.85,-5.6); slide.rotation.x=-0.47;
      });
    }
    return { group:group, beacons:beacons };
  }

  return Object.freeze({ palettes:palettes, createAircraft:createAircraft });
});
