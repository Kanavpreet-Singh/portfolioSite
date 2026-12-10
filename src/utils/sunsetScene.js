// Scroll-driven day → sunset → evening palette.
//
// Every stage keeps light text on a dark-enough surface so contrast never
// dips: the "day" is a deep afternoon blue rather than a white page, which
// keeps the site's dark identity. The final stage is the site's original
// navy/teal palette, so the page ends exactly where it always did.

// `at` is the page-scroll progress (0–1) where the stage is fully reached.
export const STAGES = [
  {
    at: 0,
    theme: {
      bg: "#0F3557",
      bgSoft: "#134068",
      bgSoft2: "#184C7A",
      text: "#F8F8FF",
      muted: "#D3E0EC",
      accent: "#64FFDA",
    },
    sky: { top: "#1A5C92", mid: "#3D86BC", low: "#7FB6DA", horizon: "#0B2A45" },
    sun: { core: "#FFF8E1", glow: "#FFE9A8" },
  },
  {
    at: 0.32,
    theme: {
      bg: "#1A2C4E",
      bgSoft: "#20355B",
      bgSoft2: "#273F69",
      text: "#F8F8FF",
      muted: "#D8DAE6",
      accent: "#A8F4C8",
    },
    sky: { top: "#28497C", mid: "#7F7AA6", low: "#F0B07C", horizon: "#141F38" },
    sun: { core: "#FFEFC2", glow: "#FFCF85" },
  },
  {
    at: 0.58,
    theme: {
      bg: "#24183A",
      bgSoft: "#2D1F47",
      bgSoft2: "#372654",
      text: "#FFF8F4",
      muted: "#E4CFDC",
      accent: "#FFC27A",
    },
    sky: { top: "#2B2155", mid: "#9B3E6E", low: "#FF8A4C", horizon: "#160E24" },
    sun: { core: "#FFD08A", glow: "#FF7A3D" },
  },
  {
    at: 0.84,
    theme: {
      bg: "#0A192F",
      bgSoft: "#0F1E35",
      bgSoft2: "#132542",
      text: "#F8F8FF",
      muted: "#94A3B8",
      accent: "#64FFDA",
    },
    sky: { top: "#050C1A", mid: "#0E1F3D", low: "#2A2548", horizon: "#060F1E" },
    sun: { core: "#FF9F5A", glow: "#C2410C" },
  },
  {
    at: 1,
    theme: {
      bg: "#0A192F",
      bgSoft: "#0F1E35",
      bgSoft2: "#132542",
      text: "#F8F8FF",
      muted: "#94A3B8",
      accent: "#64FFDA",
    },
    sky: { top: "#050C1A", mid: "#0B1A33", low: "#13294A", horizon: "#060F1E" },
    sun: { core: "#FF9F5A", glow: "#C2410C" },
  },
];

// The single frame shown when motion is reduced or the device is slow:
// a held golden-hour moment with a low, warm sun.
export const STATIC_PROGRESS = 0.5;

const THEME_VARS = {
  bg: "--color-bg",
  bgSoft: "--color-bg-soft",
  bgSoft2: "--color-bg-soft2",
  text: "--color-text",
  muted: "--color-muted",
  accent: "--color-accent",
};

const hexCache = new Map();
function toRgb(hex) {
  let rgb = hexCache.get(hex);
  if (!rgb) {
    const n = parseInt(hex.slice(1), 16);
    rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    hexCache.set(hex, rgb);
  }
  return rgb;
}

function mix(a, b, t) {
  const A = toRgb(a);
  const B = toRgb(b);
  const c = (i) => Math.round(A[i] + (B[i] - A[i]) * t);
  return `rgb(${c(0)} ${c(1)} ${c(2)})`;
}

const smooth = (t) => t * t * (3 - 2 * t);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function mixGroup(a, b, t) {
  const out = {};
  for (const k in a) out[k] = mix(a[k], b[k], t);
  return out;
}

function sample(p) {
  let i = 0;
  while (i < STAGES.length - 2 && p > STAGES[i + 1].at) i++;
  const a = STAGES[i];
  const b = STAGES[i + 1];
  const t = smooth(clamp01((p - a.at) / (b.at - a.at)));
  return {
    theme: mixGroup(a.theme, b.theme, t),
    sky: mixGroup(a.sky, b.sky, t),
    sun: mixGroup(a.sun, b.sun, t),
  };
}

// Writes the frame for progress `p`. Theme tokens go on <html> so every
// component re-tints; scene values go only on the fixed sky element so the
// per-frame work stays local to that layer.
export function applyFrame(p, sceneEl, metaThemeColor) {
  p = clamp01(p);
  const { theme, sky, sun } = sample(p);

  const rootStyle = document.documentElement.style;
  for (const k in THEME_VARS) rootStyle.setProperty(THEME_VARS[k], theme[k]);
  if (metaThemeColor) metaThemeColor.setAttribute("content", theme.bg);

  if (!sceneEl) return;
  const s = sceneEl.style;
  s.setProperty("--sky-top", sky.top);
  s.setProperty("--sky-mid", sky.mid);
  s.setProperty("--sky-low", sky.low);
  s.setProperty("--sky-horizon", sky.horizon);
  s.setProperty("--sun-core", sun.core);
  s.setProperty("--sun-glow", sun.glow);

  // Sun arcs from high on the right down past the horizon (~84% height).
  const sunT = smooth(clamp01(p / 0.8));
  const x = 76 - 10 * sunT; // vw
  const y = 12 + 84 * sunT; // vh
  s.setProperty("--sun-x", `${x}vw`);
  s.setProperty("--sun-y", `${y}vh`);
  s.setProperty("--sun-scale", (1 + 0.35 * sunT).toFixed(3));

  // Warm horizon glow peaks around sunset; stars and the original teal
  // ambience come in as evening arrives.
  const glow = Math.max(0, 1 - Math.abs(p - 0.58) / 0.3);
  const night = smooth(clamp01((p - 0.6) / 0.28));
  s.setProperty("--horizon-glow", glow.toFixed(3));
  s.setProperty("--night", night.toFixed(3));
  s.setProperty("--sun-opacity", (1 - smooth(clamp01((p - 0.72) / 0.14))).toFixed(3));
  // The scrim behind content: a touch lighter in daylight so the sky reads,
  // back to the original 80% at night.
  s.setProperty("--scrim", (0.72 + 0.08 * night).toFixed(3));
}
