"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { event, nav } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import wordmarkLight from "@/public/brand/wordmark-light.png";
import wordmark from "@/public/brand/wordmark.png";
import { RegisterButton } from "./RegisterButton";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.matchMedia("(min-width: 1024px)").matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    // The menu covers the page, so the page behind it should not scroll.
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    // No backdrop-filter here: it would trap the fixed mobile menu inside the header.
    <header
      data-open={open ? "" : undefined}
      className="site-header sticky top-0 z-50 h-(--header-h) border-b border-ocean-900/10"
    >
      <div className="shell flex h-full items-center justify-between gap-3 sm:gap-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2 sm:gap-2.5" onClick={close} aria-label={`${event.name} home`}>
          <Image src={emblem} alt="" sizes="72px" className="h-8 w-auto sm:h-9" loading="eager" />
          <Image src={wordmark} alt="" sizes="140px" className="mark-dark h-4 sm:h-[1.125rem] w-auto" loading="eager" />
          <Image src={wordmarkLight} alt="" sizes="140px" className="mark-light h-4 sm:h-[1.125rem] w-auto" loading="eager" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="nav-link flex min-h-11 items-center font-display text-xl font-semibold tracking-wide uppercase"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <RegisterButton className="btn btn-primary ml-auto hidden min-h-11 px-4 min-[360px]:inline-flex sm:px-6 lg:ml-0" onClick={close} />
        <button
          type="button"
          className="-mr-2 grid size-12 cursor-pointer place-items-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="fixed inset-x-0 top-(--header-h) bottom-0 overflow-y-auto overscroll-contain bg-pearl lg:hidden"
      >
        <ul className="shell pt-4 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))]">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={close}
                className="flex min-h-16 items-center border-b border-ocean-900/10 py-3 font-display text-5xl font-bold uppercase aria-[current=page]:text-lotus-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-8">
            <RegisterButton className="btn btn-primary btn-lg w-full" onClick={close} />
          </li>
        </ul>
      </nav>
    </header>
  );
}
