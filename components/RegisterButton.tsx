import Link from "next/link";
import { event } from "@/lib/content";

/** Goes to the sign-up form once `event.registerUrl` is set; until then, to the "opens soon" notice. */
export function RegisterButton({ className, onClick }: { className: string; onClick?: () => void }) {
  return event.registerUrl ? (
    <a href={event.registerUrl} className={className} onClick={onClick}>
      Register
    </a>
  ) : (
    <Link href="/#register" className={className} onClick={onClick}>
      Register
    </Link>
  );
}
