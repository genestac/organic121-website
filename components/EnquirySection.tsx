import { MapPin, Phone, Mail, Globe } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import { contact } from "@/lib/data";

export default function EnquirySection() {
  const items = [
    { icon: MapPin, label: "Corporate office", text: contact.address, href: undefined },
    { icon: Phone, label: "Phone / WhatsApp", text: contact.phone, href: contact.phoneHref },
    { icon: Mail, label: "Email", text: contact.email, href: `mailto:${contact.email}` },
    { icon: Globe, label: "Website", text: contact.web, href: `https://${contact.web}` },
  ];
  return (
    <section id="enquire" className="relative isolate overflow-hidden bg-mist py-24 text-ink md:py-36">
      <div aria-hidden className="absolute -left-32 top-0 -z-10 h-[480px] w-[480px] rounded-full bg-gold-400/25 blur-[130px]" />
      <div aria-hidden className="absolute -right-32 bottom-0 -z-10 h-[520px] w-[520px] rounded-full bg-forest-500/15 blur-[130px]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-gold-600"><span className="h-px w-8 bg-gold-600" /> 05 — Get in touch</p>
          <h2 className="font-display-tight mt-6 text-forest-900 text-[clamp(2.4rem,5.4vw,4.4rem)]">
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block">Tell us about</span></span>
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="text-gold-grad block">your project.</span></span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/60">Share your site and the solutions you’re interested in. Our team will come back with next steps.</p>

          <ul className="mt-10 space-y-5">
            {items.map(({ icon: Icon, label, text, href }) => (
              <li key={label} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-forest-700 text-white"><Icon size={18} /></span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">{label}</p>
                  {href ? <a href={href} className="break-words font-semibold text-forest-900 hover:text-forest-600">{text}</a> : <p className="font-semibold leading-snug text-forest-900">{text}</p>}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div data-card className="rounded-[2rem] border border-forest-900/10 bg-white p-6 shadow-card md:p-10">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
