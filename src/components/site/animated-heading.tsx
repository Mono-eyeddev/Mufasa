"use client";

import { createElement, useEffect, useRef, useState } from "react";
import type * as THREE from "three";

/* =========================================================
   SETTINGS: tweak these
========================================================= */
const CFG = {
  // timing (seconds). One full cycle = startDelay + sequence.
  startDelay: 2, // word rests assembled
  sequence: 3, // pages fan out, rotate, reassemble
  transition: 1.2, // fan-out / fan-in duration
  rotationSpeed: 0.12, // revolutions per second of the fan

  // geometry
  pageCount: 12,
  pageCurl: 1.05,
  curlTiming: 1,
  lengthSmoothing: 0.38,
  splitGap: 0,
  pageDepth: 1,

  // material
  sideColor: "#A8A8A8",
  sideBrightness: 0.48,
  edgeSoftness: 0.55,

  // camera / layout
  fov: 70,
  distance: 10,
  worldHeight: 2.2,
  overscanX: 0.3, // extra canvas room (fraction of width, each side)
  overscanY: 1.6, // extra canvas room (fraction of height, each side)
  maxDpr: 2,
};

/* =========================================================
   SHADERS (ported from the template's SplitFlapText)
========================================================= */
const VERTEX = /* glsl */ `
  uniform float uAngle;
  uniform float uHalfHeight;
  uniform float uPageCurl;
  uniform float uCurlTiming;
  uniform float uLengthSmoothing;
  uniform float uSplitGap;
  uniform float uPageDepth;
  uniform float uCurlStrength;

  varying vec2 vUv;
  varying float vFacing;
  varying float vCurve;

  float smootherstep01(float value) {
    value = clamp(value, 0.0, 1.0);
    return value * value * value * (value * (value * 6.0 - 15.0) + 10.0);
  }

  void main() {
    vUv = uv;

    float linearProgress = clamp(uv.y, 0.0, 1.0);
    float smoothProgress = smootherstep01(linearProgress);
    float bendProgress = mix(linearProgress, smoothProgress, uLengthSmoothing);

    float periodicPhase = sin(uAngle);
    periodicPhase *= periodicPhase;

    float smoothPhase = smootherstep01(periodicPhase);
    float rotationEnvelope = pow(max(smoothPhase, 0.000001), max(uCurlTiming, 0.5));

    float bendAmount = uPageCurl * rotationEnvelope * uCurlStrength;
    float bendAngle = bendProgress * bendAmount;

    vec3 transformed = position;

    if (bendAmount > 0.0001) {
      float radialDistance = uHalfHeight / bendAmount;
      transformed.y = uSplitGap * 0.5 + sin(bendAngle) * radialDistance;
      transformed.z = (1.0 - cos(bendAngle)) * radialDistance * uPageDepth;
    } else {
      transformed.y = uSplitGap * 0.5 + bendProgress * uHalfHeight;
      transformed.z = 0.0;
    }

    vec3 localNormal = vec3(0.0, -sin(bendAngle), cos(bendAngle));
    vec3 viewNormal = normalize(normalMatrix * localNormal);

    vFacing = abs(viewNormal.z);
    vCurve = rotationEnvelope * bendProgress;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform sampler2D uFillTexture;

  uniform float uUseFillTexture;
  uniform float uFillAspect;
  uniform float uTextAspect;
  uniform float uTextureSize;
  uniform float uOpacity;

  uniform vec3 uTextColor;
  uniform vec3 uSideColor;

  uniform float uSideBrightness;
  uniform float uEdgeSoftness;

  varying vec2 vUv;
  varying float vFacing;
  varying float vCurve;

  vec2 coverUv(vec2 uv, float imageAspect, float frameAspect) {
    vec2 result = uv;
    if (imageAspect > frameAspect) {
      float scale = frameAspect / imageAspect;
      result.x = (result.x - 0.5) * scale + 0.5;
    } else {
      float scale = imageAspect / frameAspect;
      result.y = (result.y - 0.5) * scale + 0.5;
    }
    return result;
  }

  vec2 scaleTextureUv(vec2 uv, float scale) {
    return (uv - 0.5) / max(scale, 0.001) + 0.5;
  }

  void main() {
    float textureY = gl_FrontFacing
      ? mix(0.5, 1.0, vUv.y)
      : mix(0.5, 0.0, vUv.y);

    vec2 wordUv = vec2(vUv.x, textureY);
    vec4 glyph = texture2D(uTexture, wordUv);

    if (glyph.a < 0.02 || uOpacity < 0.001) discard;

    vec3 frontColor = uTextColor;

    if (uUseFillTexture > 0.5) {
      vec2 fillUv = coverUv(wordUv, uFillAspect, uTextAspect);
      fillUv = scaleTextureUv(fillUv, uTextureSize);
      fillUv = clamp(fillUv, vec2(0.001), vec2(0.999));
      frontColor = texture2D(uFillTexture, fillUv).rgb;
    }

    float facingFactor = pow(clamp(vFacing, 0.0, 1.0), uEdgeSoftness);
    vec3 shadedSideColor = uSideColor * uSideBrightness;
    vec3 surfaceColor = mix(shadedSideColor, frontColor, facingFactor);
    float curveShade = mix(1.0, 0.84, clamp(vCurve, 0.0, 1.0));

    gl_FragColor = vec4(surfaceColor * curveShade, glyph.a * uOpacity);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

/* =========================================================
   HELPERS
========================================================= */
const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
const smoother = (v: number) => {
  const t = clamp01(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Your doodle pattern, drawn on a canvas (used as the letter fill). */
const DOODLES = [
  "M8 18 Q18 4 27 18 T45 18",
  "M70 8 L75 19 L86 14 L81 27",
  "M96 42 Q110 30 108 48 Q104 60 94 53",
  "M15 65 Q25 48 34 66 Q40 78 24 82",
  "M58 45 C48 30 34 49 58 68 C82 49 68 30 58 45Z",
  "M78 83 L87 70 L96 83 L87 96Z",
  "M8 103 Q20 91 30 105 T51 105",
  "M58 110 Q65 91 72 110",
  "M105 100 L110 110 L115 100",
  "M43 9 L48 18 L58 19 L50 26 L53 37 L43 31 L34 37 L37 26 L29 19 L39 18Z",
  "M12 39 L20 47 M20 39 L12 47",
  "M90 8 L96 16 M96 8 L90 16",
  "M39 91 Q47 82 54 93 Q48 103 39 91Z",
];
const DOTS: [number, number][] = [
  [65, 15],
  [103, 69],
  [9, 87],
  [68, 72],
  [111, 25],
];

function makePatternCanvas() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 120;
  const t = tile.getContext("2d")!;
  t.fillStyle = "#FD802E";
  t.fillRect(0, 0, 120, 120);
  t.strokeStyle = "#FFFDF5";
  t.lineWidth = 2.6;
  t.lineCap = "round";
  t.lineJoin = "round";
  for (const d of DOODLES) t.stroke(new Path2D(d));
  t.fillStyle = "#FFFDF5";
  for (const [x, y] of DOTS) {
    t.beginPath();
    t.arc(x, y, 2.2, 0, Math.PI * 2);
    t.fill();
  }

  const out = document.createElement("canvas");
  out.width = 2048;
  out.height = 512;
  const o = out.getContext("2d")!;
  const pat = o.createPattern(tile, "repeat")!;
  pat.setTransform(new DOMMatrix().scale(1.25));
  o.fillStyle = pat;
  o.fillRect(0, 0, out.width, out.height);
  return out;
}

/** Draws the word (white on transparent) to a canvas, like the template. */
function makeTextCanvas(
  text: string,
  font: { family: string; weight: string; style: string },
  letterSpacingEm: number,
  startPx: number,
  maxWidth: number
) {
  const chars = Array.from(text);
  const measure = document.createElement("canvas").getContext("2d")!;
  const run = (px: number) => {
    measure.font = `${font.style} ${font.weight} ${px}px ${font.family}`;
    let w = 0;
    for (const ch of chars) w += measure.measureText(ch).width;
    return w + Math.max(0, chars.length - 1) * letterSpacingEm * px;
  };

  let px = startPx;
  let runW = run(px);
  const total = () => runW + px * 0.132;
  if (total() > maxWidth) {
    px = (px * maxWidth) / total();
    runW = run(px);
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.max(4, Math.ceil(runW + px * 0.132));
  canvas.height = Math.max(4, Math.round(px * 1.1207));

  const ctx = canvas.getContext("2d")!;
  ctx.font = `${font.style} ${font.weight} ${px}px ${font.family}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";

  let x = (canvas.width - runW) / 2;
  const y = canvas.height * 0.515;
  for (const ch of chars) {
    ctx.fillText(ch, x, y);
    x += ctx.measureText(ch).width + letterSpacingEm * px;
  }
  return { canvas, runWidth: runW };
}

function applyTransform(text: string, transform: string) {
  if (transform === "uppercase") return text.toUpperCase();
  if (transform === "lowercase") return text.toLowerCase();
  if (transform === "capitalize")
    return text.replace(/\b\p{L}/gu, (c) => c.toUpperCase());
  return text;
}

type Page = {
  index: number;
  mesh: THREE.Mesh;
  material: THREE.ShaderMaterial;
  baseAngle: number;
};

/* =========================================================
   COMPONENT
========================================================= */
export function AnimatedHeading({
  children,
  className = "",
  id,
  as: Tag = "h2",
  pattern = true,
  color = "#ffffff",
}: {
  children: string;
  className?: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "span";
  /** true = your doodle pattern fill, false = solid `color` */
  pattern?: boolean;
  color?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLSpanElement>(null);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // Only run WebGL for headings that are on (or near) the screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    const host = hostRef.current;
    if (!root || !host) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

      (async () => {
  // Load Three.js only when this heading approaches the viewport.
  let THREE: typeof import("three");

  try {
    THREE = await import("three");
  } catch (error) {
    console.error("Failed to load Three.js:", error);

    if (!disposed) setFailed(true);
    return;
  }

  // Prevent initialising WebGL if this heading is no longer active.
  if (disposed) return;

  const cs = getComputedStyle(root);
  const fontPx = parseFloat(cs.fontSize) || 16;
  
      const font = {
        family: cs.fontFamily,
        weight: cs.fontWeight,
        style: cs.fontStyle,
      };
      const lsPx = parseFloat(cs.letterSpacing);
      const letterSpacingEm = Number.isFinite(lsPx) ? lsPx / fontPx : 0;
      const text = applyTransform(children, cs.textTransform);

      try {
        await document.fonts.load(
          `${font.style} ${font.weight} 100px ${font.family}`,
          text
        );
        await document.fonts.ready;
      } catch {}
      if (disposed) return;

      /* ---------- renderer ---------- */
      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        setFailed(true);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, CFG.maxDpr);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const el = renderer.domElement;
      el.style.cssText =
        "width:100%;height:100%;display:block;pointer-events:none;";
      host.appendChild(el);

      /* ---------- textures ---------- */
      const texFontPx = Math.min(
        700,
        Math.max(160, Math.ceil(fontPx * dpr * 1.5))
      );
      const maxTex = Math.min(renderer.capabilities.maxTextureSize, 4096);
      const { canvas: textCanvas, runWidth } = makeTextCanvas(
        text,
        font,
        letterSpacingEm,
        texFontPx,
        maxTex
      );
      const anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);

      const configure = (t: THREE.Texture) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        t.generateMipmaps = true;
        t.anisotropy = anisotropy;
        t.needsUpdate = true;
        return t;
      };

      const textTexture = configure(new THREE.CanvasTexture(textCanvas));

      let fillTexture: THREE.Texture;
      let fillAspect = 1;
      if (pattern) {
        const pc = makePatternCanvas();
        fillTexture = configure(new THREE.CanvasTexture(pc));
        fillAspect = pc.width / pc.height;
      } else {
        fillTexture = new THREE.DataTexture(
          new Uint8Array([255, 255, 255, 255]),
          1,
          1,
          THREE.RGBAFormat
        );
        fillTexture.needsUpdate = true;
      }

      /* ---------- scene ---------- */
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(CFG.fov, 1, 0.1, 100);
      camera.position.set(0, 0, CFG.distance);
      camera.lookAt(0, 0, 0);
      const group = new THREE.Group();
      scene.add(group);

      const textAspect = textCanvas.width / textCanvas.height;
      const wordHeight = CFG.worldHeight;
      const wordWidth = wordHeight * textAspect;
      const half = wordHeight / 2;

      const geometry = new THREE.PlaneGeometry(wordWidth, half, 8, 72);
      geometry.translate(0, half / 2, 0);

      const count = Math.max(4, Math.round(CFG.pageCount / 2) * 2);
      const step = (Math.PI * 2) / count;
      const pages: Page[] = [];

      for (let i = 0; i < count; i++) {
        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthTest: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          vertexShader: VERTEX,
          fragmentShader: FRAGMENT,
          uniforms: {
            uTexture: { value: textTexture },
            uFillTexture: { value: fillTexture },
            uUseFillTexture: { value: pattern ? 1 : 0 },
            uFillAspect: { value: fillAspect },
            uTextAspect: { value: textAspect },
            uTextureSize: { value: 1 },
            uTextColor: { value: new THREE.Color(color) },
            uSideColor: { value: new THREE.Color(CFG.sideColor) },
            uSideBrightness: { value: CFG.sideBrightness },
            uEdgeSoftness: { value: CFG.edgeSoftness },
            uAngle: { value: 0 },
            uOpacity: { value: 1 },
            uHalfHeight: { value: half },
            uPageCurl: { value: CFG.pageCurl },
            uCurlTiming: { value: CFG.curlTiming },
            uLengthSmoothing: { value: CFG.lengthSmoothing },
            uSplitGap: { value: CFG.splitGap },
            uPageDepth: { value: CFG.pageDepth },
            uCurlStrength: { value: 1 },
          },
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = i * step;
        mesh.renderOrder = i;
        group.add(mesh);
        pages.push({ index: i, mesh, material, baseAngle: i * step });
      }

      /* ---------- layout: map the word onto the real (invisible) text ---------- */
      const layout = () => {
        const W = root.clientWidth;
        const H = root.clientHeight;
        if (!W || !H) return;
        const cw = W * (1 + 2 * CFG.overscanX);
        const ch = H * (1 + 2 * CFG.overscanY);
        renderer.setSize(cw, ch, false);
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();

        const visibleWorldH =
          2 * Math.tan(THREE.MathUtils.degToRad(CFG.fov / 2)) * CFG.distance;
        const planeCssW = (W * textCanvas.width) / runWidth;
        const planeCssH = planeCssW / textAspect;
        const k = (planeCssH * visibleWorldH) / (wordHeight * ch);
        group.scale.setScalar(k);
      };

      /* ---------- animation pose (port of the template's loop) ---------- */
      const pose = (time: number) => {
        const set = (p: Page, angle: number, opacity: number, curl: number) => {
          const u = p.material.uniforms;
          p.mesh.rotation.x = angle;
          u.uAngle.value = angle;
          u.uOpacity.value = opacity;
          u.uCurlStrength.value = curl;
          u.uLengthSmoothing.value = CFG.lengthSmoothing * curl;
        };

        const delay = CFG.startDelay;
        const seq = CFG.sequence;
        const c = time % (delay + seq);
        const bottom = Math.floor(pages.length / 2);

        if (c < delay) {
          for (const p of pages) {
            if (p.index === 0) set(p, 0, 1, 0);
            else if (p.index === bottom) set(p, Math.PI, 1, 0);
            else set(p, p.baseAngle, 0, 0);
          }
          return;
        }

        const d = c - delay;
        const f = clamp01(d / seq);
        const edge = Math.max(Math.min(CFG.transition / seq, 0.45), 1e-4);
        const g = Math.min(smoother(f / edge), smoother((1 - f) / edge));
        const rot = d * CFG.rotationSpeed * Math.PI * 2;

        for (const p of pages) {
          const isTop = p.index === 0;
          const isBottom = p.index === bottom;
          set(
            p,
            lerp(isBottom ? Math.PI : 0, p.baseAngle + rot, g),
            isTop || isBottom ? 1 : g,
            g
          );
        }
      };

      /* ---------- loop ---------- */
      let t = 0;
      let last = performance.now();
      let raf = 0;
      let running = false;
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const draw = () => {
        pose(t);
        renderer.render(scene, camera);
      };

      const frame = (now: number) => {
        if (!running) return;
        const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
        last = now;
        t += dt;
        draw();
        raf = requestAnimationFrame(frame);
      };

      const start = () => {
        if (running || reduce || document.hidden) return;
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };
      const onVisibility = () => (document.hidden ? stop() : start());
      document.addEventListener("visibilitychange", onVisibility);

      const ro = new ResizeObserver(() => {
        layout();
        if (!running) draw();
      });
      ro.observe(root);

      layout();
      draw();
      setReady(true);
      start();

      cleanup = () => {
        stop();
        document.removeEventListener("visibilitychange", onVisibility);
        ro.disconnect();
        for (const p of pages) p.material.dispose();
        geometry.dispose();
        textTexture.dispose();
        fillTexture.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        if (el.parentElement === host) host.removeChild(el);
        setReady(false);
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [near, children, pattern, color]);

  return createElement(
    Tag,
    {
      ref: rootRef,
      id,
      className: `font-display relative inline-block ${className}`,
      style: {
        width: "fit-content",
        whiteSpace: "nowrap",
        // real text stays in the DOM (SEO + screen readers) but is hidden
        // while the WebGL version draws it; shown if WebGL is unavailable.
        color: failed ? undefined : "transparent",
        opacity: failed || ready || !near ? 1 : 1,
      },
    },
    children,
    createElement("span", {
      ref: hostRef,
      "aria-hidden": "true",
      style: {
        position: "absolute",
        left: `${-CFG.overscanX * 100}%`,
        top: `${-CFG.overscanY * 100}%`,
        width: `${(1 + 2 * CFG.overscanX) * 100}%`,
        height: `${(1 + 2 * CFG.overscanY) * 100}%`,
        pointerEvents: "none",
      },
    })
  );
}