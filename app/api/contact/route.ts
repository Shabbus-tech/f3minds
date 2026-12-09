import { NextResponse } from "next/server";

/**
 * Sends enquiries by email through Resend (https://resend.com).
 * Set RESEND_API_KEY (and optionally CONTACT_TO / CONTACT_FROM) in Vercel.
 * Without a key it answers 501 and the form falls back to the visitor's email app.
 */
export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email not configured" }, { status: 501 });

  const d = (await req.json().catch(() => ({}))) as Record<string, string>;
  const name = (d.name ?? "").trim().slice(0, 120);
  const email = (d.email ?? "").trim().slice(0, 200);
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Name and a valid email are required." }, { status: 400 });

  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${d.company ?? ""}`,
    `Interested in: ${d.interest ?? ""}`,
    `Engagement: ${d.model ?? ""}`,
    `Source: ${d.source ?? ""}`,
    "",
    (d.message ?? "").slice(0, 5000),
  ];

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "F3 Minds Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO ?? "contact@f3minds.com"],
      reply_to: email,
      subject: `New enquiry: ${name}${d.company ? ` (${d.company})` : ""}`,
      text: lines.join("\n"),
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "Could not send" }, { status: 502 });
  return NextResponse.json({ ok: true });
}
