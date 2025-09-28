"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import SuccessFeedback from "@/components/common/success-feedback"

export default function NewsletterFormClient() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    setLoading(true)
    try {
      const res = await fetch("/api/engage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "subscribe", email }),
      })
      const data = await res.json()
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Subscription failed.")
      }
      setSuccess("ok")
      setEmail("")
    } catch (err: any) {
      setError(err.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex justify-center">
      {success ? (
        <div className="w-full max-w-lg">
          <SuccessFeedback title="Subscribed" variant="inline" size="sm" />
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex w-full max-w-lg items-stretch flex-col sm:flex-row gap-2">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            aria-label="Email address"
            required
            className="w-full p-3 border border-(--color-subtle-teal) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
          <Button type="submit" disabled={loading} className="btn btn-primary w-full sm:w-auto">
            {loading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
      )}

      {error ? (
        <p className="mt-3 w-full max-w-lg text-center text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
