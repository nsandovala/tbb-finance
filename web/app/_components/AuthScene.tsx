"use client";

import { useEffect, useRef } from "react";
import styles from "./AuthScene.module.css";

export default function AuthScene() {
  const bgRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canParallax = () => !reducedMotion.matches && window.innerWidth >= 834;

    let tx = 0;
    let ty = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const tick = () => {
      tx += (targetX - tx) * 0.08;
      ty += (targetY - ty) * 0.08;
      bg.style.setProperty("--parallax-x", `${tx.toFixed(2)}px`);
      bg.style.setProperty("--parallax-y", `${ty.toFixed(2)}px`);
      if (Math.abs(targetX - tx) > 0.05 || Math.abs(targetY - ty) > 0.05) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!canParallax()) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      // Negative so the background drifts opposite to the cursor — a slight
      // depth cue, max perceived displacement ~8px.
      targetX = nx * -8;
      targetY = ny * -6;
      schedule();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const onMotionChange = () => {
      if (!reducedMotion.matches) return;
      targetX = 0;
      targetY = 0;
      tx = 0;
      ty = 0;
      bg.style.setProperty("--parallax-x", "0px");
      bg.style.setProperty("--parallax-y", "0px");
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div className={styles.scene} aria-hidden="true">
      <div ref={bgRef} className={styles.bg} />
      <div className={styles.vignette} />
      <svg
        className={styles.comet}
        viewBox="0 0 400 400"
        preserveAspectRatio="xMaxYMin meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="amon-comet-tail" x1="0" y1="0" x2="1" y2="0.68">
            <stop offset="0%" stopColor="rgba(248, 234, 208, 0)" />
            <stop offset="55%" stopColor="rgba(248, 234, 208, 0.1)" />
            <stop offset="88%" stopColor="rgba(246, 224, 182, 0.42)" />
            <stop offset="100%" stopColor="rgba(255, 226, 170, 0.95)" />
          </linearGradient>
          <radialGradient id="amon-comet-core" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="rgba(255, 232, 182, 0.95)" />
            <stop offset="60%" stopColor="rgba(255, 220, 160, 0.35)" />
            <stop offset="100%" stopColor="rgba(255, 220, 160, 0)" />
          </radialGradient>
        </defs>
        <path
          className={styles.cometTail}
          d="M18 36 Q 170 118 320 238"
          stroke="url(#amon-comet-tail)"
          strokeWidth="1.1"
        />
        <circle cx="320" cy="238" r="9" fill="url(#amon-comet-core)" />
      </svg>
    </div>
  );
}
