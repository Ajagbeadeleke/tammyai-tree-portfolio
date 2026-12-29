import { Mail } from "lucide-react";
import { InstagramIcon } from "./icons/InstagramIcon";
import { XIcon } from "./icons/XIcon";
import { EMAIL, HANDLE, INSTAGRAM, X } from "@/lib/site";

const external = { target: "_blank", rel: "noreferrer" };

export function ContactLinks({ quiet = false }: { quiet?: boolean }) {
  const cls = quiet
    ? "inline-flex min-h-11 items-center gap-2.5 text-base font-medium text-ink underline-offset-4 hover:text-deep hover:underline"
    : "btn btn-line";
  return (
    <ul className={quiet ? "flex flex-wrap gap-x-7 gap-y-1" : "flex flex-col gap-3 sm:flex-row sm:flex-wrap"}>
      <li>
        <a href={`mailto:${EMAIL}`} className={quiet ? cls : "btn btn-solid w-full sm:w-auto"} aria-label={`Email TammyAI Creative: ${EMAIL}`}>
          <Mail size={20} strokeWidth={1.75} aria-hidden="true" focusable="false" />
          {EMAIL}
        </a>
      </li>
      <li>
        <a href={INSTAGRAM} {...external} className={`${cls} ${quiet ? "" : "w-full sm:w-auto"}`} aria-label={`${HANDLE}, TammyAI Creative on Instagram`}>
          <InstagramIcon size={19} />
          {HANDLE}
        </a>
      </li>
      <li>
        <a href={X} {...external} className={`${cls} ${quiet ? "" : "w-full sm:w-auto"}`} aria-label={`${HANDLE}, TammyAI Creative on X`}>
          <XIcon size={17} />
          {HANDLE}
        </a>
      </li>
    </ul>
  );
}
