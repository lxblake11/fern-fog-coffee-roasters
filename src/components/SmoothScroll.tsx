"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    const fadeEls = gsap.utils.toArray<HTMLElement>(".fade-in");

    if (reduce) {
      fadeEls.forEach((el) => {
        el.style.opacity = "1";
      });
      return;
    }

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      ScrollTrigger.update();
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const tweens = fadeEls.map((el) =>
      gsap.to(el, {
        opacity: 1,
        duration: 0.8,
        ease: "power1.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      })
    );

    return () => {
      cancelAnimationFrame(rafId);
      tweens.forEach((t) => t.scrollTrigger?.kill());
      tweens.forEach((t) => t.kill());
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
