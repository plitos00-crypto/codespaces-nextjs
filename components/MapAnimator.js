"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MapAnimator({ children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
      });
      tl.from("[data-land]", { opacity: 0, duration: 1.2, ease: "power2.out" })
        .from("[data-morocco]", { opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.6")
        .from("[data-route]", { strokeDashoffset: 1, duration: 1.6, ease: "power2.inOut", stagger: 0.25 }, "-=0.4")
        .from("[data-pin]", { opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.8");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
