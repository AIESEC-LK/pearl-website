import Link from "next/link";

export function RegisterButton({ className, onClick }: { className: string; onClick?: () => void }) {
  return (
    <Link href="/register" className={className} onClick={onClick}>
      Register
    </Link>
  );
}
