"use client";

import { useRef } from "react";

/** Leans towards the pointer, so the layers inside (see .tilt in globals.css) separate in depth. */
export function Tilt({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const lean = (x: number, y: number) => {
    ref.current?.style.setProperty("--tx", x.toFixed(3));
    ref.current?.style.setProperty("--ty", y.toFixed(3));
  };
  return (
    <div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        lean((e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => lean(0, 0)}
    >
      {children}
    </div>
  );
}
