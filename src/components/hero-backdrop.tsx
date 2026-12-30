"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import heroImage from "@/app/eu.jpeg";

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const backdrop = ref.current;
    const hero = backdrop?.parentElement;

    if (!backdrop || !hero) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;

      if (reduceMotion.matches) {
        backdrop.style.removeProperty("--hero-progress");
        return;
      }

      const height = hero.offsetHeight || window.innerHeight;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      backdrop.style.setProperty("--hero-progress", progress.toFixed(4));
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reduceMotion.addEventListener("change", requestUpdate);

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      reduceMotion.removeEventListener("change", requestUpdate);
    };
  }, []);

  return (
    <div className="hero-backdrop" ref={ref} aria-hidden="true">
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="hero-photo"
      />
      <div className="hero-overlay" />
      <div className="hero-vignette" />
    </div>
  );
}
