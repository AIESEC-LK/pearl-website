import Link from "next/link";
import { event } from "@/lib/content";

/** Opens the sign-up form once it exists; until then it leads to the registration status. */
export function RegisterButton({ className, onClick }: { className: string; onClick?: () => void }) {
  if (event.registrationUrl) {
    return (
      <a href={event.registrationUrl} className={className} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        Register
      </a>
    );
  }
  return (
    <Link href="/#register" className={className} onClick={onClick}>
      Register
    </Link>
  );
}
