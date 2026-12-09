"use client";

import { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function ScrollSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export default function SmoothScroll() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // لا تمرير ناعم على الأجهزة الضعيفة أو اللمسية ذات الذاكرة القليلة
    const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
    if (weak) return;
    const start = () => setEnabled(true);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1500);
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(idle) : clearTimeout(idle));
  }, []);

  if (!enabled) return null;

  return (
    <ReactLenis root options={{ autoRaf: true, anchors: true }}>
      <ScrollSync />
    </ReactLenis>
  );
}
