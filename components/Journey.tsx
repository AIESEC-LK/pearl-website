"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Journey as Engine } from "@/lib/journey3d";
import { Greeting } from "./Greeting";

/**
 * The opening of the home page: a 3D scene that stays put while the words scroll over it.
 * `children` is the last screen, where the logo comes together. The scene itself is in lib/journey3d.ts.
 */
export function Journey({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  // Next.js keeps this page in the document, hidden, after you leave it. Marking the scene as past
  // stops the header on the next page from staying clear with white text.
  useLayoutEffect(() => {
    const el = section.current;
    if (!el) return;
    el.toggleAttribute("data-past", el.getBoundingClientRect().bottom <= 73);
    return () => el.setAttribute("data-past", "");
  }, []);

  useEffect(() => {
    const el = section.current;
    const surface = canvas.current;
    if (!el || !surface) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let engine: Engine | undefined;
    let cancelled = false;
    let visible = true;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      engine?.setProgress(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1);
      // Words fade out before they reach the menu; later on a phone held sideways, where they start closer to it
      const edge = Math.min(60, window.innerHeight * 0.06);
      for (const words of el.querySelectorAll<HTMLElement>("[data-words]"))
        words.style.opacity = String(Math.min(1, Math.max(0, (words.getBoundingClientRect().top - edge) / 50)));
      // Tells the header when it has left the scene and needs a solid ground.
      el.toggleAttribute("data-past", rect.bottom <= 73);
    };
    // Line the 3D emblem up with the wordmark exactly as in the printed logo.
    // The three ratios are measured from logo-full.png, as shares of the wordmark's width.
    const placeLogo = () => {
      const mark = el.querySelector("[data-wordmark]")?.getBoundingClientRect();
      if (!mark?.width) return;
      const top = mark.top - el.getBoundingClientRect().bottom + surface.clientHeight;
      engine?.setLogo(mark.left + mark.width * 0.4847, top - mark.width * 0.248, mark.width * 0.0902);
    };
    const onResize = () => {
      placeLogo();
      onScroll();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      engine?.setActive(visible);
    });
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    import("@/lib/journey3d")
      .then((m) => m.createJourney(surface, { still }))
      .then((created) => {
        if (cancelled) return created.dispose();
        engine = created;
        engine.setActive(visible);
        onResize();
        setReady(true);
      })
      // Without WebGL the painted night sky behind the canvas stays, and every word is still there.
      .catch((error) => console.warn("The 3D scene could not start.", error));

    return () => {
      cancelled = true;
      engine?.dispose();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="hero-title" className="scene on-dark relative text-white">
      <div className="scene-stage" aria-hidden="true">
        <canvas ref={canvas} className={`block size-full transition-opacity duration-1000 ${ready ? "" : "opacity-0"}`} />
      </div>

      <div className="scene-words relative isolate -mt-(--stage-h)">
        <div className="scene-step h-svh justify-end pb-24 motion-reduce:hidden wide:justify-center wide:pb-0">
          <div data-words>
            <Greeting />
            <p className="lead mt-5 max-w-md">However you say hello, you are welcome here.</p>
          </div>
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 font-display text-lg tracking-[0.22em] whitespace-nowrap uppercase">Scroll to travel</p>
        </div>

        <div className="scene-step h-[120svh] justify-end pb-[25svh] motion-reduce:hidden wide:items-end wide:justify-center wide:pb-0">
          <div data-words className="wide:w-[42%]">
            <p className="h-section">From every corner of the world</p>
            <p className="lead mt-5 max-w-md">AIESEC leaders set out from their own shores, each with a story to share.</p>
          </div>
        </div>

        <div className="scene-step h-[140svh] justify-end pb-[30svh] motion-reduce:hidden wide:items-end wide:justify-center wide:pb-0">
          <div data-words className="wide:w-[42%]">
            <p className="h-section">
              To one <span className="text-saffron-300">island</span>
            </p>
            <p className="lead mt-5 max-w-md">Sri Lanka is home to many languages, faiths and flavours, and it has been welcoming travellers for centuries.</p>
          </div>
        </div>

        <div className="scene-step h-[140svh] justify-end pb-[30svh] motion-reduce:hidden wide:items-end wide:justify-center wide:pb-0">
          <div data-words className="wide:w-[42%]">
            <p className="h-section">
              The pearl of the <span className="text-saffron-300">Indian Ocean</span>
            </p>
            <p className="lead mt-5 max-w-md">A pearl takes shape slowly, layer upon layer. Good partnerships grow the same way.</p>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
