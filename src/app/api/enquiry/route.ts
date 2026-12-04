import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquiry";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
// Per serverless instance only; pair with Vercel Firewall rate limiting in production.
const recent = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { message: "Too many enquiries. Please try again in a few minutes." },
      { status: 429 },
    );
  }
  if (Number(request.headers.get("content-length")) > 16000) {
    return NextResponse.json(
      { message: "Your enquiry is too long." },
      { status: 413 },
    );
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Please send a valid enquiry." },
      { status: 400 },
    );
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0].message },
      { status: 400 },
    );
  }
  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return NextResponse.json(
      {
        message:
          "Online enquiries are not connected to the host yet. Your request has not been sent. Please return once the host has enabled enquiries.",
      },
      { status: 503 },
    );
  }
  const enquiry = parsed.data;
  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: ENQUIRY_FROM_EMAIL,
      to: ENQUIRY_TO_EMAIL,
      replyTo: enquiry.email,
      subject: `Skymirror stay enquiry: ${enquiry.checkIn} to ${enquiry.checkOut}`,
      text: [
        "New Skymirror Home enquiry",
        "",
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Check-in: ${enquiry.checkIn}`,
        `Check-out: ${enquiry.checkOut}`,
        `Guests: ${enquiry.guests}`,
        "",
        "Guest message:",
        enquiry.message || "No additional message.",
        "",
        "This is an enquiry, not a confirmed booking. Reply with availability, rates, and stay terms.",
      ].join("\n"),
    });
    if (error)
      return NextResponse.json(
        {
          message:
            "The email service could not deliver your enquiry. Please try again later.",
        },
        { status: 502 },
      );
    return NextResponse.json({
      message:
        "Your host has received your preferred dates and will reply to your email with availability and rates.",
    });
  } catch {
    return NextResponse.json(
      { message: "We couldn't deliver your enquiry. Please try again later." },
      { status: 502 },
    );
  }
}
