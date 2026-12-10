import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { applyFrame, STATIC_PROGRESS } from "../utils/sunsetScene";

// Devices that get the static frame up front.
function prefersLite() {
  const nav = typeof navigator !== "undefined" ? navigator : {};
  const conn = nav.connection;
  return Boolean(
    (conn && conn.saveData) ||
      (nav.deviceMemory && nav.deviceMemory <= 2) ||
      (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)
  );
}

const reducedMotionQuery = () =>
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

// Fixed backdrop behind the whole page. Scroll position drives a
// day → sunset → evening scene and re-tints the site's theme tokens.
// It never listens for anything but passive scroll, so normal (and
// touch/momentum) scrolling is untouched.
export default function SunsetSky() {
  const sceneRef = useRef(null);
  const [mode, setMode] = useState(() =>
    reducedMotionQuery()?.matches || prefersLite() ? "static" : "live"
  );

  // Follow the reduced-motion setting if it changes while the page is open.
  useEffect(() => {
    const mq = reducedMotionQuery();
    if (!mq) return;
    const onChange = (e) => setMode(e.matches || prefersLite() ? "static" : "live");
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    const meta = document.querySelector('meta[name="theme-color"]');

    if (mode === "static") {
      applyFrame(STATIC_PROGRESS, scene, meta);
      return;
    }

    let maxScroll = 1;
    const measure = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };
    measure();

    // Quantise progress so the theme tokens (which restyle the whole page)
    // only change when there's a visible difference. "lite" (slow device
    // detected while scrolling) keeps the scroll sync but updates less often.
    const STEPS = mode === "lite" ? 60 : 400;
    let lastStep = -1;
    let frame = 0;

    // Watchdog: time only consecutive scroll-driven frames — never page
    // load or idle time — and only act on sustained slowness. It drops to
    // "lite", which stays where the visitor is, so the scene never jumps.
    let slowFrames = 0;
    let sampled = 0;
    let lastRender = 0;
    const watch = (now) => {
      if (mode !== "live" || sampled >= 60) return;
      const gap = now - lastRender;
      lastRender = now;
      if (gap > 150) return; // a new scroll gesture, not a frame interval
      sampled++;
      if (gap > 50) slowFrames++;
      if (sampled === 60 && slowFrames > 42) setMode("lite");
    };

    const render = (now) => {
      frame = 0;
      if (now) watch(now);
      const step = Math.round((window.scrollY / maxScroll) * STEPS);
      if (step === lastStep) return;
      lastStep = step;
      applyFrame(step / STEPS, scene, meta);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const onResize = () => {
      measure();
      lastStep = -1;
      schedule();
    };

    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    // Content height changes (images, fonts, swiper) alter the scroll range.
    const ro = "ResizeObserver" in window ? new ResizeObserver(onResize) : null;
    ro?.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [mode]);

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      data-mode={mode}
      className="sunset-scene pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="sunset-sky absolute inset-0" />
      <div className="sunset-stars absolute inset-0" />
      <div className="sunset-horizon-glow absolute inset-x-0 bottom-0" />
      <div className="sunset-sun" />

      {/* The site's original teal ambience, now the evening atmosphere. */}
      <div className="sunset-ambient absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(100,255,218,0.12),transparent_36%),radial-gradient(circle_at_82%_22%,rgba(56,189,248,0.10),transparent_34%),radial-gradient(circle_at_50%_82%,rgba(14,165,233,0.09),transparent_38%)] motion-safe:animate-[pulse_9s_ease-in-out_infinite]" />
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-accent/12 blur-3xl motion-safe:animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-140px] right-[-60px] h-[26rem] w-[26rem] rounded-full bg-sky-400/10 blur-3xl motion-safe:animate-[pulse_11s_ease-in-out_infinite]" />
        <div className="sunset-ambient-spin absolute inset-[-25%] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(100,255,218,0.08),transparent_28%,rgba(56,189,248,0.08),transparent_62%,rgba(100,255,218,0.08))] blur-3xl motion-safe:animate-[spin_50s_linear_infinite]" />
      </div>

      <svg
        className="sunset-hills absolute inset-x-0 bottom-0 h-[16vh] w-full"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path
          d="M0 96 C 160 60 300 70 440 92 S 720 120 860 88 S 1140 50 1280 78 S 1400 96 1440 90 V160 H0 Z"
          opacity="0.55"
        />
        <path d="M0 124 C 200 100 360 110 540 126 S 900 140 1080 118 S 1340 104 1440 116 V160 H0 Z" />
      </svg>

      <div className="absolute inset-0 bg-grid opacity-50" />
      <div className="sunset-scrim absolute inset-0" />
    </div>
  );
}
