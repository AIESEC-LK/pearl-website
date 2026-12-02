"use client";

import { useEffect, useRef } from "react";

/**
 * A statement whose words light up as it scrolls through the screen, and dim again on the way back.
 * Mark each word to light up in coral with asterisks, e.g. "*Indian* *Ocean*,". Without script or with reduced motion,
 * every word shows at full strength. Dimmed words keep at least 4.5:1 contrast on the dark ground.
 */
export function WordHighlight({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the statement's top reaches 85% of the screen, ends when its bottom passes 55%.
      const start = vh * 0.85;
      const distance = rect.height + vh * 0.3;
      const p = Math.min(1, Math.max(0, (start - rect.top) / distance));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const words = text.split(/\s+/);

  return (
    <p
      ref={ref}
      className={`statement ${className}`}
      style={{ "--n": words.length, "--p": 1 } as React.CSSProperties}
    >
      {words.map((word, i) => {
        const accent = word.includes("*");
        return (
          <span key={i}>
            <span
              className={accent ? "w w-accent" : "w"}
              style={
                {
                  "--lit": `clamp(0.55, calc(0.55 + 0.45 * (var(--p) * (var(--n) + 4) - ${i})), 1)`,
                } as React.CSSProperties
              }
            >
              {word.replaceAll("*", "")}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
