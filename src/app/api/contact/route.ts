import { NextRequest, NextResponse } from "next/server";
import { site } from "@/data/projects";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Please enter your name (2–100 characters)." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 8 || message.length > 3000) {
    return NextResponse.json({ error: "Please enter a message (at least 8 characters)." }, { status: 400 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || site.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!resendApiKey) {
    // Honest fallback: no API key configured, instruct client to open pre-filled mailto:
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const mailBody = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
    return NextResponse.json({
      ok: true,
      mode: "mailto",
      mailtoUrl: `mailto:${toEmail}?subject=${subject}&body=${mailBody}`,
      message: "Direct email service is not configured yet — opening your email app with this message pre-filled.",
    });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend API error:", errText);
      return NextResponse.json(
        { error: "Unable to send email right now. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: "sent",
      message: "Message sent directly to Ayush's inbox. Thank you for reaching out!",
    });
  } catch (err) {
    console.error("Contact POST failure:", err);
    return NextResponse.json(
      { error: "Network error while sending message. Please try emailing directly." },
      { status: 502 }
    );
  }
}
