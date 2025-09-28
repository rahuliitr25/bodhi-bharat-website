"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export default function SuccessFeedback({
  title = "Subscribed",
  message,
  variant = "stacked",
  size = "md",
  className,
}: {
  title?: string
  message?: string
  variant?: "stacked" | "inline"
  size?: "sm" | "md"
  className?: string
}) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => setShow(true), 20)
    return () => clearTimeout(id)
  }, [])

  const isInline = variant === "inline"
  const sizes =
    size === "sm"
      ? { circle: "size-8", icon: "size-4", title: "text-sm" }
      : { circle: "size-20", icon: "size-10", title: "text-xl" }

  const baseLayout = isInline ? "flex items-center gap-3" : "mx-auto mt-4 w-full max-w-md p-4 text-center"

  return (
    <div
      role="status"
      aria-live="polite"
      className={`${baseLayout} transition-all duration-300 ${
        show ? "opacity-100 scale-100" : "opacity-0 scale-95"
      } ${className || ""}`}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
        className={`${isInline ? "" : "mx-auto mb-3"} flex ${sizes.circle} items-center justify-center rounded-full bg-emerald-600`}
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 24 24"
          className={sizes.icon}
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="M6 12l4 4 8-8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut", delay: 0.15 }}
          />
        </motion.svg>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: isInline ? 0 : 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut", delay: 0.35 }}
        className={`font-serif font-semibold text-(--color-navy-blue) ${sizes.title} ${isInline ? "" : "mx-auto"}`}
      >
        {title}
      </motion.p>

      {!isInline && message ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: 0.45 }}
          className="mt-1 text-(--color-gray-800) leading-relaxed"
        >
          {message}
        </motion.p>
      ) : null}
    </div>
  )
}
