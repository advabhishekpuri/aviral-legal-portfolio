"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const POINTER_FINE_QUERY = "(pointer: fine)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeCursorSupport(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const fineMql = window.matchMedia(POINTER_FINE_QUERY);
  const motionMql = window.matchMedia(REDUCED_MOTION_QUERY);
  fineMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    fineMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getCursorSupportSnapshot() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia(POINTER_FINE_QUERY).matches &&
    !window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary';

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeCursorSupport,
    getCursorSupportSnapshot,
    () => false
  );

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let rafId = 0;

    const updateAppearance = () => {
      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;

      const opacity = visible ? "1" : "0";
      ring.style.opacity = opacity;
      dot.style.opacity = opacity;

      const ringScale = pressed ? 0.85 : hovering ? 1.55 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.borderColor = hovering
        ? "rgba(212, 175, 55, 0.72)"
        : "rgba(200, 169, 106, 0.42)";
      ring.style.backgroundColor = hovering
        ? "rgba(200, 169, 106, 0.08)"
        : "transparent";

      const dotScale = pressed ? 1.4 : hovering ? 0.65 : 1;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      updateAppearance();

      if (Math.abs(targetX - ringX) > 0.1 || Math.abs(targetY - ringY) > 0.1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        ringX = targetX;
        ringY = targetY;
        updateAppearance();
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }
      const el = e.target as Element | null;
      hovering = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      scheduleTick();
    };

    const onMouseDown = () => {
      pressed = true;
      scheduleTick();
    };

    const onMouseUp = () => {
      pressed = false;
      scheduleTick();
    };

    const onMouseLeave = () => {
      visible = false;
      updateAppearance();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[#c8a96a]/40 opacity-0 transition-[border-color,background-color,opacity] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#d4af37] opacity-0 transition-opacity duration-200 will-change-transform"
      />
    </div>
  );
}
