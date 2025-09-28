import { NextResponse } from "next/server"

type SubscribePayload = {
  action: "subscribe"
  email: string
}

type MessagePayload = {
  action: "message"
  name: string
  email: string
  subject?: string
  message: string
}

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: Request) {
  try {
    const data = (await req.json()) as SubscribePayload | MessagePayload

    if (!data || typeof data !== "object" || !("action" in data)) {
      return NextResponse.json({ ok: false, error: "Invalid payload." }, { status: 400 })
    }

    if (data.action === "subscribe") {
      const { email } = data
      if (!email || !isEmailValid(email)) {
        return NextResponse.json({ ok: false, error: "A valid email is required." }, { status: 400 })
      }
      // In a real app: save to DB or ESP provider here.
      return NextResponse.json({
        ok: true,
        type: "subscribe",
        message: "Subscription successful.",
      })
    }

    if (data.action === "message") {
      const { name, email, subject, message } = data
      if (!name || name.trim().length < 2) {
        return NextResponse.json({ ok: false, error: "Name is required." }, { status: 400 })
      }
      if (!email || !isEmailValid(email)) {
        return NextResponse.json({ ok: false, error: "A valid email is required." }, { status: 400 })
      }
      if (!message || message.trim().length < 10) {
        return NextResponse.json({ ok: false, error: "Message should be at least 10 characters." }, { status: 400 })
      }
      // In a real app: store message or send email notification here.
      return NextResponse.json({
        ok: true,
        type: "message",
        message: "Message sent successfully.",
        subject: subject || null,
      })
    }

    return NextResponse.json({ ok: false, error: "Unknown action." }, { status: 400 })
  } catch (err) {
    return NextResponse.json({ ok: false, error: "Something went wrong." }, { status: 500 })
  }
}
