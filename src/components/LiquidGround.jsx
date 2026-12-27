"use client";

import { useEffect, useRef, useState } from "react";

// A small fluid simulation for the ground behind the whole site. The pointer
// pushes a flow, the surface folds where it was dragged, the folds catch a thin
// thread of sky-blue light, and it all settles. Nothing on top of it is touched.
//
// It only runs while something moves it: the entrance, or (on a computer with a
// mouse) the pointer, scrolling and rings. Once calm it stops on a still frame.
//
// The palette is Serviwo's own: a near-white ground lit with the brand ramp
// (#0369a1, #0284c7, #0ea5e9, #38bdf8), and the same on deep navy in dark mode.

const SIM_HEIGHT = 256;
const PRESSURE_STEPS = 14;

// The entrance, in seconds: the drop lands, the wordmark rises, the wave crosses.
const DROP_AT = 0.05;
const RISE = 0.45;
const WAVE_AT = 0.6;
const WAVE = 0.5;
// How long to wait for the wordmark image, and for the surface to calm after
// the last disturbance.
const LOGO_WAIT = 0.6;
const SETTLE = 2.5;
// No entrance if the page needed longer than this just to start. Keep this plus
// the times above under the failsafe in globals.css.
const INTRO_LATEST_MS = 2000;
// WebGL renderers that are really the processor. The head script in
// app/layout.tsx makes the same check before arming the entrance.
const SOFTWARE_GL = /swiftshader|llvmpipe|software/i;

// The wordmark the entrance raises out of the surface: a PNG with a transparent
// background (only its alpha is used), and its width divided by its height.
const LOGO_SRC = "/serviwo-logo.png";
const LOGO_ASPECT = 4;

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
`;

// Carries a field along the flow. With uCarry, the flow itself is added,
// which is how the drag on the surface builds up.
const ADVECT = `${HEAD}
uniform sampler2D uVel;
uniform sampler2D uSrc;
uniform float uDt;
uniform float uAspect;
uniform float uKeep;
uniform float uCarry;
void main() {
  vec2 v = texture(uVel, vUv).xy;
  vec2 back = vUv - v * uDt * vec2(1.0 / uAspect, 1.0);
  vec2 s = texture(uSrc, back).xy;
  outColor = vec4((s + uCarry * v * uDt) * uKeep, 0.0, 1.0);
}`;

// Pushes the flow along a stroke, or outward from a point for a rain ring.
const SPLAT = `${HEAD}
uniform sampler2D uVel;
uniform vec2 uA;
uniform vec2 uB;
uniform vec2 uForce;
uniform float uRadius;
uniform float uAspect;
uniform float uRing;
void main() {
  vec2 p = vec2(vUv.x * uAspect, vUv.y);
  vec2 ab = uB - uA;
  float t = clamp(dot(p - uA, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
  vec2 d = p - (uA + ab * t);
  float w = exp(-dot(d, d) / (uRadius * uRadius));
  vec2 v = texture(uVel, vUv).xy;
  if (uRing > 0.5) {
    v += normalize(d + 1e-6) * uForce.x * w * length(d) / uRadius;
  } else {
    v = mix(v, uForce, w * 0.85);
  }
  outColor = vec4(v, 0.0, 1.0);
}`;

const DIVERGENCE = `${HEAD}
uniform sampler2D uVel;
uniform vec2 uTexel;
void main() {
  float l = texture(uVel, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uVel, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uVel, vUv - vec2(0.0, uTexel.y)).y;
  float t = texture(uVel, vUv + vec2(0.0, uTexel.y)).y;
  outColor = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0);
}`;

const PRESSURE = `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uDiv;
uniform vec2 uTexel;
void main() {
  float l = texture(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  outColor = vec4((l + r + b + t - texture(uDiv, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`;

// Removes the part of the flow that would pile up, which is what makes it swirl.
const PROJECT = `${HEAD}
uniform sampler2D uVel;
uniform sampler2D uPressure;
uniform vec2 uTexel;
void main() {
  float l = texture(uPressure, vUv - vec2(uTexel.x, 0.0)).x;
  float r = texture(uPressure, vUv + vec2(uTexel.x, 0.0)).x;
  float b = texture(uPressure, vUv - vec2(0.0, uTexel.y)).x;
  float t = texture(uPressure, vUv + vec2(0.0, uTexel.y)).x;
  vec2 v = texture(uVel, vUv).xy - 0.5 * vec2(r - l, t - b);
  outColor = vec4(v, 0.0, 1.0);
}`;

const RENDER = `${HEAD}
uniform sampler2D uDrag;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uGlow;
uniform float uDark;
// The entrance: the wordmark, raised out of the surface.
uniform sampler2D uLogo;
uniform float uLogoAmt;
uniform float uReveal;
uniform float uWaveX;
uniform vec2 uLogoBox;

// How much of the wordmark stands at this point. It is read through the drag
// field, so the liquid carries and tears it; a ring opens it from the centre
// and the wave closes it from the left.
float logoAt(vec2 uv) {
  if (uLogoAmt <= 0.0) return 0.0;
  vec2 d = texture(uDrag, uv).xy;
  vec2 p = vec2(uv.x * uAspect, uv.y) - d * 1.6;
  vec2 c = vec2(0.5 * uAspect, uLogoBox.y);
  vec2 lp = (p - c) / vec2(uLogoBox.x, uLogoBox.x / ${LOGO_ASPECT.toFixed(4)}) + 0.5;
  if (lp.x < 0.0 || lp.x > 1.0 || lp.y < 0.0 || lp.y > 1.0) return 0.0;
  float m = texture(uLogo, lp).a;
  m *= 1.0 - smoothstep(uReveal - 0.18, uReveal, distance(p, c));
  m *= smoothstep(uWaveX - 0.02, uWaveX + 0.22, uv.x * uAspect);
  return m * uLogoAmt;
}

float lift(vec2 uv) {
  return length(texture(uDrag, uv).xy) + logoAt(uv) * 0.004;
}

// The site's brand ramp: #0369a1, #0284c7, #0ea5e9, #38bdf8.
vec3 brand(float t) {
  vec3 deeper = vec3(0.012, 0.412, 0.631);
  vec3 deep = vec3(0.008, 0.518, 0.780);
  vec3 sky = vec3(0.055, 0.647, 0.914);
  vec3 light = vec3(0.220, 0.741, 0.973);
  t = clamp(t, 0.0, 1.0) * 3.0;
  return t < 1.0 ? mix(deeper, deep, t) : t < 2.0 ? mix(deep, sky, t - 1.0) : mix(sky, light, t - 2.0);
}

void main() {
  // At rest the surface is the page itself: white cooling to #eef5fb, with a
  // low sky glow so it has depth and never sits flat.
  vec3 ground = mix(vec3(0.962, 0.973, 0.984), vec3(1.0), smoothstep(0.0, 0.85, vUv.y));
  vec2 q = vec2(vUv.x * uAspect, vUv.y);
  vec2 g1 = (q - vec2(0.08 * uAspect, 0.40)) / vec2(0.95, 0.62);
  vec2 g2 = (q - vec2(0.92 * uAspect, 0.52)) / vec2(0.85, 0.55);
  vec2 g3 = (q - vec2(0.55 * uAspect, 0.05)) / vec2(1.1, 0.6);
  // The glow stays out of the top band, where the navbar and logo sit, and is
  // gentler on a narrow screen, where one glow would cover the whole view.
  float lit = uGlow * (1.0 - smoothstep(0.68, 0.90, vUv.y)) * mix(0.55, 1.0, smoothstep(0.5, 1.4, uAspect));
  ground = mix(ground, vec3(0.008, 0.518, 0.780), lit * 0.035 * (1.0 - smoothstep(0.0, 0.8, length(g1))));
  ground = mix(ground, vec3(0.220, 0.741, 0.973), lit * 0.045 * (1.0 - smoothstep(0.0, 0.8, length(g2))));
  ground = mix(ground, vec3(0.055, 0.647, 0.914), lit * 0.02 * (1.0 - smoothstep(0.0, 0.8, length(g3))));

  vec2 e = uTexel * 1.5;
  float here = lift(vUv);
  vec2 slope = vec2(
    lift(vUv + vec2(e.x, 0.0)) - lift(vUv - vec2(e.x, 0.0)),
    lift(vUv + vec2(0.0, e.y)) - lift(vUv - vec2(0.0, e.y))
  ) / (2.0 * e.y);
  float steep = length(slope);
  vec3 n = normalize(vec3(-slope * 1.5, 1.0));

  // The light on a fold is tinted with the brand ramp, and the tint shifts
  // with the way the fold faces and where it is. It stays a thread: soft and
  // mostly pale, never a block of colour.
  vec2 facing = slope / (steep + 1e-4);
  float hue = 0.5 + 0.3 * dot(facing, vec2(0.75, -0.66)) + 0.4 * (vUv.x - 0.5) + here * 1.2;
  vec3 pale = vec3(0.82, 0.93, 0.99);
  vec3 tint = mix(brand(hue), pale, 0.25);

  vec3 light = normalize(vec3(-0.5, 0.6, 0.62));
  vec3 back = normalize(vec3(0.6, -0.45, 0.66));
  float gloss = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 120.0);
  float gloss2 = pow(max(dot(n, normalize(back + vec3(0.0, 0.0, 1.0))), 0.0), 90.0);
  float fold = smoothstep(0.02, 0.2, steep);
  float pressed = smoothstep(0.004, 0.06, here);

  // Dark mode: the same surface on deep navy. There the fold is drawn with
  // light instead of shade, a thin pale-sky thread on the crest.
  vec3 night = mix(vec3(0.027, 0.059, 0.110), vec3(0.043, 0.086, 0.149), smoothstep(0.0, 0.85, vUv.y));
  night += lit * vec3(0.055, 0.647, 0.914) * 0.05 * (1.0 - smoothstep(0.0, 0.8, length(g1)));
  night += lit * vec3(0.220, 0.741, 0.973) * 0.04 * (1.0 - smoothstep(0.0, 0.8, length(g2)));
  vec3 moon = vec3(0.90, 0.97, 1.0);
  vec3 dark = night;
  dark += brand(hue) * pressed * 0.05;
  dark += mix(brand(hue), moon, 0.45) * gloss * fold * 0.6;
  dark += mix(brand(1.0 - hue), moon, 0.3) * gloss2 * fold * 0.2;

  vec3 col = ground;
  // On a light ground the fold is drawn the way water is: a faint wash of sky
  // where it is pressed, a thin thread of blue on one side of the fold and a
  // bright glint on the other.
  col = mix(col, brand(hue), pressed * 0.05);
  col = mix(col, tint, gloss * fold * 0.5);
  col = mix(col, vec3(1.0), gloss2 * fold * 0.85);

  // The wordmark itself: a soft fill inside the raised letters.
  float mark = logoAt(vUv);
  col = mix(col, brand(0.25 + 0.5 * vUv.x), mark * 0.8);
  dark += mix(brand(0.4 + 0.6 * vUv.x), moon, 0.3) * mark * 0.62;

  col = mix(col, dark, uDark);

  // Fine grain, so the soft ground does not band.
  col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 170.0;
  outColor = vec4(col, 1.0);
}`;

function buildProgram(gl, vertex, fragSrc) {
  const frag = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(frag, fragSrc);
  gl.compileShader(frag);
  const prog = gl.createProgram();
  gl.attachShader(prog, vertex);
  gl.attachShader(prog, frag);
  gl.bindAttribLocation(prog, 0, "aPos");
  gl.linkProgram(prog);
  gl.deleteShader(frag);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  const uniforms = {};
  const count = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(prog, i);
    uniforms[name] = gl.getUniformLocation(prog, name);
  }
  return { prog, uniforms };
}

const FALLBACK = { background: "var(--background)" };

// glow: light the ground softly.
export default function LiquidGround({ className = "", style, glow = false }) {
  const ref = useRef(null);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const root = document.documentElement;
    // The entrance is armed by a class the layout's head script sets on
    // every page load. If the ground cannot run, drop it.
    const dropIntro = () => {
      root.classList.remove("intro", "intro-nav");
      root.style.removeProperty("--intro-x");
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones, tablets and modest machines get the still ground: no simulation
    // beyond the entrance.
    const lively =
      !reduced &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !(navigator.deviceMemory <= 4) &&
      !(navigator.hardwareConcurrency <= 4);
    // Arriving late (slow network or device): show the page, not an entrance.
    if (reduced || document.hidden || performance.now() > INTRO_LATEST_MS) dropIntro();
    // No graphics chip (WebGL drawn by the processor, as on test servers and
    // some virtual machines): the ground would cost seconds, so stay plain.
    const gl = canvas?.getContext("webgl2", {
      antialias: false,
      alpha: false,
      failIfMajorPerformanceCaveat: true,
    });
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const software =
      info && SOFTWARE_GL.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL) || "");
    if (
      !gl ||
      software ||
      !(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))
    ) {
      dropIntro();
      setPlain(true);
      return undefined;
    }

    const vertex = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertex, VERT);
    gl.compileShader(vertex);
    // The still ground needs only the last program; the rest are the simulation.
    const programs = { render: buildProgram(gl, vertex, RENDER) };
    if (lively || root.classList.contains("intro")) {
      programs.advect = buildProgram(gl, vertex, ADVECT);
      programs.splat = buildProgram(gl, vertex, SPLAT);
      programs.divergence = buildProgram(gl, vertex, DIVERGENCE);
      programs.pressure = buildProgram(gl, vertex, PRESSURE);
      programs.project = buildProgram(gl, vertex, PROJECT);
    }
    if (Object.values(programs).some((p) => !p)) {
      dropIntro();
      setPlain(true);
      return undefined;
    }

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const targets = [];
    let simW = 0;
    let simH = 0;
    let vel;
    let drag;
    let pressure;
    let div;

    function makeTarget() {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, simW, simH, 0, gl.RGBA, gl.HALF_FLOAT, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const target = { tex, fbo };
      targets.push(target);
      return target;
    }
    const makePair = () => ({ read: makeTarget(), write: makeTarget() });
    const swap = (pair) => {
      const t = pair.read;
      pair.read = pair.write;
      pair.write = t;
    };

    // Runs one pass: bind the program, its textures and numbers, draw into the target.
    function pass(program, target, textures, numbers) {
      gl.useProgram(program.prog);
      let unit = 0;
      for (const [name, tex] of Object.entries(textures)) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1i(program.uniforms[name], unit);
        unit += 1;
      }
      for (const [name, value] of Object.entries(numbers)) {
        const loc = program.uniforms[name];
        if (loc == null) continue;
        if (typeof value === "number") gl.uniform1f(loc, value);
        else gl.uniform2f(loc, value[0], value[1]);
      }
      if (target) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.viewport(0, 0, simW, simH);
      } else {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    const pointer = { x: 0, y: 0, px: 0, py: 0, seen: false, moved: false };
    let W = 0;
    let H = 0;
    let aspect = 1;
    let raf = 0;
    let lastTime = 0;
    let stopAt = 0;
    const isDark = () => document.documentElement.classList.contains("dark");
    let darkNow = isDark() ? 1 : 0;

    // ---- The entrance -------------------------------------------------------
    // Still water, one drop, the wordmark rises out of the surface, then a wave
    // crosses the screen, carries the wordmark away and uncovers the page
    // behind it. About 1.1s, once per visit, ended by any input.
    const LOGO_Y = 0.53;
    const logoWidth = () => Math.min(aspect * 0.8, 0.95);
    let logoAmt = 0;
    let reveal = 0;
    let waveX = -10;
    let dead = false;
    const logoTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, logoTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    let intro = null;
    if (root.classList.contains("intro")) {
      intro = { ready: false, began: performance.now() / 1000, t0: null, dropped: false, last: [null, null, null] };
    }
    const skipEvents = ["pointerdown", "keydown", "wheel", "touchstart"];
    function endIntro(skipped) {
      if (!intro) return;
      intro = null;
      for (const name of skipEvents) window.removeEventListener(name, onSkip);
      if (!skipped) logoAmt = 0;
      stopAt = performance.now() / 1000 + SETTLE;
      root.style.setProperty("--intro-x", "100%");
      root.classList.add("intro-nav");
      // Leave the classes on until the navbar has finished arriving.
      setTimeout(dropIntro, 750);
    }
    function onSkip() {
      endIntro(true);
    }
    if (intro) {
      for (const name of skipEvents) window.addEventListener(name, onSkip, { passive: true });
      const img = new Image();
      img.onload = () => {
        if (dead || !intro) return;
        gl.bindTexture(gl.TEXTURE_2D, logoTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        intro.ready = true;
      };
      img.onerror = () => endIntro(true);
      img.src = LOGO_SRC;
    }
    // Without an entrance the first frame is already the finished one.
    let settled = !intro;

    // ---- The page touches the surface --------------------------------------
    // Three things besides the pointer disturb the liquid: scrolling pushes it
    // along, buttons and cards send a ring out from under themselves, and any
    // component can ask for a ring with a "liquid:ring" window event carrying
    // { x, y, strength } in viewport pixels.
    const BUTTONS = ".btn-clear, .btn-clear-light, .btn-primary, .btn-ghost";
    const CARDS = ".card-clear, .surface";
    const rings = [];
    let scrollBy = 0;
    let lastScrollY = window.scrollY;
    let column = 0;
    let lastHover = null;
    let lastHoverAt = 0;
    function queueRing(clientX, clientY, strength, radius) {
      if (rings.length > 8) return;
      wake();
      const rect = canvas.getBoundingClientRect();
      rings.push([
        ((clientX - rect.left) / rect.width) * aspect,
        1 - (clientY - rect.top) / rect.height,
        strength,
        radius,
      ]);
    }
    function onScroll() {
      wake();
      scrollBy += window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
    }
    function onOver(ev) {
      if (ev.pointerType !== "mouse" || !ev.target.closest) return;
      const button = ev.target.closest(BUTTONS);
      const el = button || ev.target.closest(CARDS);
      if (!el || el === lastHover) return;
      lastHover = el;
      const now = performance.now();
      if (now - lastHoverAt < 140) return;
      lastHoverAt = now;
      if (button) {
        // A button answers from its own centre.
        const r = button.getBoundingClientRect();
        queueRing(r.left + r.width / 2, r.top + r.height / 2, 1.0, 0.065);
      } else {
        // A card answers from where the pointer came in, more softly.
        queueRing(ev.clientX, ev.clientY, 0.6, 0.07);
      }
    }
    function onOut(ev) {
      if (lastHover && !(ev.relatedTarget && lastHover.contains(ev.relatedTarget))) lastHover = null;
    }
    function onPress(ev) {
      if (!ev.target.closest || !ev.target.closest("a, button")) return;
      queueRing(ev.clientX, ev.clientY, 1.5, 0.075);
    }
    function onRing(ev) {
      const d = ev.detail || {};
      if (typeof d.x !== "number" || typeof d.y !== "number") return;
      queueRing(d.x, d.y, typeof d.strength === "number" ? d.strength : 1.0, 0.075);
    }
    function touchSurface(dt) {
      if (Math.abs(scrollBy) > 1.5) {
        // Scrolling down moves the page up, and the liquid goes with it. One
        // stroke a frame, each in a different column, at a capped strength.
        const speed = scrollBy / H / dt;
        const push = Math.max(-0.3, Math.min(0.3, speed * 0.08));
        column += 1;
        const x = aspect * (0.1 + 0.8 * ((column * 0.618) % 1));
        const y = 0.2 + 0.6 * ((column * 0.381) % 1);
        splat([x, y], [x, y + Math.sign(push) * 0.18], [0, push], 0.09, 0);
        scrollBy = 0;
      }
      for (const [x, y, strength, radius] of rings.splice(0, 3)) {
        splat([x, y], [x, y], [strength, 0], radius, 1);
      }
    }

    function runIntro(t) {
      if (!intro.ready) {
        // The wordmark did not arrive in time: do not keep the visitor waiting.
        if (t - intro.began > LOGO_WAIT) endIntro(true);
        return;
      }
      if (intro.t0 == null) intro.t0 = t;
      const e = t - intro.t0;
      const centre = [aspect / 2, LOGO_Y];
      if (e > DROP_AT && !intro.dropped) {
        intro.dropped = true;
        splat(centre, centre, [1.5, 0], 0.09, 1);
      }
      // The ring from the drop opens the wordmark from the centre outward.
      const k = Math.min(1, Math.max(0, (e - DROP_AT) / RISE));
      logoAmt = k * k * (3 - 2 * k);
      reveal = k * (logoWidth() / 2 + 0.3);
      if (e > WAVE_AT) {
        // The wave: three strokes abreast, so it is a wall the height of the
        // screen. The page is uncovered just behind its front.
        const w = Math.min(1, (e - WAVE_AT) / WAVE);
        const x = -0.25 + w * (aspect + 0.5);
        [0.2, LOGO_Y, 0.85].forEach((y, i) => {
          const at = [x - (i === 1 ? 0 : 0.06), y + 0.05 * Math.sin(w * 5 + i * 2)];
          const last = intro.last[i];
          if (last) {
            // The push is the wave's own speed, not distance over frame time: on
            // a slow device a long frame would otherwise turn into a violent shove.
            const push = ((aspect + 0.5) / WAVE) * 0.13;
            splat(last, at, [push, push * 0.12 * Math.cos(w * 5 + i * 2)], 0.15, 0);
          }
          intro.last[i] = at;
        });
        waveX = x;
        const shown = Math.min(100, Math.max(0, (x / aspect) * 100 - 5));
        root.style.setProperty("--intro-x", shown.toFixed(2) + "%");
        if (w > 0.4) root.classList.add("intro-nav");
        if (w >= 1) endIntro(false);
      }
    }

    function show() {
      pass(
        programs.render,
        null,
        { uDrag: drag.read.tex, uLogo: logoTex },
        {
          uTexel: [1 / simW, 1 / simH],
          uAspect: aspect,
          uGlow: glow ? 1 : 0,
          uDark: darkNow,
          uLogoAmt: logoAmt,
          uReveal: reveal,
          uWaveX: waveX,
          uLogoBox: [logoWidth(), LOGO_Y],
        }
      );
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      // Same size as before (a layout pass that changed nothing): keep the flow.
      if (rect.width === W && rect.height === H && vel) return;
      W = rect.width;
      H = rect.height;
      aspect = W / H;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      for (const t of targets.splice(0)) {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      }
      simH = W <= 640 ? 192 : SIM_HEIGHT;
      simW = Math.round(simH * aspect);
      vel = makePair();
      drag = makePair();
      pressure = makePair();
      div = makeTarget();
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        dropIntro();
        setPlain(true);
        return;
      }
      show();
    }

    function splat(a, b, force, radius, ring) {
      pass(
        programs.splat,
        vel.write,
        { uVel: vel.read.tex },
        { uA: a, uB: b, uForce: force, uRadius: radius, uAspect: aspect, uRing: ring }
      );
      swap(vel);
    }

    function step(t, dt) {
      const texel = [1 / simW, 1 / simH];
      pass(
        programs.advect,
        vel.write,
        { uVel: vel.read.tex, uSrc: vel.read.tex },
        { uDt: dt, uAspect: aspect, uKeep: 0.985 ** (dt * 60), uCarry: 0 }
      );
      swap(vel);

      if (pointer.moved) {
        let fx = (pointer.x - pointer.px) / dt;
        let fy = (pointer.y - pointer.py) / dt;
        const speed = Math.hypot(fx, fy);
        const cap = 1.5;
        if (speed > cap) {
          fx *= cap / speed;
          fy *= cap / speed;
        }
        splat([pointer.px, pointer.py], [pointer.x, pointer.y], [fx * 0.6, fy * 0.6], 0.045, 0);
        pointer.px = pointer.x;
        pointer.py = pointer.y;
        pointer.moved = false;
      }
      if (intro) {
        runIntro(t);
      } else if (logoAmt > 0) {
        // Skipped part-way: let the wordmark sink back quickly.
        logoAmt = Math.max(0, logoAmt - dt * 3.5);
      }
      if (intro) {
        // Nothing else disturbs the surface while the entrance plays.
        rings.length = 0;
        scrollBy = 0;
      } else {
        touchSurface(dt);
      }

      pass(programs.divergence, div, { uVel: vel.read.tex }, { uTexel: texel });
      for (let i = 0; i < PRESSURE_STEPS; i++) {
        pass(
          programs.pressure,
          pressure.write,
          { uPressure: pressure.read.tex, uDiv: div.tex },
          { uTexel: texel }
        );
        swap(pressure);
      }
      pass(
        programs.project,
        vel.write,
        { uVel: vel.read.tex, uPressure: pressure.read.tex },
        { uTexel: texel }
      );
      swap(vel);

      pass(
        programs.advect,
        drag.write,
        { uVel: vel.read.tex, uSrc: drag.read.tex },
        { uDt: dt, uAspect: aspect, uKeep: 0.982 ** (dt * 60), uCarry: 1 }
      );
      swap(drag);
    }

    function loop(now) {
      const t = now / 1000;
      const dt = Math.min(0.033, Math.max(0.008, t - lastTime));
      lastTime = t;
      // Ease between the light and dark ground when the theme is switched.
      darkNow += ((isDark() ? 1 : 0) - darkNow) * Math.min(1, dt * 5);
      if (!intro && t > stopAt) {
        settle();
        return;
      }
      step(t, dt);
      show();
      raf = requestAnimationFrame(loop);
    }
    function settle() {
      settled = true;
      logoAmt = 0;
      darkNow = isDark() ? 1 : 0;
      for (const target of [vel.read, vel.write, drag.read, drag.write]) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      show();
    }
    // Something touched the surface: run until it has been calm for a while.
    function wake() {
      stopAt = performance.now() / 1000 + SETTLE;
      if (!settled) return;
      settled = false;
      pointer.seen = false;
      play();
    }
    function play() {
      cancelAnimationFrame(raf);
      // A tab put in the background mid-entrance comes back to the page itself.
      if (intro && document.hidden) endIntro(true);
      if (settled || document.hidden || !vel) return;
      lastTime = performance.now() / 1000;
      raf = requestAnimationFrame(loop);
    }
    function onPointer(ev) {
      wake();
      const rect = canvas.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * aspect;
      const y = 1 - (ev.clientY - rect.top) / rect.height;
      if (!pointer.seen) {
        pointer.px = x;
        pointer.py = y;
        pointer.seen = true;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.moved = true;
    }

    // With the loop stopped a theme switch still has to repaint the ground, once.
    const themeWatch = new MutationObserver(() => {
      const dark = isDark() ? 1 : 0;
      if (settled && drag && dark !== darkNow) {
        darkNow = dark;
        show();
      }
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", play);
    if (lively) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("liquid:ring", onRing);
      document.addEventListener("pointerover", onOver, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
      document.addEventListener("pointerdown", onPress, { passive: true });
    }
    resize();
    play();

    return () => {
      dead = true;
      for (const name of skipEvents) window.removeEventListener(name, onSkip);
      gl.deleteTexture(logoTex);
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeWatch.disconnect();
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("liquid:ring", onRing);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onPress);
      // Free the pieces but keep the context: a remount reuses the same canvas.
      for (const t of targets) {
        gl.deleteTexture(t.tex);
        gl.deleteFramebuffer(t.fbo);
      }
      gl.deleteBuffer(quad);
      gl.deleteShader(vertex);
      for (const p of Object.values(programs)) gl.deleteProgram(p.prog);
    };
  }, [glow]);

  if (plain) {
    return <div aria-hidden className={className} style={{ ...FALLBACK, ...style }} />;
  }
  return <canvas ref={ref} aria-hidden className={className} style={{ ...FALLBACK, ...style }} />;
}
