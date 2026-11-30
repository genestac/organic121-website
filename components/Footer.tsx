import Image from "next/image";
import { contact } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-forest-900/10 bg-white text-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-center text-sm md:flex-row md:px-8 md:text-left">
        <div className="flex items-center gap-4">
          <span className="relative block h-11 w-[68px]"><Image src="/images/logo-sm.png" alt="Organic121" fill sizes="68px" className="object-contain" /></span>
          <p className="text-ink/60">{contact.company} <span className="hidden sm:inline">|</span> {contact.web}</p>
        </div>
        <p className="text-ink/40">© {new Date().getFullYear()} {contact.company} Technology imagery is illustrative.</p>
      </div>
    </footer>
  );
}
