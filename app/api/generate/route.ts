import { NextResponse } from "next/server";

/**
 * Live Higgsfield generation for the AI Studio page.
 * Off by default, because every request spends your Higgsfield credits.
 * Turn on with env vars: HF_KEY="key-id:key-secret" and LIVE_STUDIO=true
 */
const MODEL = process.env.HF_MODEL ?? "bytedance/seedream/v4/text-to-image";
const API = "https://api.higgsfield.ai";
const LIMIT = Number(process.env.LIVE_STUDIO_LIMIT ?? 3); // generations per visitor per hour
const hits = new Map<string, number[]>();

export async function GET() {
  return NextResponse.json({ live: process.env.LIVE_STUDIO === "true" && !!process.env.HF_KEY });
}

export async function POST(req: Request) {
  const key = process.env.HF_KEY;
  if (process.env.LIVE_STUDIO !== "true" || !key) {
    return NextResponse.json({ error: "Live studio is not enabled." }, { status: 503 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ error: "You've reached the hourly limit. Book a call for more!" }, { status: 429 });
  }

  const { prompt } = (await req.json().catch(() => ({}))) as { prompt?: string };
  if (!prompt || prompt.length < 4 || prompt.length > 400) {
    return NextResponse.json({ error: "Write a prompt between 4 and 400 characters." }, { status: 400 });
  }
  hits.set(ip, [...recent, now]);

  const headers = { Authorization: `Key ${key}`, "Content-Type": "application/json" };
  const submit = await fetch(`${API}/${MODEL}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ prompt, resolution: "2K", aspect_ratio: "4:5" }),
  });
  if (!submit.ok) return NextResponse.json({ error: "Higgsfield rejected the request." }, { status: 502 });
  const { status_url } = (await submit.json()) as { status_url: string };

  for (let i = 0; i < 40; i++) {
    await new Promise((r) => setTimeout(r, 2000));
    const res = await fetch(status_url, { headers });
    const data = (await res.json()) as { status: string; images?: { url: string }[] };
    if (data.status === "completed" && data.images?.[0]) return NextResponse.json({ url: data.images[0].url });
    if (["failed", "nsfw", "canceled"].includes(data.status)) {
      return NextResponse.json({ error: `Generation ${data.status}.` }, { status: 422 });
    }
  }
  return NextResponse.json({ error: "Timed out. Try again." }, { status: 504 });
}

export const maxDuration = 90;
