import { NextResponse } from "next/server";

// Enquiries are logged to the server console by default.
// To receive them by email, set RESEND_API_KEY and ENQUIRY_TO_EMAIL (see README.md).
export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill this hidden field
  if (body.website) return NextResponse.json({ ok: true });

  const name = String(body.name || "").trim().slice(0, 100);
  const phone = String(body.phone || "").trim().slice(0, 30);
  const email = String(body.email || "").trim().slice(0, 120);
  const subject = String(body.subject || "").trim().slice(0, 200);
  const message = String(body.message || "").trim().slice(0, 2000);

  if (!name || !phone) {
    return NextResponse.json({ error: "Name and phone are required." }, { status: 400 });
  }

  const text = `New website enquiry\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nAbout: ${subject}\n\n${message}`;
  console.log(text);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (key && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL || "Website <onboarding@resend.dev>",
          to: [to],
          subject: `Website enquiry: ${subject || name}`,
          text,
        }),
      });
      if (!res.ok) throw new Error("Email provider error");
    } catch (e) {
      console.error(e);
      return NextResponse.json({ error: "Could not send. Please call us instead." }, { status: 502 });
    }
  }

  return NextResponse.json({ ok: true });
}
