"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

const nowInSeconds = () => Math.floor(Date.now() / 1000);
const noTime = () => null;

export function Countdown({ target }: { target: string }) {
  // The clock is only read in the browser, so the prerendered page shows dashes.
  const now = useSyncExternalStore<number | null>(subscribe, nowInSeconds, noTime);
  const left = now === null ? null : Math.max(0, Math.floor(Date.parse(target) / 1000) - now);

  if (left === 0) {
    return <p className="font-display text-3xl font-extrabold">PEARL 2027 has begun.</p>;
  }

  const units = [
    ["Days", 86400, Infinity],
    ["Hours", 3600, 24],
    ["Minutes", 60, 60],
    ["Seconds", 1, 60],
  ] as const;

  return (
    <div role="timer" aria-label="Time until the conference starts">
      <dl className="grid grid-cols-4 gap-2 sm:gap-4">
        {units.map(([label, size, wrap]) => (
          <div key={label} className="flex flex-col-reverse rounded-2xl bg-white/10 px-1 py-4 text-center">
            <dt className="text-sm">{label}</dt>
            <dd className="font-display text-3xl font-extrabold tabular-nums sm:text-5xl">
              {left === null ? "--" : String(Math.floor(left / size) % wrap).padStart(2, "0")}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
