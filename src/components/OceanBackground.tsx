"use client";

/**
 * OceanBackground — a lightweight 3D (WebGL / Three.js) underwater background.
 * ----------------------------------------------------------------------------
 * A fixed, full-viewport canvas behind all content (z-index: -1): a cheap
 * gradient + god-ray water shader, rising bubbles, a few fish-shaped sprites
 * that glide calmly and occasionally eat drifting "bug / latency" pills.
 *
 * Perf: the water renders at a reduced internal resolution and the shader is
 * sine-based (no per-pixel noise), so it stays light on the GPU and doesn't
 * starve the page's own animations. Non-interactive, reduced-motion aware,
 * scales down on mobile, pauses when hidden. Tune everything in CONFIG.
 */

import { useEffect, useRef } from "react";

const CONFIG = {
  fishCount: 2,
  fishCountMobile: 2,
  bubbleCount: 120,
  bubbleCountMobile: 50,
  maxBugs: 6,
  bugSpawnEverySec: 2.2,
  renderScale: 0.72, // internal resolution factor for the water (lower = faster)
  palette: [0x7dd3fc, 0x38bdf8, 0x22d3ee, 0x5eead4, 0xa5f3fc],
  bugLabels: [
    "bug", "latency", "slow query", "downtime", "memory leak", "tech debt",
    "flaky test", "500 error", "timeout", "N+1 query", "crash", "lag",
  ],
};

export default function OceanBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let disposed = false;
    const cleanups: Array<() => void> = [];

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const rand = (a: number, b: number) => a + Math.random() * (b - a);
      const pick = <T,>(arr: T[]) => arr[(Math.random() * arr.length) | 0];

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(1);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 500);
      camera.position.set(0, 0, 30);

      let W = 0, H = 0, halfW = 0, halfH = 0, mobile = false;
      const visible = (dist: number) => {
        const h = 2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * dist;
        return { h, w: h * camera.aspect };
      };
      const resize = () => {
        W = window.innerWidth; H = window.innerHeight;
        mobile = Math.min(W, H) < 680;
        camera.aspect = W / H; camera.updateProjectionMatrix();
        // render at reduced internal resolution; CSS upscales to full viewport
        renderer.setSize(Math.floor(W * CONFIG.renderScale), Math.floor(H * CONFIG.renderScale), false);
        const vs = visible(30); halfW = vs.w / 2; halfH = vs.h / 2;
      };
      resize();

      // ---- cheap water shader (gradient + god rays + sine caustics) ----
      const waterMat = new THREE.ShaderMaterial({
        depthWrite: false,
        uniforms: { uTime: { value: 0 } },
        vertexShader:
          "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
        fragmentShader: [
          "precision mediump float; varying vec2 vUv; uniform float uTime;",
          "void main(){ vec2 uv=vUv;",
          "  vec3 top=vec3(0.04,0.33,0.46); vec3 bot=vec3(0.015,0.06,0.13);",
          "  vec3 col=mix(bot,top,pow(uv.y,1.3));",
          "  float ang=uv.x*3.0 - uv.y*1.1 + uTime*0.03;",
          "  float shaft=smoothstep(0.8,1.0,sin(ang*6.2831)*0.5+0.5);",
          "  shaft+=0.4*smoothstep(0.85,1.0,sin(ang*9.9+1.7)*0.5+0.5);",
          "  float topFade=smoothstep(0.0,0.95,uv.y);",
          "  col+=vec3(0.45,0.75,0.95)*shaft*0.15*topFade;",
          "  float c=sin(uv.x*22.0+uTime*0.6)*sin(uv.y*18.0-uTime*0.4);",
          "  col+=vec3(0.2,0.45,0.6)*max(0.0,c)*0.05*topFade;",
          "  gl_FragColor=vec4(col,1.0); }",
        ].join("\n"),
      });
      const water = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), waterMat);
      water.position.z = -40;
      const fitWater = () => { const vs = visible(70); water.scale.set(vs.w * 1.15, vs.h * 1.15, 1); };
      fitWater();
      scene.add(water);

      // ---- soft radial sprite (bubbles / sparks / glow) ----
      const disc = (() => {
        const c = document.createElement("canvas"); c.width = c.height = 64;
        const g = c.getContext("2d")!;
        const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grd.addColorStop(0, "rgba(255,255,255,1)");
        grd.addColorStop(0.4, "rgba(255,255,255,0.5)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
        return new THREE.CanvasTexture(c);
      })();

      // ---- fish silhouette texture (white, facing right; tinted per fish) ----
      const fishTex = (() => {
        const c = document.createElement("canvas"); c.width = 256; c.height = 128;
        const g = c.getContext("2d")!;
        g.clearRect(0, 0, 256, 128);
        g.fillStyle = "#ffffff";
        // tail (left), lightly forked
        g.beginPath();
        g.moveTo(96, 64); g.lineTo(40, 34); g.quadraticCurveTo(64, 64, 40, 94); g.closePath(); g.fill();
        // dorsal fin
        g.beginPath(); g.moveTo(132, 36); g.quadraticCurveTo(160, 10, 190, 38); g.closePath(); g.fill();
        // body ellipse, head to the right
        g.beginPath(); g.ellipse(150, 64, 70, 33, 0, 0, Math.PI * 2); g.fill();
        // depth shading: darker back, bright belly (reads after tint)
        const sh = g.createLinearGradient(0, 30, 0, 98);
        sh.addColorStop(0, "rgba(6,20,40,0.2)");
        sh.addColorStop(0.5, "rgba(6,20,40,0)");
        sh.addColorStop(1, "rgba(255,255,255,0.16)");
        g.globalCompositeOperation = "source-atop";
        g.fillStyle = sh; g.fillRect(80, 24, 150, 80);
        g.globalCompositeOperation = "source-over";
        // eye + highlight
        g.fillStyle = "rgba(8,16,30,0.9)";
        g.beginPath(); g.arc(196, 58, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = "rgba(255,255,255,0.85)";
        g.beginPath(); g.arc(198, 56, 2, 0, Math.PI * 2); g.fill();
        return new THREE.CanvasTexture(c);
      })();

      type Fish = {
        g: InstanceType<typeof THREE.Group>;
        fish: InstanceType<typeof THREE.Sprite>;
        mat: InstanceType<typeof THREE.SpriteMaterial>;
        vel: InstanceType<typeof THREE.Vector3>;
        len: number; speed: number; phase: number; pulse: number; color: number;
      };
      const fishes: Fish[] = [];
      const nFish = reduce ? 0 : mobile ? CONFIG.fishCountMobile : CONFIG.fishCount;
      for (let i = 0; i < nFish; i++) {
        const color = pick(CONFIG.palette);
        const g = new THREE.Group();
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, color, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }));
        const mat = new THREE.SpriteMaterial({ map: fishTex, color, transparent: true, opacity: 0.9, depthWrite: false });
        const fish = new THREE.Sprite(mat);
        const len = rand(6, 9);
        fish.scale.set(len, len / 2, 1);
        glow.scale.set(len * 1.4, len * 0.85, 1);
        g.add(glow); g.add(fish);
        g.position.set(rand(-halfW, halfW), rand(-halfH * 0.85, halfH * 0.85), rand(-4, 4));
        scene.add(g);
        const a0 = rand(0, Math.PI * 2);
        fishes.push({
          g, fish, mat, len, color, phase: rand(0, 6.28), pulse: 0,
          vel: new THREE.Vector3(Math.cos(a0), Math.sin(a0), 0).multiplyScalar(0.07),
          speed: rand(0.04, 0.06),
        });
      }

      // ---- bubbles ----
      const nBub = mobile ? CONFIG.bubbleCountMobile : CONFIG.bubbleCount;
      const bubGeo = new THREE.BufferGeometry();
      const bPos = new Float32Array(nBub * 3);
      const bSpd = new Float32Array(nBub);
      for (let i = 0; i < nBub; i++) {
        bPos[i * 3] = rand(-halfW, halfW);
        bPos[i * 3 + 1] = rand(-halfH, halfH);
        bPos[i * 3 + 2] = rand(-8, 8);
        bSpd[i] = rand(0.012, 0.04);
      }
      bubGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
      const bubbles = new THREE.Points(
        bubGeo,
        new THREE.PointsMaterial({ size: 0.7, map: disc, transparent: true, opacity: 0.45, color: 0xbfefff, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true })
      );
      scene.add(bubbles);

      // ---- bugs the fish eat ----
      const bugTexture = (txt: string) => {
        const c = document.createElement("canvas"); c.width = 320; c.height = 110;
        const g = c.getContext("2d")!;
        const rr = (x: number, y: number, w: number, h: number, r: number) => {
          g.beginPath(); g.moveTo(x + r, y);
          g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
          g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
        };
        g.font = "700 34px system-ui, sans-serif";
        const tw = g.measureText(txt).width;
        const pw = tw + 86, px = (320 - pw) / 2;
        rr(px, 30, pw, 50, 25); g.fillStyle = "rgba(254,226,226,0.95)"; g.fill();
        g.lineWidth = 3; g.strokeStyle = "rgba(220,38,38,0.95)"; g.stroke();
        g.beginPath(); g.arc(px + 26, 55, 7, 0, Math.PI * 2); g.fillStyle = "#dc2626"; g.fill();
        g.fillStyle = "#b91c1c"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText(txt, 320 / 2 + 12, 56);
        return new THREE.CanvasTexture(c);
      };
      type Bug = { s: InstanceType<typeof THREE.Sprite>; drift: number; sway: number };
      const bugs: Bug[] = [];
      let bugTimer = 0;
      const spawnBug = () => {
        if (bugs.length >= CONFIG.maxBugs) return;
        const tex = bugTexture(pick(CONFIG.bugLabels));
        const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
        spr.scale.set(8.7, 3, 1);
        spr.position.set(rand(-halfW * 0.82, halfW * 0.82), -halfH * 0.95, rand(-3, 3));
        scene.add(spr);
        bugs.push({ s: spr, drift: rand(0.006, 0.012), sway: rand(0, 6.28) });
      };

      // ---- sparkle bursts on eat ----
      type Spark = { pts: InstanceType<typeof THREE.Points>; vel: InstanceType<typeof THREE.Vector3>[]; life: number; arr: Float32Array };
      const sparks: Spark[] = [];
      const burst = (pos: InstanceType<typeof THREE.Vector3>, color: number) => {
        const n = 12, geo = new THREE.BufferGeometry(), arr = new Float32Array(n * 3);
        const vel: InstanceType<typeof THREE.Vector3>[] = [];
        for (let i = 0; i < n; i++) {
          arr[i * 3] = pos.x; arr[i * 3 + 1] = pos.y; arr[i * 3 + 2] = pos.z;
          vel.push(new THREE.Vector3(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(rand(0.12, 0.28)));
        }
        geo.setAttribute("position", new THREE.BufferAttribute(arr, 3));
        const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 1, map: disc, color, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending }));
        scene.add(pts); sparks.push({ pts, vel, life: 0, arr });
      };

      // ---- pointer (fish gently avoid) ----
      const pointer = new THREE.Vector3(9999, 9999, 0);
      let hasPointer = false;
      const onMove = (e: PointerEvent) => {
        pointer.set((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1, 0);
        pointer.x *= halfW; pointer.y *= halfH; hasPointer = true;
      };
      const onLeave = () => { hasPointer = false; };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerleave", onLeave);
      cleanups.push(() => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerleave", onLeave); });

      const onResize = () => { resize(); fitWater(); };
      window.addEventListener("resize", onResize);
      cleanups.push(() => window.removeEventListener("resize", onResize));

      const tmp2 = new THREE.Vector3();
      let last = performance.now(), running = true;
      const onVis = () => { running = !document.hidden; if (running && !reduce) { last = performance.now(); raf = requestAnimationFrame(loop); } };
      document.addEventListener("visibilitychange", onVis);
      cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

      function loop(now: number) {
        if (!running || disposed) return;
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        const t = now * 0.001;
        waterMat.uniforms.uTime.value = t * 0.55;

        // bubbles
        const bp = bubbles.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < nBub; i++) {
          bp[i * 3 + 1] += bSpd[i];
          bp[i * 3] += Math.sin((bp[i * 3 + 1] + i) * 0.3) * 0.002;
          if (bp[i * 3 + 1] > halfH) { bp[i * 3 + 1] = -halfH; bp[i * 3] = rand(-halfW, halfW); }
        }
        bubbles.geometry.attributes.position.needsUpdate = true;

        // bugs
        bugTimer += dt;
        if (bugTimer > CONFIG.bugSpawnEverySec) { bugTimer = 0; spawnBug(); }
        for (let i = bugs.length - 1; i >= 0; i--) {
          const b = bugs[i];
          const bm = b.s.material as InstanceType<typeof THREE.SpriteMaterial>;
          bm.opacity = Math.min(1, bm.opacity + dt * 1.2);
          b.s.position.y += b.drift;
          b.s.position.x += Math.sin(t + b.sway) * 0.005;
          if (b.s.position.y > halfH) { scene.remove(b.s); bm.dispose(); bugs.splice(i, 1); }
        }

        // fish — calm gliding, generous personal space, gentle bug seek
        for (let i = 0; i < fishes.length; i++) {
          const f = fishes[i], pos = f.g.position, vel = f.vel;

          // flocking — a school roaming freely in ALL directions
          let sepx = 0, sepy = 0, alx = 0, aly = 0, cox = 0, coy = 0, n = 0;
          for (let j = 0; j < fishes.length; j++) {
            if (j === i) continue;
            const o = fishes[j].g.position;
            const dx = pos.x - o.x, dy = pos.y - o.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 9 * 9) {
              cox += o.x; coy += o.y; alx += fishes[j].vel.x; aly += fishes[j].vel.y; n++;
              if (d2 < 4 * 4 && d2 > 0.01) { sepx += dx / d2 * 5; sepy += dy / d2 * 5; }
            }
          }
          if (n > 0) {
            vel.x += (cox / n - pos.x) * 0.0006 + (alx / n - vel.x) * 0.02;
            vel.y += (coy / n - pos.y) * 0.0006 + (aly / n - vel.y) * 0.02;
          }
          vel.x += sepx * 0.03 + rand(-0.004, 0.004);
          vel.y += sepy * 0.03 + rand(-0.004, 0.004);

          // nearest bug within reach — steer toward it (any direction)
          let best: Bug | null = null, bd = 7;
          for (const b of bugs) { const d = pos.distanceTo(b.s.position); if (d < bd) { bd = d; best = b; } }
          if (best) {
            tmp2.copy(best.s.position).sub(pos);
            const d = tmp2.length() || 1;
            vel.add(tmp2.multiplyScalar(0.08 / d));
          }

          // avoid the cursor
          if (hasPointer) {
            const dp = pos.distanceTo(pointer);
            if (dp < 6 && dp > 0.01) { tmp2.copy(pos).sub(pointer).normalize().multiplyScalar(0.05 * (1 - dp / 6)); vel.add(tmp2); }
          }

          // soft bounds (full 2D)
          if (pos.x > halfW) vel.x -= 0.03; if (pos.x < -halfW) vel.x += 0.03;
          if (pos.y > halfH * 0.92) vel.y -= 0.03; if (pos.y < -halfH * 0.92) vel.y += 0.03;

          // faster fish (only the fish — bubbles, bugs and water are unchanged)
          const sp = Math.hypot(vel.x, vel.y) || 1;
          const target = best ? 0.26 : 0.16;
          vel.x = (vel.x / sp) * target; vel.y = (vel.y / sp) * target;
          pos.x += vel.x; pos.y += vel.y;

          // eat ONLY at the mouth (front of the head), in whatever direction it faces
          if (best) {
            const inv = 1 / (Math.hypot(vel.x, vel.y) || 1);
            const mx = pos.x + vel.x * inv * f.len * 0.35;
            const my = pos.y + vel.y * inv * f.len * 0.35;
            if (Math.hypot(best.s.position.x - mx, best.s.position.y - my) < 2.6) {
              burst(best.s.position, f.color);
              scene.remove(best.s); (best.s.material as InstanceType<typeof THREE.SpriteMaterial>).dispose();
              bugs.splice(bugs.indexOf(best), 1);
              f.pulse = 1;
            }
          }

          // orient: point the head exactly along the heading so it always swims
          // front-first; flip vertically (not horizontally) when heading left so it
          // never appears upside down or tail-first.
          f.phase += dt * 4;
          const angle = Math.atan2(vel.y, vel.x);
          const flip = Math.cos(angle) < 0 ? -1 : 1;
          f.mat.rotation = angle + Math.sin(f.phase) * 0.05;
          const grow = f.pulse > 0 ? 1 + f.pulse * 0.18 : 1;
          f.fish.scale.set(f.len * grow, (f.len / 2) * grow * flip, 1);
          if (f.pulse > 0) f.pulse = Math.max(0, f.pulse - dt * 2);
        }

        // sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]; s.life += dt;
          for (let q = 0; q < s.vel.length; q++) { s.arr[q * 3] += s.vel[q].x; s.arr[q * 3 + 1] += s.vel[q].y; s.arr[q * 3 + 2] += s.vel[q].z; }
          s.pts.geometry.attributes.position.needsUpdate = true;
          const sm = s.pts.material as InstanceType<typeof THREE.PointsMaterial>;
          sm.opacity = Math.max(0, 1 - s.life / 0.7);
          if (s.life > 0.7) { scene.remove(s.pts); s.pts.geometry.dispose(); sm.dispose(); sparks.splice(i, 1); }
        }

        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      }

      if (reduce) renderer.render(scene, camera);
      else raf = requestAnimationFrame(loop);

      cleanups.push(() => {
        bubGeo.dispose(); waterMat.dispose(); water.geometry.dispose();
        disc.dispose(); fishTex.dispose();
        fishes.forEach((f) => f.mat.dispose());
        renderer.dispose();
      });
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((c) => c());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: -1 }}
    />
  );
}
