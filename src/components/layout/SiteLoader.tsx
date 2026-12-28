"use client";

import { useSite } from "@/components/layout/Locale";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const INTRO_SESSION_KEY = "212-intro-loader-v3";
const RING_RADIUS = 88;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const BUBBLES = [
  { left: "8%", size: 8, delay: "0s", duration: "1.35s", drift: "-10px" },
  { left: "14%", size: 13, delay: "0.18s", duration: "1.6s", drift: "12px" },
  { left: "21%", size: 7, delay: "0.06s", duration: "1.2s", drift: "-8px" },
  { left: "27%", size: 16, delay: "0.26s", duration: "1.75s", drift: "14px" },
  { left: "33%", size: 9, delay: "0.12s", duration: "1.4s", drift: "-12px" },
  { left: "39%", size: 11, delay: "0.32s", duration: "1.5s", drift: "9px" },
  { left: "45%", size: 18, delay: "0.08s", duration: "1.8s", drift: "-14px" },
  { left: "51%", size: 10, delay: "0.22s", duration: "1.3s", drift: "11px" },
  { left: "56%", size: 14, delay: "0.04s", duration: "1.65s", drift: "-9px" },
  { left: "62%", size: 8, delay: "0.29s", duration: "1.25s", drift: "10px" },
  { left: "68%", size: 15, delay: "0.14s", duration: "1.7s", drift: "-13px" },
  { left: "74%", size: 9, delay: "0.35s", duration: "1.45s", drift: "8px" },
  { left: "80%", size: 12, delay: "0.1s", duration: "1.55s", drift: "-11px" },
  { left: "86%", size: 7, delay: "0.24s", duration: "1.3s", drift: "12px" },
  { left: "92%", size: 14, delay: "0.16s", duration: "1.68s", drift: "-8px" },
];

export function SiteLoader() {
  const { ar } = useSite();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"heating" | "boiling" | "exiting" | "done">("heating");
  const [routePulseKey, setRoutePulseKey] = useState(0);

  const loaderRef = useRef<HTMLDivElement>(null);
  const degreeRef = useRef<HTMLSpanElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string | null>(null);
  const hasStartedRef = useRef(false);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let alreadySeen = false;
    if (!hasStartedRef.current) {
      try {
        alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      } catch {
        // Ignore storage access errors.
      }
    }

    if (reducedMotion || alreadySeen) {
      if (loaderRef.current) loaderRef.current.style.display = "none";
      const dismissId = window.requestAnimationFrame(() => setPhase("done"));
      return () => window.cancelAnimationFrame(dismissId);
    }

    hasStartedRef.current = true;

    const heatPhaseOneMs = 900; // 200.0 -> 211.0°F
    const heatExtraDegMs = 550; // 211.0 -> 212°F (dramatic extra degree)
    const totalHeatMs = heatPhaseOneMs + heatExtraDegMs;
    const boilHoldMs = 880; // Full boiling bubbles + steam + pulse moment
    const exitDurationMs = 700;

    let startTime: number | null = null;
    let rafId = 0;
    let boilTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;

      let temp: number;
      let progress: number;

      if (elapsed < heatPhaseOneMs) {
        const t = Math.min(1, elapsed / heatPhaseOneMs);
        const eased = 1 - Math.pow(1 - t, 2.4);
        temp = 200 + eased * 11;
        progress = eased * 0.78;
      } else {
        const t = Math.min(1, (elapsed - heatPhaseOneMs) / heatExtraDegMs);
        // Deliberate slow-in, snappy-settle for the final degree.
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        temp = 211 + eased;
        progress = 0.78 + eased * 0.22;
      }

      if (degreeRef.current) {
        degreeRef.current.textContent = temp >= 211.96 ? "212" : temp.toFixed(1);
      }
      if (arcRef.current) {
        arcRef.current.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - progress)}`;
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.03, progress)})`;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = `${0.2 + progress * 0.8}`;
      }

      if (elapsed < totalHeatMs) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (degreeRef.current) degreeRef.current.textContent = "212";
        if (arcRef.current) arcRef.current.style.strokeDashoffset = "0";
        if (barRef.current) barRef.current.style.transform = "scaleX(1)";
        try {
          window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
        } catch {
          // Ignore storage write errors.
        }
        setPhase("boiling");

        boilTimer = setTimeout(() => {
          setPhase("exiting");
          doneTimer = setTimeout(() => {
            setPhase("done");
          }, exitDurationMs);
        }, boilHoldMs);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (boilTimer) clearTimeout(boilTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  // Show a subtle top progress sweep on client-side route transitions across desktop and mobile.
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      setRoutePulseKey((count) => count + 1);
    }
  }, [pathname]);

  const isBoiling = phase === "boiling" || phase === "exiting";

  return (
    <>
      {routePulseKey > 0 && (
        <div key={routePulseKey} className="site-route-bar" aria-hidden="true">
          <span />
        </div>
      )}

      {phase !== "done" && (
        <div
          ref={loaderRef}
          className={`site-loader${isBoiling ? " is-boiling" : ""}${phase === "exiting" ? " is-exiting" : ""}`}
          aria-hidden="true"
        >
          <div className="site-loader-grid" />
          <div ref={glowRef} className="site-loader-glow" />

          <div className="site-loader-boil-layer">
            <div className="site-loader-steam site-loader-steam-1" />
            <div className="site-loader-steam site-loader-steam-2" />
            <div className="site-loader-steam site-loader-steam-3" />

            {BUBBLES.map((bubble, index) => (
              <span
                key={index}
                className="site-loader-bubble"
                style={
                  {
                    left: bubble.left,
                    width: `${bubble.size}px`,
                    height: `${bubble.size}px`,
                    animationDelay: bubble.delay,
                    animationDuration: bubble.duration,
                    "--bubble-drift": bubble.drift,
                  } as React.CSSProperties
                }
              />
            ))}
            <div className="site-loader-horizon" />
          </div>

          <div className="site-loader-inner">
            <div className="site-loader-mark">
              <Image
                src="/images/brand/212-logo.png"
                alt=""
                width={140}
                height={99}
                priority
              />
            </div>

            <div className="site-loader-gauge">
              <span className="site-loader-pulse-ring site-loader-pulse-ring-1" />
              <span className="site-loader-pulse-ring site-loader-pulse-ring-2" />

              <svg viewBox="0 0 212 212" className="site-loader-ring" aria-hidden="true">
                <circle
                  cx="106"
                  cy="106"
                  r={RING_RADIUS + 10}
                  className="site-loader-ring-ticks"
                />
                <circle
                  cx="106"
                  cy="106"
                  r={RING_RADIUS}
                  className="site-loader-ring-track"
                />
                <circle
                  ref={arcRef}
                  cx="106"
                  cy="106"
                  r={RING_RADIUS}
                  className="site-loader-ring-progress"
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={RING_CIRCUMFERENCE}
                />
              </svg>

              <div className="site-loader-gauge-core">
                <span className="site-loader-state">
                  {isBoiling ? (ar ? "درجة الغليان" : "BOILING POINT") : (ar ? "ترتفع الحرارة" : "HEATING UP")}
                </span>
                <div className="site-loader-readout">
                  <span ref={degreeRef} className="tabular-nums">200.0</span>
                  <sup className="degree-unit">°F</sup>
                </div>
                <span className="site-loader-substate">
                  {isBoiling ? (ar ? "بخار · حركة" : "STEAM · MOVEMENT") : (ar ? "211°F بداية التحوّل" : "211°F IS POTENTIAL")}
                </span>
              </div>
            </div>

            <div className="site-loader-track">
              <span ref={barRef} className="site-loader-fill" />
            </div>

            <p className="site-loader-caption">
              {ar ? "الدرجة الإضافية · القاهرة · الخليج · شمال أفريقيا" : "THE EXTRA DEGREE · CAIRO · GULF · NORTH AFRICA"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
