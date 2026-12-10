import React, { useEffect, useRef, useState } from "react";
import { prefersLite } from "../utils/devicePerf";

/*
  Soft pond ripples behind the page content.

  - Lives on one fixed canvas layered above the sunset sky but below all
    content, so rings only show through the backdrop and never sit on top
    of text, images, buttons or the magnetic headlines.
  - Mouse/pen: a ripple is dropped only after the cursor has travelled a
    fair distance, at most every ~140 ms, and never while over form fields
    or controls. Touch: one ripple per tap, no movement tracking.
  - At most MAX_RIPPLES at once; the loop only runs while a ripple is alive.
  - Rings use the current theme accent, so they follow the sunset palette.
  - Reduced motion, data saver, low-end hardware, or slow frames → a faint
    static ring pattern instead.
*/

const MAX_RIPPLES = 5;
const MIN_TRAVEL = 60; // px of cursor movement between drops
const MIN_INTERVAL = 140; // ms between drops
const SKIP = "a, button, input, textarea, select, label, [role='button'], .swiper-pagination";

const REDUCED = "(prefers-reduced-motion: reduce)";
const easeOut = (t) => 1 - (1 - t) ** 3;

function initialMode() {
  if (typeof window === "undefined") return "static";
  if (window.matchMedia?.(REDUCED).matches || prefersLite()) return "static";
  return "live";
}

function accentColor() {
  const root = document.documentElement;
  return (
    root.style.getPropertyValue("--color-accent").trim() ||
    getComputedStyle(root).getPropertyValue("--color-accent").trim() ||
    "#64FFDA"
  );
}

export default function PondRipples() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState(initialMode);

  useEffect(() => {
    const mq = window.matchMedia?.(REDUCED);
    if (!mq) return;
    const onChange = () => setMode(initialMode());
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (mode !== "live") return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setMode("static");
      return;
    }

    let dpr = 1;
    let w = 0;
    let h = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ripples = [];
    let raf = 0;
    let lastDrop = 0;
    let lastX = -1e4;
    let lastY = -1e4;

    // Frame-time watchdog while animating: if frames are mostly slow,
    // give up on the live effect.
    let slow = 0;
    let frames = 0;
    let prevT = 0;

    const drop = (x, y, strength, maxR, duration) => {
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({ x, y, strength, maxR, duration, t0: performance.now() });
      if (!raf) {
        prevT = 0;
        raf = requestAnimationFrame(draw);
      }
    };

    const draw = (now) => {
      if (prevT && frames < 180) {
        frames++;
        if (now - prevT > 40) slow++;
        if (frames === 180 && slow > 135) {
          setMode("static");
          return;
        }
      }
      prevT = now;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = accentColor();
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const p = (now - r.t0) / r.duration;
        if (p >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const e = easeOut(p);
        const fade = (1 - p) ** 2;
        // A leading ring and a softer trailing one, like a real drop.
        ctx.lineWidth = 1.75;
        ctx.globalAlpha = r.strength * fade;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 4 + r.maxR * e, 0, Math.PI * 2);
        ctx.stroke();

        const inner = r.maxR * easeOut(Math.max(0, p - 0.14));
        if (inner > 2) {
          ctx.lineWidth = 1.25;
          ctx.globalAlpha = r.strength * 0.6 * fade;
          ctx.beginPath();
          ctx.arc(r.x, r.y, inner, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = ripples.length ? requestAnimationFrame(draw) : 0;
      if (!raf) ctx.clearRect(0, 0, w, h);
    };

    const overControl = (target) => target instanceof Element && target.closest(SKIP);

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastDrop < MIN_INTERVAL) return;
      if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < MIN_TRAVEL) return;
      if (overControl(e.target)) return;
      lastDrop = now;
      lastX = e.clientX;
      lastY = e.clientY;
      drop(e.clientX, e.clientY, 0.42, 90, 1600);
    };

    const onDown = (e) => {
      if (e.pointerType !== "touch" || overControl(e.target)) return;
      drop(e.clientX, e.clientY, 0.5, 120, 1900);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  if (mode === "static") {
    return <div aria-hidden="true" className="pond-static pointer-events-none fixed inset-0 -z-10" />;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
