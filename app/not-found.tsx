import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-28 text-center">
      <h1 className="text-5xl font-extrabold">Page not found</h1>
      <p className="mt-4 text-lg text-ink-soft">This page does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Go to the home page
      </Link>
    </div>
  );
}
