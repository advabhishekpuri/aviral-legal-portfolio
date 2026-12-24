"use client";

import React, {
  useEffect,
  useRef,
  useSyncExternalStore,
  Component,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const ChambersScene = dynamic(
  () => import("./ChambersScene").then((mod) => mod.ChambersScene),
  { ssr: false }
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticCourthouseFallback() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0b0d11]">
      <Image
        src="/images/courthouse-hero.png"
        alt="Conceptual architectural illustration of a classical legal chamber"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d11]/75 via-[#0b0d11]/55 to-[#0b0d11]/95" />
    </div>
  );
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function subscribeMediaQuery(query: string, callback: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

const noopSubscribe = () => () => {};

export function ChambersCanvas() {
  const scrollProgressRef = useRef(0);

  const webglReady = useSyncExternalStore(
    noopSubscribe,
    () => detectWebGL(),
    () => false
  );

  const reducedMotion = useSyncExternalStore(
    (cb) => subscribeMediaQuery("(prefers-reduced-motion: reduce)", cb),
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );

  const isMobile = useSyncExternalStore(
    (cb) => subscribeMediaQuery("(max-width: 768px)", cb),
    () => window.matchMedia("(max-width: 768px)").matches,
    () => false
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollProgressRef.current = self.progress;
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  if (!webglReady) {
    return <StaticCourthouseFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#0b0d11]"
    >
      <WebGLErrorBoundary fallback={<StaticCourthouseFallback />}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 2.15, 9.2], fov: 46, near: 0.1, far: 80 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMappingExposure: 1.05,
          }}
        >
          <ChambersScene
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </WebGLErrorBoundary>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d11]/45 via-transparent to-[#0b0d11]/70" />
    </div>
  );
}
