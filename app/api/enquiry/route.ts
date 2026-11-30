import { NextResponse } from "next/server";

type Payload = {
  name?: string; company?: string; email?: string; phone?: string; location?: string;
  solutions?: string[]; engagement?: string[]; message?: string; website?: string;
};

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, store nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 7 || message.length < 10 || !body.solutions?.length) {
    return NextResponse.json({ error: "Please complete the required fields." }, { status: 422 });
  }

  const enquiry = {
    receivedAt: new Date().toISOString(),
    name, email, phone, message,
    company: body.company?.trim() ?? "",
    location: body.location?.trim() ?? "",
    solutions: body.solutions,
    engagement: body.engagement ?? [],
  };

  // ───────────────────────────────────────────────────────────────
  // TODO: decide where enquiries go (email, Google Sheet, CRM, DB…).
  // Until then: forward to ENQUIRY_WEBHOOK_URL if set, otherwise log.
  // ───────────────────────────────────────────────────────────────
  const hook = process.env.ENQUIRY_WEBHOOK_URL;
  if (hook) {
    try {
      const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(enquiry) });
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      return NextResponse.json({ error: "We couldn’t deliver your enquiry." }, { status: 502 });
    }
  } else {
    console.log("[enquiry]", enquiry);
  }

  return NextResponse.json({ ok: true });
}
