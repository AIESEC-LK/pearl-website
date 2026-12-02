import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <div className="shell grid min-h-[calc(100svh-var(--header-h))] content-center py-24">
      <p aria-hidden="true" className="numeral text-[clamp(6rem,4rem+10vw,14rem)] text-coral-500">
        404
      </p>
      <h1 className="h-section mt-2">Page not found</h1>
      <p className="lead mt-5 max-w-md text-ink-soft">This page does not exist or has moved.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary btn-lg">
          Go to the home page
        </Link>
        <Link href="/faq" className="btn btn-outline btn-lg">
          Read the FAQ
          <Arrow />
        </Link>
      </div>
    </div>
  );
}
