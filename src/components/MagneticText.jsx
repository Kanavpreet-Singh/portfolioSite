import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

/*
  Cursor-following headline. Each letter drifts, and leans, a few pixels
  toward a nearby cursor and eases back when it leaves.

  - Only splits into letters on devices with a fine, hovering pointer and
    no reduced-motion preference; everywhere else it renders the plain
    heading, unchanged.
  - Letters move with transforms only, so layout never shifts.
  - One shared pointer listener and one rAF loop serve every heading, and
    the loop stops as soon as all letters have settled.
  - Screen readers get the intact text; the split letters are aria-hidden.
*/

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCED = "(prefers-reduced-motion: reduce)";

function canAnimate() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(FINE_POINTER).matches && !window.matchMedia(REDUCED).matches;
}

function useCanAnimate() {
  const [ok, setOk] = useState(canAnimate);
  useEffect(() => {
    if (!window.matchMedia) return;
    const queries = [window.matchMedia(FINE_POINTER), window.matchMedia(REDUCED)];
    const update = () => setOk(canAnimate());
    queries.forEach((q) => q.addEventListener?.("change", update));
    return () => queries.forEach((q) => q.removeEventListener?.("change", update));
  }, []);
  return ok;
}

/* ───────── shared controller ───────── */

const instances = new Set();
let pointer = null; // { x, y } in client coords, or null when outside
let rafId = 0;
let lastTime = 0;
let listening = false;

function wake() {
  if (!rafId) {
    lastTime = 0;
    rafId = requestAnimationFrame(tick);
  }
}

function onPointerMove(e) {
  if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
  pointer = { x: e.clientX, y: e.clientY };
  wake();
}
function onPointerLeave() {
  pointer = null;
  wake();
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", wake, { passive: true });
  document.documentElement.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("blur", onPointerLeave);
}
function unlisten() {
  if (!listening || instances.size) return;
  listening = false;
  window.removeEventListener("pointermove", onPointerMove);
  window.removeEventListener("scroll", wake);
  document.documentElement.removeEventListener("pointerleave", onPointerLeave);
  window.removeEventListener("blur", onPointerLeave);
  cancelAnimationFrame(rafId);
  rafId = 0;
}

function tick(now) {
  const dt = lastTime ? Math.min(64, now - lastTime) : 16.7;
  lastTime = now;
  // Frame-rate independent easing (≈0.16 per 60 Hz frame).
  const k = 1 - Math.pow(1 - 0.16, dt / 16.7);
  let moving = false;
  instances.forEach((inst) => {
    if (inst.step(k)) moving = true;
  });
  rafId = moving ? requestAnimationFrame(tick) : 0;
}

function createInstance(heading) {
  let letters = []; // { el, cx, cy, tx, ty, r }
  let fontSize = 16;
  let visible = false;
  let resting = true;

  const measure = () => {
    const cs = getComputedStyle(heading);
    fontSize = parseFloat(cs.fontSize) || 16;
    heading.style.setProperty("--hw", `${heading.clientWidth}px`);
    heading.style.setProperty("--hh", `${heading.clientHeight}px`);
    const els = heading.querySelectorAll("[data-letter]");
    const prev = letters;
    letters = Array.from(els, (el, i) => {
      // offset* ignores transforms, so this is the letter's resting spot.
      const lx = el.offsetLeft;
      const ly = el.offsetTop;
      el.style.setProperty("--lx", `${lx}px`);
      el.style.setProperty("--ly", `${ly}px`);
      const old = prev[i];
      return {
        el,
        cx: lx + el.offsetWidth / 2,
        cy: ly + el.offsetHeight / 2,
        tx: old ? old.tx : 0,
        ty: old ? old.ty : 0,
        r: old ? old.r : 0,
      };
    });
  };

  const step = (k) => {
    if (!visible && resting) return false;
    const radius = Math.max(140, fontSize * 3.2);
    const maxShift = Math.min(9, fontSize * 0.14);
    const maxTilt = 9; // degrees

    let px = 0;
    let py = 0;
    let near = false;
    if (pointer && visible) {
      const rect = heading.getBoundingClientRect();
      px = pointer.x - rect.left;
      py = pointer.y - rect.top;
      near =
        px > -radius && py > -radius && px < rect.width + radius && py < rect.height + radius;
    }

    let moving = false;
    for (const l of letters) {
      let gx = 0;
      let gy = 0;
      let gr = 0;
      if (near) {
        const dx = px - l.cx;
        const dy = py - l.cy;
        const d = Math.hypot(dx, dy);
        if (d < radius) {
          const f = (1 - d / radius) ** 2;
          const inv = d > 0.001 ? 1 / d : 0;
          gx = dx * inv * f * maxShift;
          gy = dy * inv * f * maxShift;
          gr = Math.max(-1, Math.min(1, dx / radius)) * f * maxTilt;
        }
      }
      const nx = l.tx + (gx - l.tx) * k;
      const ny = l.ty + (gy - l.ty) * k;
      const nr = l.r + (gr - l.r) * k;
      const settled =
        Math.abs(gx - nx) < 0.02 && Math.abs(gy - ny) < 0.02 && Math.abs(gr - nr) < 0.02;
      if (settled) {
        if (l.tx !== gx || l.ty !== gy || l.r !== gr) {
          l.tx = gx;
          l.ty = gy;
          l.r = gr;
          l.el.style.transform =
            gx || gy || gr ? `translate3d(${gx}px,${gy}px,0) rotate(${gr}deg)` : "";
        }
      } else {
        moving = true;
        l.tx = nx;
        l.ty = ny;
        l.r = nr;
        l.el.style.transform = `translate3d(${nx.toFixed(2)}px,${ny.toFixed(2)}px,0) rotate(${nr.toFixed(2)}deg)`;
      }
    }
    // Once settled the loop sleeps; the next pointer move or scroll wakes it.
    resting = !moving;
    return moving;
  };

  // Only headings on screen do any work.
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  io.observe(heading);

  const ro = new ResizeObserver(() => measure());
  ro.observe(heading);
  measure();
  document.fonts?.ready.then(() => heading.isConnected && measure());

  const inst = {
    step,
    destroy() {
      io.disconnect();
      ro.disconnect();
      letters.forEach((l) => (l.el.style.transform = ""));
    },
  };
  return inst;
}

/* ───────── component ───────── */

// `text` keeps the exact headline copy; "\n" marks a forced line break.
export default function MagneticText({ as = "h2", text, className = "", gradient = false }) {
  const Tag = as;
  const ref = useRef(null);
  const enabled = useCanAnimate();

  useLayoutEffect(() => {
    if (!enabled || !ref.current) return;
    const inst = createInstance(ref.current);
    instances.add(inst);
    listen();
    return () => {
      instances.delete(inst);
      inst.destroy();
      unlisten();
    };
  }, [enabled, text]);

  const lines = text.split("\n");

  if (!enabled) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={`${className} magnetic ${gradient ? "magnetic-gradient" : ""}`}
    >
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span aria-hidden="true">
        {lines.map((line, li) => (
          <React.Fragment key={li}>
            {li > 0 && <br />}
            {line.split(" ").map((word, wi) => (
              <React.Fragment key={wi}>
                {wi > 0 && " "}
                <span className="magnetic-word">
                  {Array.from(word).map((ch, ci) => (
                    <span key={ci} data-letter className="magnetic-letter">
                      {ch}
                    </span>
                  ))}
                </span>
              </React.Fragment>
            ))}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
}
