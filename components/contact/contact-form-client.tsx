"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import SuccessFeedback from "@/components/common/success-feedback"

export default function ContactFormClient() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)
    try {
      const res = await fetch("/api/engage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "message",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Message failed to send.")
      }
      setSuccess("Thanks for reaching out. We’ll reply soon.")
      setForm({ name: "", email: "", subject: "", message: "" })
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-(--color-navy-blue) mb-2">
            Name
          </label>
          <Input
            type="text"
            id="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-(--color-navy-blue) mb-2">
            Email
          </label>
          <Input
            type="email"
            id="email"
            required
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-(--color-navy-blue) mb-2">
            Subject
          </label>
          <Input
            type="text"
            id="subject"
            placeholder="Subject of your message"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-(--color-navy-blue) mb-2">
            Message
          </label>
          <Textarea
            id="message"
            placeholder="Your message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
        </div>
        <Button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? "Sending..." : "Send Message"}
        </Button>
      </form>

      {success ? <SuccessFeedback title="Message Sent" className="animate-fade-in" /> : null}
      {error ? (
        <p className="mt-3 text-center text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </>
  )
}
