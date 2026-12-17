"use client";

import { useEffect, useRef } from "react";

const message = "From question to clarity. I build thoughtful software that connects dependable data, useful interfaces, and AI into tools people can act on.";
const words = message.split(" ");

export function ScrollStatement() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const spans = [...element.querySelectorAll<HTMLElement>(".statement-word")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      if (reduced.matches) {
        spans.forEach(span => { span.style.opacity = "1"; });
        return;
      }
      const rect = element.getBoundingClientRect();
      const distance = Math.max(1, rect.height - innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / distance));
      const reveal = Math.max(0, Math.min(1, (progress - 0.12) / 0.72));
      spans.forEach((span, index) => {
        const local = Math.max(0, Math.min(1, reveal * (words.length + 2) - index));
        const eased = local * local * (3 - 2 * local);
        span.style.opacity = String(0.15 + eased * 0.85);
      });
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return <section className="statement-scroll" ref={section} aria-label="How I approach building software">
    <div className="statement-sticky"><p>{words.map((word, index) => <span key={index}><span className="statement-word">{word}</span>{index < words.length - 1 ? " " : ""}</span>)}</p></div>
  </section>;
}
