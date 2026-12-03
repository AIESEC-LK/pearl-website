"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gate from "@/public/art/gate.webp";
import land from "@/public/art/land.webp";

/**
 * The opening scene: scrolling walks through a makara thorana (dragon arch) towards Sigiriya while
 * the sun rises. Scroll progress is written to --p; the movement itself lives in globals.css.
 */
export function IntroScene() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      el.style.setProperty("--p", p.toFixed(4));
      // Tells the header when it has left the scene and needs a solid ground.
      el.toggleAttribute("data-past", rect.bottom <= 73);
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

  return (
    <section ref={ref} aria-label="Welcome" className="scene on-dark text-white">
      <div className="scene-stage">
        <div className="scene-sun sun" />
        <div className="absolute inset-0">
          <Image src={land} alt="Sigiriya rock rising above a lake at sunset" fill preload sizes="(max-width: 767px) 75vh, (max-aspect-ratio: 16/9) 178vh, 100vw" className="scene-land object-cover object-bottom" />
        </div>

        <div className="scene-host absolute inset-x-0 top-[30%] px-6 text-center">
          <p className="scene-title font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] font-bold uppercase">
            AIESEC <span className="text-saffron-300">in</span> Sri Lanka
          </p>
          <p className="scene-title mt-4 font-display text-2xl tracking-[0.3em] uppercase">welcomes the world</p>
        </div>

        <Image src={gate} alt="" loading="eager" sizes="(min-width: 768px) 100vw, 66vh" className="scene-gate h-auto" />

        <div className="scene-hello absolute inset-x-0 top-[49%] px-6 text-center">
          <p className="scene-title font-display text-[clamp(3.5rem,min(8.4vw,16svh),9rem)] leading-[0.85] font-bold uppercase">Ayubowan</p>
          <p className="scene-title mt-4 flex justify-center gap-5 text-2xl font-bold text-saffron-300 sm:text-3xl">
            <span lang="si">ආයුබෝවන්</span>
            <span lang="ta">வணக்கம்</span>
          </p>
        </div>
        <p className="scene-hello absolute inset-x-0 bottom-7 text-center font-display text-lg tracking-[0.22em] uppercase motion-reduce:hidden">
          Scroll to enter
        </p>
      </div>
    </section>
  );
}
