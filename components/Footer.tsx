import { ContactLinks } from "./ContactLinks";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="wrap flex flex-col gap-6 py-10">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Logo />
        <ContactLinks quiet />
      </div>
      <p className="text-[0.9375rem] text-grey">
        © {new Date().getFullYear()} TammyAI Creative. Made in Abeokuta, Nigeria, for beauty brands anywhere.
      </p>
    </footer>
  );
}
