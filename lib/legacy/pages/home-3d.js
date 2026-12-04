/* Hưng Việt – 3D (Three.js r128): robot hàn + trục ghép */
export function initHome3D() {
  if (typeof window === 'undefined' || typeof window.THREE === 'undefined') return;
  const T = window.THREE;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const ss = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  const P2 = Math.PI * 2;

  const dot = (() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, 'rgba(255,255,255,1)');
    r.addColorStop(0.25, 'rgba(255,228,170,.9)');
    r.addColorStop(0.6, 'rgba(255,120,50,.35)');
    r.addColorStop(1, 'rgba(255,100,40,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    return new T.CanvasTexture(c);
  })();

  function mkR(cv, shFlag) {
    try {
      const r = new T.WebGLRenderer({
        canvas: cv,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      r.setPixelRatio(dpr);
      r.outputEncoding = T.sRGBEncoding;
      r.toneMapping = T.ACESFilmicToneMapping;
      r.toneMappingExposure = 0.95;
      if (shFlag) {
        r.shadowMap.enabled = true;
        r.shadowMap.type = T.PCFSoftShadowMap;
      }
      return r;
    } catch {
      return null;
    }
  }

  function env(r) {
    const s = new T.Scene();
    s.add(
      new T.Mesh(
        new T.BoxGeometry(60, 30, 60),
        new T.MeshBasicMaterial({ color: 0x101514, side: T.BackSide })
      )
    );
    const p = (w, h, c, k, x, y, z, rx, ry) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(w, h),
        new T.MeshBasicMaterial({ side: T.DoubleSide })
      );
      m.material.color.set(c).multiplyScalar(k);
      m.position.set(x, y, z);
      m.rotation.set(rx, ry, 0);
      s.add(m);
    };
    p(40, 18, 0xffffff, 2.4, 0, 14, 0, Math.PI / 2, 0);
    p(14, 24, 0xfff0e0, 1.8, -26, 4, 0, 0, Math.PI / 2);
    p(14, 24, 0xff8a50, 1.8, 26, 4, 0, 0, Math.PI / 2);
    p(30, 12, 0xcfe0ff, 1.2, 0, 4, -26, 0, 0);
    p(30, 10, 0xffffff, 0.7, 0, 2, 26, 0, 0);
    return new T.PMREMGenerator(r).fromScene(s, 0.02).texture;
  }

  const fix = (o) => {
    Object.values(o).forEach((x) => {
      x.envMapIntensity = 0.7;
    });
    return o;
  };

  const mats = () =>
    fix({
      orange: new T.MeshPhysicalMaterial({
        color: 0xe8480f,
        metalness: 0.2,
        roughness: 0.42,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
      }),
      white: new T.MeshPhysicalMaterial({
        color: 0xe6e4dc,
        metalness: 0.25,
        roughness: 0.38,
        clearcoat: 1,
        clearcoatRoughness: 0.2,
      }),
      steel: new T.MeshStandardMaterial({
        color: 0xd0d5d0,
        metalness: 1,
        roughness: 0.26,
        side: T.DoubleSide,
      }),
      alu: new T.MeshStandardMaterial({
        color: 0xaeb5b1,
        metalness: 0.95,
        roughness: 0.38,
      }),
      dark: new T.MeshStandardMaterial({
        color: 0x262c2e,
        metalness: 0.85,
        roughness: 0.42,
        side: T.DoubleSide,
      }),
      black: new T.MeshStandardMaterial({
        color: 0x0b0d0c,
        metalness: 0.3,
        roughness: 0.55,
      }),
      copper: new T.MeshStandardMaterial({
        color: 0xd9824a,
        metalness: 1,
        roughness: 0.3,
      }),
    });

  const sh = (m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  };
  const cyl = (rt, rb, h, mat, seg = 40) =>
    sh(new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), mat));
  const put = (p, m, x, y, z) => {
    m.position.set(x || 0, y || 0, z || 0);
    p.add(m);
    return m;
  };

  function hull(d, r1, r2) {
    const a = Math.acos((r1 - r2) / d);
    const s = new T.Shape();
    s.moveTo(r1 * Math.cos(a), r1 * Math.sin(a));
    s.lineTo(d + r2 * Math.cos(a), r2 * Math.sin(a));
    s.absarc(d, 0, r2, a, -a, true);
    s.lineTo(r1 * Math.cos(a), -r1 * Math.sin(a));
    s.absarc(0, 0, r1, -a, a - P2, true);
    return s;
  }

  function link(d, r1, r2, w, mat, ins) {
    const g = new T.ExtrudeGeometry(hull(d, r1, r2), {
      depth: w,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.12,
      bevelSegments: 3,
      curveSegments: 28,
    });
    g.translate(0, 0, -w / 2);
    const m = sh(new T.Mesh(g, mat));
    const g2 = new T.ExtrudeGeometry(hull(d * 0.86, r1 * 0.4, r2 * 0.4), {
      depth: w + 0.5,
      bevelEnabled: false,
      curveSegments: 16,
    });
    g2.translate(d * 0.07, 0, -(w + 0.5) / 2);
    m.add(new T.Mesh(g2, ins));
    return m;
  }

  function rrect(w, h, r) {
    const s = new T.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }

  function joint(m, r, w, cap) {
    const g = new T.Group();
    const z = Math.PI / 2;
    const b = put(g, cyl(r, r, w, m.dark, 48));
    b.rotation.x = z;
    const c = put(g, cyl(r * 0.6, r * 0.6, w + 0.26, cap, 40));
    c.rotation.x = z;
    [-1, 1].forEach((s) => {
      put(
        g,
        sh(new T.Mesh(new T.TorusGeometry(r * 0.84, r * 0.05, 8, 48), m.steel)),
        0,
        0,
        s * (w / 2 + 0.01)
      );
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * P2;
        const bl = put(
          g,
          cyl(r * 0.07, r * 0.07, 0.14, m.steel, 8),
          Math.cos(a) * r * 0.72,
          Math.sin(a) * r * 0.72,
          s * (w / 2 + 0.02)
        );
        bl.rotation.x = z;
      }
    });
    return g;
  }

  function aim(r, tip, tilt) {
    const dx = tip.x - r.root.position.x;
    const dz = tip.z - r.root.position.z;
    r.yaw.rotation.y = Math.atan2(-dz, dx);
    const wx = Math.hypot(dx, dz) - r.Lt * Math.sin(tilt);
    const wy = tip.y - r.root.position.y - r.hS + r.Lt * Math.cos(tilt);
    const d = clamp(
      Math.hypot(wx, wy),
      Math.abs(r.L1 - r.L2) + 0.15,
      r.L1 + r.L2 - 0.05
    );
    const s =
      Math.atan2(wy, wx) +
      Math.acos(clamp((r.L1 * r.L1 + d * d - r.L2 * r.L2) / (2 * r.L1 * d), -1, 1));
    const ex = r.L1 * Math.cos(s);
    const ey = r.L1 * Math.sin(s);
    const t2 = Math.atan2(wy - ey, wx - ex);
    r.sh.rotation.z = s;
    r.el.rotation.z = t2 - s;
    r.wr.rotation.z = -t2 + tilt;
  }

  function hero() {
    const cv = document.getElementById('hv-hero-3d');
    if (!cv) return null;
    const R = mkR(cv, true);
    if (!R) return null;

    const m = mats();
    const sc = new T.Scene();
    sc.environment = env(R);
    const cam = new T.PerspectiveCamera(30, 1.28, 1, 200);
    sc.add(new T.HemisphereLight(0xbfd0ff, 0x1a1410, 0.2));

    const key = new T.DirectionalLight(0xfff1e0, 1.5);
    key.position.set(-8, 18, 14);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, {
      left: -15,
      right: 15,
      top: 14,
      bottom: -12,
      near: 1,
      far: 60,
    });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    sc.add(key);

    const rim = new T.DirectionalLight(0xff7a3c, 1.1);
    rim.position.set(10, 8, -14);
    sc.add(rim);

    // Fixture + workpiece
    put(sc, cyl(3.5, 3.6, 0.9, m.dark, 64), 0, 0.45, 0);
    const r0 = put(
      sc,
      new T.Mesh(
        new T.TorusGeometry(3.62, 0.05, 8, 96),
        new T.MeshBasicMaterial({ color: 0xf26a38 })
      ),
      0,
      0.05,
      0
    );
    r0.rotation.x = Math.PI / 2;

    const ring = new T.Group();
    ring.position.y = 0.9;
    sc.add(ring);
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * P2;
      const b = put(
        ring,
        sh(new T.Mesh(new T.BoxGeometry(0.06, 0.05, i % 4 ? 0.16 : 0.3), m.steel)),
        Math.cos(a) * 3.3,
        0,
        Math.sin(a) * 3.3
      );
      b.rotation.y = -a + Math.PI / 2;
    }

    put(sc, cyl(3.1, 3.1, 0.06, m.alu, 64), 0, 0.93, 0);
    const hg = new T.ExtrudeGeometry(rrect(3.4, 2.1, 0.28), {
      depth: 2.6,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 3,
      curveSegments: 12,
    });
    hg.translate(0, 0, -1.3);
    put(sc, sh(new T.Mesh(hg, m.alu)), 0, 1.98, 0);

    const bo = put(sc, cyl(0.95, 0.95, 0.5, m.dark), 0, 2.0, 1.5);
    bo.rotation.x = Math.PI / 2;
    const bo2 = put(sc, cyl(0.62, 0.62, 0.62, m.steel), 0, 2.0, 1.6);
    bo2.rotation.x = Math.PI / 2;
    const bo3 = put(sc, cyl(0.2, 0.2, 0.7, m.orange), 0, 2.0, 1.62);
    bo3.rotation.x = Math.PI / 2;

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * P2;
      const b = put(
        sc,
        cyl(0.07, 0.07, 0.12, m.steel, 8),
        Math.cos(a) * 0.8,
        2 + Math.sin(a) * 0.8,
        1.77
      );
      b.rotation.x = Math.PI / 2;
    }

    put(sc, cyl(1.05, 1.05, 0.25, m.steel), 0, 3.17, 0);
    put(sc, cyl(0.55, 0.55, 0.5, m.dark), 0, 3.5, 0);
    put(sc, cyl(0.3, 0.3, 0.15, m.orange), 0, 3.8, 0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * P2;
      put(sc, cyl(0.08, 0.08, 0.1, m.dark, 8), Math.cos(a) * 0.82, 3.32, Math.sin(a) * 0.82);
    }
    for (let i = 0; i < 5; i++) {
      put(sc, sh(new T.Mesh(new T.BoxGeometry(0.08, 1.6, 0.5), m.dark)), -1.0 + i * 0.5, 1.95, -1.5);
    }
    [-1, 1].forEach((s) => {
      put(sc, sh(new T.Mesh(new T.BoxGeometry(0.3, 1.5, 1.7), m.steel)), s * 1.9, 2.1, 0);
      [0.55, -0.55].forEach((z) => {
        put(sc, cyl(0.1, 0.1, 0.08, m.dark, 8), s * 2.07, 2.4, z).rotation.z = Math.PI / 2;
      });
      [-1, 1].forEach((q) => {
        put(sc, sh(new T.Mesh(new T.BoxGeometry(0.5, 0.35, 0.7), m.orange)), s * 2.9, 1.18, q * 1.1);
      });
    });

    const seams = [-1, 1].map((s) => {
      const mt = new T.MeshStandardMaterial({
        color: 0x6b5a50,
        metalness: 0.9,
        roughness: 0.4,
        emissive: 0xff4a10,
        emissiveIntensity: 0,
      });
      put(sc, sh(new T.Mesh(new T.BoxGeometry(0.2, 0.1, 1.7), mt)), s * 1.9, 2.88, 0);
      return mt;
    });

    const mk = (o) => {
      const root = new T.Group();
      root.position.set(o.x, 0.3, o.z);
      sc.add(root);
      put(sc, cyl(o.rb * 2.2, o.rb * 2.3, 0.3, m.dark, 64), o.x, 0.15, o.z);
      const rRing = put(
        sc,
        new T.Mesh(
          new T.TorusGeometry(o.rb * 2.3, 0.05, 8, 96),
          new T.MeshBasicMaterial({ color: 0xf26a38 })
        ),
        o.x,
        0.05,
        o.z
      );
      rRing.rotation.x = Math.PI / 2;
      put(root, cyl(o.rb * 1.5, o.rb * 1.6, 0.3, m.dark), 0, 0.15, 0);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * P2;
        put(
          root,
          cyl(0.13, 0.13, 0.16, m.steel, 8),
          Math.cos(a) * o.rb * 1.3,
          0.38,
          Math.sin(a) * o.rb * 1.3
        );
      }
      put(root, cyl(o.rb, o.rb * 1.08, 1.1, m.dark), 0, 0.85, 0);
      put(root, cyl(o.rb * 1.12, o.rb * 1.12, 0.12, m.steel), 0, 1.4, 0);

      const yaw = new T.Group();
      yaw.position.y = 1.4;
      root.add(yaw);
      const bh = o.hS - 1.4 - 0.2;
      put(yaw, cyl(o.rb * 0.9, o.rb * 0.95, bh, o.mat), 0, bh / 2, 0);

      const s = new T.Group();
      s.position.y = o.hS - 1.4;
      yaw.add(s);
      s.add(joint(m, o.rj * 1.15, o.w + 0.9, o.mat));
      s.add(link(o.L1, o.rj, o.rj * 0.76, o.w, o.mat, m.black));

      const e = new T.Group();
      e.position.x = o.L1;
      s.add(e);
      e.add(joint(m, o.rj * 0.88, o.w + 0.6, o.mat));
      e.add(link(o.L2, o.rj * 0.68, o.rj * 0.46, o.w * 0.8, o.mat, m.black));

      const w = new T.Group();
      w.position.x = o.L2;
      e.add(w);
      w.add(joint(m, o.rj * 0.5, o.w * 0.8, o.mat));
      put(w, cyl(0.22, 0.3, o.Lt * 0.5, m.steel), 0, -o.Lt * 0.32, 0);
      put(w, cyl(0.34, 0.3, 0.4, m.black), 0, -o.Lt * 0.62, 0);
      const cn = put(
        w,
        sh(new T.Mesh(new T.ConeGeometry(0.3, 0.5, 24), m.steel)),
        0,
        -o.Lt * 0.82,
        0
      );
      cn.rotation.x = Math.PI;
      put(w, cyl(0.07, 0.11, 0.32, m.copper, 12), 0, -o.Lt + 0.16, 0);

      return Object.assign({ root, yaw, sh: s, el: e, wr: w }, o);
    };

    const rob = [
      mk({
        x: -7.6,
        z: -0.2,
        hS: 4.3,
        L1: 5.4,
        L2: 4.7,
        Lt: 1.5,
        w: 1.25,
        rb: 1.5,
        rj: 1.15,
        mat: m.orange,
      }),
      mk({
        x: 7.3,
        z: -0.2,
        hS: 3.5,
        L1: 4.4,
        L2: 3.7,
        Lt: 1.2,
        w: 0.95,
        rb: 1.15,
        rj: 0.9,
        mat: m.white,
      }),
    ];

    const N = 500;
    const pp = new Float32Array(N * 3).fill(-100);
    const pv = new Float32Array(N * 3);
    const pc = new Float32Array(N * 3);
    const pl = new Float32Array(N);
    const pg = new T.BufferGeometry();
    pg.setAttribute('position', new T.BufferAttribute(pp, 3));
    pg.setAttribute('color', new T.BufferAttribute(pc, 3));
    const pts = new T.Points(
      pg,
      new T.PointsMaterial({
        size: 0.42,
        map: dot,
        vertexColors: true,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      })
    );
    pts.frustumCulled = false;
    sc.add(pts);

    let pi = 0;
    const arcs = rob.map(() => {
      const sp = new T.Sprite(
        new T.SpriteMaterial({
          map: dot,
          blending: T.AdditiveBlending,
          transparent: true,
          depthWrite: false,
          opacity: 0,
        })
      );
      sc.add(sp);
      const L = new T.PointLight(0xffb070, 0, 9, 2);
      sc.add(L);
      return { sp, L, a: 0 };
    });

    const heat = [0, 0];
    const px = { x: 0, y: 0 };
    window.addEventListener(
      'pointermove',
      (e) => {
        px.x = e.clientX / window.innerWidth - 0.5;
        px.y = e.clientY / window.innerHeight - 0.5;
      },
      { passive: true }
    );
    const tipv = new T.Vector3();

    const S = {
      id: 'hv-hero-3d',
      vis: true,
      w: 0,
      fb: document.getElementById('hv-hero-fallback'),
      resize() {
        const w = cv.clientWidth;
        const h = cv.clientHeight;
        S.w = w;
        if (!w) return;
        R.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      },
      update(t, dt) {
        const u = (t / 6.4) % 1;
        ring.rotation.y = t * 0.12;
        rob.forEach((r, i) => {
          const ur = i ? (u + 0.58) % 1 : u;
          const dir = i ? 1 : -1;
          const h = clamp(1 - ss(0.1, 0.22, ur) + ss(0.38, 0.48, ur), 0, 1);
          const pw = ss(0.22, 0.38, ur) - ss(0.48, 0.99, ur);
          const wd = ur > 0.22 && ur < 0.38;
          tipv.set(
            dir * 1.9 + dir * 1.7 * h,
            2.88 + 2.9 * h,
            -0.75 + 1.5 * pw + Math.sin(t * 1.3 + i) * 0.2 * h
          );
          aim(r, tipv, 0.2);
          const A = arcs[i];
          heat[i] = wd
            ? Math.min(1, heat[i] + dt * 2.5)
            : Math.max(0, heat[i] - dt * 0.45);
          seams[i].emissiveIntensity = heat[i] * 2.2;
          A.a += ((wd ? 0.8 + Math.random() * 0.2 : 0) - A.a) * Math.min(1, dt * 18);
          A.sp.material.opacity = A.a;
          A.sp.scale.setScalar(1.2 + A.a * 2.2);
          A.sp.position.set(tipv.x, tipv.y + 0.05, tipv.z + 0.15);
          A.L.position.set(tipv.x, tipv.y + 0.8, tipv.z + 0.6);
          A.L.intensity = A.a * 2.2;
          if (wd) {
            for (let k = 0, n = Math.ceil(dt * 420); k < n; k++) {
              const j = pi++ % N;
              pp[j * 3] = tipv.x;
              pp[j * 3 + 1] = tipv.y + 0.05;
              pp[j * 3 + 2] = tipv.z;
              pv[j * 3] = (Math.random() - 0.5) * 5 + -dir * 1.2;
              pv[j * 3 + 1] = 2 + Math.random() * 5.5;
              pv[j * 3 + 2] = (Math.random() - 0.5) * 5;
              pl[j] = 0.5 + Math.random() * 0.7;
            }
          }
        });

        for (let j = 0; j < N; j++) {
          if (pl[j] <= 0) {
            pc[j * 3] = 0;
            pc[j * 3 + 1] = 0;
            pc[j * 3 + 2] = 0;
            continue;
          }
          pl[j] -= dt;
          pv[j * 3 + 1] -= 13 * dt;
          pp[j * 3] += pv[j * 3] * dt;
          pp[j * 3 + 1] += pv[j * 3 + 1] * dt;
          pp[j * 3 + 2] += pv[j * 3 + 2] * dt;
          if (pp[j * 3 + 1] < 0) pl[j] = 0;
          const f = clamp(pl[j] / 0.6, 0, 1);
          pc[j * 3] = f;
          pc[j * 3 + 1] = 0.55 * f + 0.1 * f * f;
          pc[j * 3 + 2] = 0.2 * f * f;
          if (pl[j] <= 0) pp[j * 3 + 1] = -100;
        }
        pg.attributes.position.needsUpdate = true;
        pg.attributes.color.needsUpdate = true;
        cam.position.set(Math.sin(t * 0.2) * 2.5 + px.x * 2, 10 + px.y * 0.8, 34);
        cam.lookAt(0, 4.6, 0);
        R.render(sc, cam);
        if (S.fb) S.fb.style.visibility = 'hidden';
      },
    };
    return S;
  }

  function slant() {
    const cv = document.getElementById('hv-slant-3d');
    const st = document.getElementById('slant-axis-stage');
    if (!cv || !st) return null;
    const R = mkR(cv, false);
    if (!R) return null;

    const m = mats();
    const sc = new T.Scene();
    sc.environment = env(R);
    const cam = new T.OrthographicCamera(-75, 75, 280, -280, 0.1, 1000);
    cam.position.z = 400;
    sc.add(new T.AmbientLight(0xffffff, 0.12));
    const dl = new T.DirectionalLight(0xffffff, 1.2);
    dl.position.set(150, 200, 300);
    sc.add(dl);
    const fl = new T.DirectionalLight(0xff9a60, 0.9);
    fl.position.set(-200, -60, 200);
    sc.add(fl);

    const lat = (pts, mat, seg = 56) =>
      new T.Mesh(
        new T.LatheGeometry(
          pts.map((pt) => new T.Vector2(pt[0], pt[1])),
          seg
        ),
        mat
      );
    const rad = (g, mat, a, r, y, l) => {
      const b = put(
        g,
        new T.Mesh(new T.CylinderGeometry(1.8, 1.8, l || 3, 10), mat),
        Math.cos(a) * r,
        y,
        Math.sin(a) * r
      );
      b.rotation.z = Math.PI / 2;
      b.rotation.y = -a;
      return b;
    };

    const top = new T.Group();
    const bot = new T.Group();
    sc.add(top, bot);

    let p = [
      [0, 360],
      [12, 360],
    ];
    for (let y = 356; y > 80; y -= 16) {
      p.push([12, y], [12, y - 9], [10.8, y - 10], [10.8, y - 13], [12, y - 14]);
    }
    p.push([12, 70], [0, 70]);
    top.add(lat(p, m.dark));
    put(top, cyl(15, 15, 36, m.orange, 48), 0, 127, 0);
    [133, 121].forEach((y) => put(top, cyl(15.2, 15.2, 1.5, m.black, 48), 0, y, 0));
    top.add(
      lat(
        [
          [0, 98],
          [16, 98],
          [18, 96],
          [18, 56],
          [16, 54],
          [0, 54],
        ],
        m.steel
      )
    );
    [92, 58].forEach((y) => put(top, cyl(18.1, 18.1, 1.2, m.black, 48), 0, y, 0));
    for (let i = 0; i < 6; i++) rad(top, m.steel, (i / 6) * P2 + 0.3, 18.5, 76);
    put(
      top,
      new T.Mesh(
        new T.SphereGeometry(5, 24, 16),
        new T.MeshStandardMaterial({
          color: 0xf26a38,
          emissive: 0xff5a1f,
          emissiveIntensity: 1.4,
        })
      ),
      0,
      76,
      17
    );
    top.add(
      lat(
        [
          [18, 54],
          [18, 6],
          [12, 6],
          [12, 20],
          [6, 32],
          [0, 34],
        ],
        m.steel
      )
    );
    const jr = put(
      top,
      sh(
        new T.Mesh(
          new T.TorusGeometry(15, 0.9, 12, 48),
          new T.MeshStandardMaterial({
            color: 0xf26a38,
            emissive: 0xf26a38,
            emissiveIntensity: 0.6,
          })
        )
      ),
      0,
      6,
      0
    );
    jr.rotation.x = Math.PI / 2;
    put(top, cyl(2.6, 2.6, 7, m.steel, 12), 15, 300, 0).rotation.z = Math.PI / 2;
    put(
      top,
      new T.Mesh(
        new T.TubeGeometry(
          new T.CatmullRomCurve3([
            new T.Vector3(18, 300, 0),
            new T.Vector3(27, 300, 0),
            new T.Vector3(31, 318, 0),
            new T.Vector3(31, 356, 0),
          ]),
          24,
          1.7,
          8
        ),
        m.black
      )
    );

    const gs = new T.Shape();
    const n = 12;
    const ri = 5.6;
    const ro = 7.2;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * P2;
      const w = P2 / n;
      [
        [0, ri],
        [0.15, ro],
        [0.5, ro],
        [0.65, ri],
      ].forEach((q, k) => {
        const x = Math.cos(a + q[0] * w) * q[1];
        const y = Math.sin(a + q[0] * w) * q[1];
        if (i + k) gs.lineTo(x, y);
        else gs.moveTo(x, y);
      });
    }
    const gg = new T.ExtrudeGeometry(gs, { depth: 56, bevelEnabled: false });
    gg.rotateX(-Math.PI / 2);
    put(bot, new T.Mesh(gg, m.steel), 0, -30, 0);
    put(bot, new T.Mesh(new T.ConeGeometry(5.8, 12, 24), m.steel), 0, 32, 0);
    bot.add(
      lat(
        [
          [0, -30],
          [14, -30],
          [14, -51],
          [12.5, -54],
          [0, -54],
        ],
        m.steel
      )
    );

    p = [
      [0, -54],
      [11, -54],
      [11, -124],
    ];
    for (let y = -124; y > -170; y -= 5) p.push([12.3, y - 2.5], [11, y - 5]);
    p.push([11, -360], [0, -360]);
    bot.add(lat(p, m.steel));
    for (let y = -200; y > -350; y -= 25) put(bot, cyl(11.2, 11.2, 0.8, m.black, 32), 0, y, 0);
    put(bot, cyl(17, 17, 28, m.orange, 6), 0, -104, 0);
    [-92, -116].forEach((y) => put(bot, cyl(16, 16, 1.2, m.black, 32), 0, y, 0));
    put(bot, cyl(14, 14, 40, m.dark, 40), 0, -210, 0);
    [-196, -224].forEach((y) => {
      const t = put(bot, new T.Mesh(new T.TorusGeometry(14, 0.9, 8, 40), m.steel), 0, y, 0);
      t.rotation.x = Math.PI / 2;
    });

    const sp = new T.Sprite(
      new T.SpriteMaterial({
        map: dot,
        color: 0xff7a30,
        transparent: true,
        depthWrite: false,
        opacity: 0,
      })
    );
    sp.scale.setScalar(100);
    sp.position.set(0, 20, 40);
    sc.add(sp);
    const pl = new T.PointLight(0xff8a50, 0, 200, 1.5);
    pl.position.set(0, 20, 60);
    sc.add(pl);

    const pt = document.getElementById('slant-part-top');
    const pb = document.getElementById('slant-part-bottom');
    const spk = document.getElementById('slant-spark');
    const ty = (e) => {
      const q = /(-?[\d.]+)px/.exec((e && e.style.transform) || '');
      return q ? parseFloat(q[1]) : 0;
    };

    let glow = 0;
    const S = {
      id: 'hv-slant-3d',
      vis: true,
      w: 0,
      fb: st.querySelector('svg'),
      resize() {
        const w = cv.clientWidth;
        const h = cv.clientHeight;
        S.w = w;
        if (!w) return;
        R.setSize(w, h, false);
      },
      update(t, dt) {
        top.position.y = -ty(pt);
        bot.position.y = -ty(pb);
        top.rotation.y = t * 0.7;
        bot.rotation.y = -t * 0.5;
        const on = spk && !spk.classList.contains('opacity-0');
        glow += ((on ? 1 : 0) - glow) * Math.min(1, dt * 10);
        sp.material.opacity = glow * 0.85;
        pl.intensity = glow * 4;
        R.render(sc, cam);
        if (S.fb) S.fb.style.visibility = 'hidden';
      },
    };
    return S;
  }

  const list = [hero(), slant()].filter(Boolean);
  if (!list.length) return;

  list.forEach((s) => {
    const c = document.getElementById(s.id);
    if (!c) return;
    new ResizeObserver(() => s.resize()).observe(c);
    new IntersectionObserver((e) => {
      s.vis = e[0].isIntersecting;
    }, { threshold: 0 }).observe(c);
    s.resize();
  });

  const T0 = performance.now();
  let last = T0;
  const fz = () => window.__hvT;

  if (reduce) {
    list.forEach((s) => {
      if (s.w) s.update(fz() ?? 2.2, 0.016);
    });
    return;
  }

  (function f(now) {
    requestAnimationFrame(f);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = fz() ?? (now - T0) / 1000;
    list.forEach((s) => {
      if (s.vis && s.w > 0) s.update(t, dt);
    });
  })(T0);
}
