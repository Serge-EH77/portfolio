import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// Debug: print critical env vars (remove after testing)
console.log("SMTP_HOST:", process.env.SMTP_HOST)
console.log("SMTP_USER:", process.env.SMTP_USER ? "SET" : "NOT SET")

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `[Website] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message.replace(
        /\n/g,
        "<br/>"
      )}</p>`,
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Send error:", err)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}