"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { event, nav } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import wordmark from "@/public/brand/wordmark.png";
import { RegisterButton } from "./RegisterButton";

function LinkItems({ pathname, onClick }: { pathname: string | null; onClick: () => void }) {
  return nav.map((item) => {
    const active = pathname === item.href;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={onClick}
          className={`flex min-h-11 items-center border-b-2 font-bold transition-colors ${
            active
              ? "border-lotus-600 text-ocean-900"
              : "border-transparent text-ink-soft hover:text-ocean-900"
          }`}
        >
          {item.label}
        </Link>
      </li>
    );
  });
}

function CurrentLinkItems({ onClick }: { onClick: () => void }) {
  return <LinkItems pathname={usePathname()} onClick={onClick} />;
}

/** On pages with a variable address, the current page is only known at request time. */
function NavLinks({ onClick }: { onClick: () => void }) {
  return (
    <Suspense fallback={<LinkItems pathname={null} onClick={onClick} />}>
      <CurrentLinkItems onClick={onClick} />
    </Suspense>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ocean-900/10 bg-pearl/95 backdrop-blur">
      <div className="shell flex h-18 items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image src={emblem} alt="" sizes="72px" className="h-9 w-auto sm:h-10" loading="eager" />
          <Image src={wordmark} alt={`${event.name} home`} sizes="128px" className="h-4 w-auto sm:h-5" loading="eager" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            <NavLinks onClick={close} />
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <RegisterButton className="btn btn-primary hidden sm:inline-flex" />
          <button
            type="button"
            className="grid size-12 cursor-pointer place-items-center rounded-full text-ocean-900 hover:bg-shell lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="border-t border-ocean-900/10 bg-pearl lg:hidden">
        <ul className="shell flex flex-col py-3">
          <NavLinks onClick={close} />
        </ul>
        <div className="shell pb-5 sm:hidden">
          <RegisterButton className="btn btn-primary w-full" onClick={() => setOpen(false)} />
        </div>
      </nav>
    </header>
  );
}
