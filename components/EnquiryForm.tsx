"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import { allSolutions, contact, engagementTypes } from "@/lib/data";

type Status = "idle" | "success";
type Errors = Partial<Record<"name" | "email" | "phone" | "message" | "solutions", string>>;

type EnquiryPayload = {
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  solutions: string[];
  engagement: string[];
  message: string;
};

const groups = ["Water", "Waste & Energy", "Climate"] as const;

function buildWhatsAppUrl(data: EnquiryPayload) {
  const lines = [
    "Hello Organic121 Team, I would like to submit a project enquiry:",
    "",
    `*Name:* ${data.name}`,
    data.company ? `*Organisation:* ${data.company}` : null,
    `*Email:* ${data.email}`,
    `*Phone:* ${data.phone}`,
    data.location ? `*Project Location:* ${data.location}` : null,
    `*Solutions:* ${data.solutions.join(", ")}`,
    data.engagement.length ? `*Engagement:* ${data.engagement.join(", ")}` : null,
    "",
    "*Requirement:*",
    data.message,
  ].filter((line): line is string => line !== null);

  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [solutions, setSolutions] = useState<string[]>([]);
  const [engagement, setEngagement] = useState<string[]>([]);

  useEffect(() => {
    const on = (e: Event) => {
      const t = (e as CustomEvent<string>).detail;
      setSolutions((prev) => (prev.includes(t) ? prev : [...prev, t]));
    };
    window.addEventListener("enquire:select", on);
    return () => window.removeEventListener("enquire:select", on);
  }, []);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? "").trim();

    const next: Errors = {};
    if (v("name").length < 2) next.name = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) next.email = "Enter a valid email address.";
    if (v("phone").replace(/[^\d]/g, "").length < 7) next.phone = "Enter a phone number with at least 7 digits.";
    if (solutions.length === 0) next.solutions = "Select at least one solution.";
    if (v("message").length < 10) next.message = "Describe your requirement in a few words.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const website = v("website"); // honeypot
    if (website) {
      setStatus("success");
      return;
    }

    const payload: EnquiryPayload = {
      name: v("name"),
      company: v("company"),
      email: v("email"),
      phone: v("phone"),
      location: v("location"),
      solutions,
      engagement,
      message: v("message"),
    };

    const url = buildWhatsAppUrl(payload);
    setWhatsappUrl(url);

    // Open synchronously inside the submit gesture so popup blockers allow WhatsApp.
    window.open(url, "_blank", "noopener,noreferrer");

    fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({ ...payload, website }),
    }).catch(() => {});

    setStatus("success");
  }

  if (status === "success") {
    return (
      <div className="grid min-h-[420px] place-items-center text-center" role="status">
        <div>
          <CheckCircle2 className="mx-auto text-forest-600" size={56} />
          <h3 className="mt-4 text-2xl font-extrabold text-forest-900">Ready to send on WhatsApp</h3>
          <p className="mx-auto mt-2 max-w-sm text-ink/60">
            Your enquiry details have been prepared for WhatsApp ({contact.phone}). Press Send in WhatsApp to finish.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green inline-flex items-center gap-2 !px-6 !py-2.5"
              >
                Open WhatsApp <ArrowUpRight size={16} />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setWhatsappUrl("");
                setSolutions([]);
                setEngagement([]);
              }}
              className="rounded-full border border-forest-700 px-6 py-2.5 font-semibold text-forest-700 transition hover:bg-forest-700 hover:text-white"
            >
              Send another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  const err = (k: keyof Errors) => errors[k] && <p className="mt-1.5 text-xs font-semibold text-red-600" role="alert">{errors[k]}</p>;
  const label = "mb-2 block text-sm font-semibold text-forest-900";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Full name *</label>
          <input id="name" name="name" autoComplete="name" className="field-d" placeholder="Your name" aria-invalid={!!errors.name} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="company" className={label}>Organisation</label>
          <input id="company" name="company" autoComplete="organization" className="field-d" placeholder="Company / municipality" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email *</label>
          <input id="email" name="email" type="email" autoComplete="email" className="field-d" placeholder="you@company.com" aria-invalid={!!errors.email} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className="field-d" placeholder="+91 …" aria-invalid={!!errors.phone} />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="location" className={label}>Project location</label>
          <input id="location" name="location" className="field-d" placeholder="City, state / country" />
        </div>
      </div>

      <fieldset>
        <legend className={label}>Solutions you’re interested in *</legend>
        <div className="space-y-3">
          {groups.map((g) => (
            <div key={g} className="flex flex-wrap items-center gap-2">
              <span className="w-full text-xs font-semibold text-ink/45 sm:w-28">{g}</span>
              {allSolutions.filter((s) => s.group === g).map((s) => {
                const on = solutions.includes(s.title);
                return (
                  <button
                    type="button" key={s.id} aria-pressed={on}
                    onClick={() => toggle(solutions, setSolutions, s.title)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${on ? "border-forest-700 bg-forest-700 text-white" : "border-forest-900/15 bg-white text-forest-800 hover:border-forest-700"}`}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        {err("solutions")}
      </fieldset>

      <fieldset>
        <legend className={label}>How would you like to work with us?</legend>
        <div className="flex flex-wrap gap-2">
          {engagementTypes.map((t) => {
            const on = engagement.includes(t);
            return (
              <button type="button" key={t} aria-pressed={on} onClick={() => toggle(engagement, setEngagement, t)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${on ? "border-gold-500 bg-gold-400 text-forest-950" : "border-gold-500/40 bg-white text-forest-800 hover:border-gold-500"}`}>
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className={label}>Tell us about your requirement *</label>
        <textarea id="message" name="message" rows={4} className="field-d resize-y" placeholder="Site, capacity, current issue, timeline…" aria-invalid={!!errors.message} />
        {err("message")}
      </div>

      {/* honeypot: hidden from people, bots fill it */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <button type="submit" className="group w-full shrink-0 whitespace-nowrap btn-green !px-8 !py-4 !text-base sm:w-auto">
          Send enquiry via WhatsApp <Send size={18} className="transition group-hover:translate-x-1" />
        </button>
        <p className="text-xs text-ink/55">
          Opens WhatsApp ({contact.phone}) with your enquiry details pre-filled.
        </p>
      </div>
    </form>
  );
}
