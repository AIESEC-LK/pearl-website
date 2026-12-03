"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import dagoba from "@/public/art/dagoba.webp";
import tusker from "@/public/art/tusker.webp";
import emblem from "@/public/brand/emblem.png";

const KEY = "pearl-entered";

/** Storage can be blocked; the gate then simply shows again. */
function hasEntered() {
  try {
    return sessionStorage.getItem(KEY) === "1" || location.hash !== "";
  } catch {
    return false;
  }
}

/** The welcome screen in front of the home page, shown once per visit. */
export function EnterGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"open" | "leaving" | "gone">(() =>
    typeof window !== "undefined" && hasEntered() ? "gone" : "open",
  );
  const button = useRef<HTMLButtonElement>(null);

  // While the gate is up, the page behind it cannot be tabbed into or read out.
  useEffect(() => {
    if (state !== "open") return;
    const behind = document.querySelectorAll<HTMLElement>("[data-behind-gate]");
    behind.forEach((el) => (el.inert = true));
    button.current?.focus({ preventScroll: true });
    return () => behind.forEach((el) => (el.inert = false));
  }, [state]);

  const enter = () => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    window.scrollTo({ top: 0, behavior: "instant" });
    setState("leaving");
  };

  return (
    <>
      <div
        id="gate"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        hidden={state === "gone"}
        data-leaving={state === "leaving" ? "" : undefined}
        suppressHydrationWarning
        className="gate on-dark fixed inset-0 z-[70] overflow-hidden bg-ocean-950 text-white"
      >
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_40rem_32rem_at_50%_100%,rgb(201_42_75/0.75),rgb(201_42_75/0.25)_55%,transparent_75%)]" />
        <div className="absolute inset-0 grid place-items-center text-white/10">{children}</div>
        <Image src={tusker} alt="" sizes="22rem" className="absolute bottom-0 left-[3%] hidden w-[19vw] max-w-72 opacity-[0.13] brightness-0 invert md:block" />
        <Image src={dagoba} alt="" sizes="22rem" className="absolute right-[3%] bottom-0 hidden w-[17vw] max-w-64 opacity-[0.13] brightness-0 invert md:block" />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <Image src={emblem} alt="" sizes="180px" loading="eager" className="h-auto w-36 drop-shadow-[0_0_2rem_rgb(246_196_92/0.35)] sm:w-44" />
          <p className="mt-6 font-display text-lg tracking-[0.28em] text-saffron-300 uppercase sm:text-xl">AIESEC in Sri Lanka presents</p>
          <p id="gate-title" className="mt-3 font-display text-[clamp(4.25rem,15vw,10rem)] leading-[0.88] font-bold uppercase">
            Pearl <span className="text-saffron-300">2027</span>
          </p>
          <p className="mt-5 flex items-center gap-4 text-xl text-saffron-300">
            <span aria-hidden="true" className="h-px w-12 bg-current opacity-60 sm:w-20" />
            <span lang="si">මුතු</span>
            <span lang="ta">முத்து</span>
            <span aria-hidden="true" className="h-px w-12 bg-current opacity-60 sm:w-20" />
          </p>
          <button
            ref={button}
            type="button"
            onClick={enter}
            className="ring-btn mt-11 min-h-14 cursor-pointer px-12 font-display text-2xl font-semibold tracking-[0.18em] uppercase"
          >
            Enter
          </button>
          <p className="mt-8 text-white/70">&ldquo;Pearl&rdquo; in Sinhala and Tamil</p>
        </div>
      </div>
      {/* Runs before the first paint, so a returning visitor never sees the gate flash. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem("${KEY}")==="1"||location.hash)document.getElementById("gate").hidden=true}catch(e){}`,
        }}
      />
      <noscript>
        <style>{`#gate{display:none}`}</style>
      </noscript>
    </>
  );
}
