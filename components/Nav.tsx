import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "/#work", label: "Work", small: true },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="wrap flex h-17 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`${l.small ? "hidden min-[400px]:inline-flex" : "hidden md:inline-flex"} min-h-11 items-center px-3 text-base font-medium text-ink underline-offset-4 hover:text-deep hover:underline`}
            >
              {l.label}
            </a>
          ))}
          <a href="/#contact" className="btn btn-solid !min-h-11 !gap-1.5 !px-4.5 !py-2">
            Contact
            <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" focusable="false" />
          </a>
        </nav>
      </div>
    </header>
  );
}
