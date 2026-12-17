"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export function PortraitJourney() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero-portrait");
    const about = document.querySelector<HTMLElement>(".about-portrait");
    if (!hero || !about || !frame.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let current = -1;
    let lastTime = 0;
    const update = () => {
      raf = 0;
      if (!frame.current) return;
      if (reduced.matches) {
        root.removeAttribute("data-portrait-journey");
        frame.current.style.display = "none";
        return;
      }
      root.dataset.portraitJourney = "ready";
      frame.current.style.display = "block";
      const a = hero.getBoundingClientRect();
      const b = about.getBoundingClientRect();
      const start = innerHeight * 1.2;
      const end = innerHeight * 0.3;
      const linear = Math.max(0, Math.min(1, (start - b.top) / (start - end)));
      const target = linear * linear * (3 - 2 * linear);
      const now = performance.now();
      const elapsed = lastTime ? Math.min(now - lastTime, 50) : 16;
      lastTime = now;
      if (current < 0) current = target;
      current += (target - current) * (1 - Math.exp(-elapsed / 140));
      if (Math.abs(target - current) < 0.001) current = target;
      const t = current;
      const lerp = (x: number, y: number) => x + (y - x) * t;
      const style = frame.current.style;
      style.left = `${lerp(a.left, b.left)}px`;
      style.top = `${lerp(a.top, b.top)}px`;
      style.width = `${lerp(a.width, b.width)}px`;
      style.height = `${lerp(a.height, b.height)}px`;
      style.transform = `rotate(${lerp(-3, 4)}deg)`;
      style.setProperty("--flip-angle", `${180 * t}deg`);
      root.style.setProperty("--about-arrival", String(t));
      if (current !== target) raf = requestAnimationFrame(update);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      root.removeAttribute("data-portrait-journey");
      root.style.removeProperty("--about-arrival");
    };
  }, []);
  return <div ref={frame} className="portrait-journey" aria-hidden="true">
    <div className="portrait-flip">
      <div className="portrait-face portrait-face-back"><Image src="/pratheek.jpg" width={730} height={781} alt="" priority /></div>
      <div className="portrait-face portrait-face-front"><Image src="/pratheek.jpg" width={730} height={781} alt="" /></div>
    </div>
  </div>;
}
