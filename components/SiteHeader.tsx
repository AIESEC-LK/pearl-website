"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { event, nav } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import wordmark from "@/public/brand/wordmark.png";
import { RegisterButton } from "./RegisterButton";

type ItemsProps = { pathname: string | null; onClick: () => void; variant: "bar" | "menu" };

function LinkItems({ pathname, onClick, variant }: ItemsProps) {
  return nav.map((item, i) => {
    const active = pathname === item.href;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={onClick}
          className={
            variant === "bar"
              ? `nav-link flex min-h-11 items-center font-semibold transition-colors ${
                  active ? "text-ocean-900" : "text-ink-soft hover:text-ocean-900"
                }`
              : `flex min-h-16 items-baseline gap-4 border-b border-ocean-900/10 py-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl ${
                  active ? "text-lotus-600" : "text-ocean-900"
                }`
          }
        >
          {variant === "menu" && (
            <span aria-hidden="true" className="numeral w-8 text-base text-coral-500">
              {String(i + 1).padStart(2, "0")}
            </span>
          )}
          {item.label}
        </Link>
      </li>
    );
  });
}

function CurrentLinkItems(props: Omit<ItemsProps, "pathname">) {
  return <LinkItems pathname={usePathname()} {...props} />;
}

/** On pages with a variable address, the current page is only known at request time. */
function NavLinks(props: Omit<ItemsProps, "pathname">) {
  return (
    <Suspense fallback={<LinkItems pathname={null} {...props} />}>
      <CurrentLinkItems {...props} />
    </Suspense>
  );
}

export function SiteHeader() {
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
    // Solid on purpose: a backdrop-filter here would trap the fixed mobile menu inside the header.
    <header className="sticky top-0 z-50 h-(--header-h) border-b border-ocean-900/10 bg-pearl">
      <div className="shell flex h-full items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5" onClick={close}>
          <Image src={emblem} alt="" sizes="72px" className="h-9 w-auto" loading="eager" />
          <Image src={wordmark} alt={`${event.name} home`} sizes="140px" className="h-[1.125rem] w-auto" loading="eager" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            <NavLinks onClick={close} variant="bar" />
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <RegisterButton className="btn btn-primary hidden min-h-11 sm:inline-flex" />
          <button
            type="button"
            className="-mr-2 grid size-12 cursor-pointer place-items-center rounded-full text-ocean-900 transition-colors hover:bg-shell lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="fixed inset-x-0 top-(--header-h) bottom-0 overflow-y-auto bg-pearl lg:hidden"
      >
        <div className="shell flex min-h-full flex-col justify-between gap-10 pt-6 pb-8">
          <ul>
            <NavLinks onClick={close} variant="menu" />
          </ul>
          <div>
            <RegisterButton className="btn btn-primary btn-lg w-full" onClick={close} />
            <p className="mt-4 text-sm text-ink-soft">
              {event.fullName}. Hosted by {event.host}.
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
