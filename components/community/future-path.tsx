"use client";

import type React from "react";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function FuturePathSection() {
  return (
    <section
      id="future-path"
      aria-labelledby="future-path-title"
      className={cn(
        "container mx-auto my-8 rounded-xl p-6 md:p-10 text-(--color-gray-900)"
      )}
      style={{
        background:
          "linear-gradient(135deg, var(--color-navy-blue) 0%, var(--color-golden-yellow) 45%, var(--color-subtle-teal) 100%)",
      }}
    >
      <header className="mb-8 md:mb-10 text-center">
        <h2
          id="future-path-title"
          className="text-balance font-serif text-3xl md:text-4xl font-bold text-(--color-navy-blue) inline-block rounded-md bg-white/85 px-3 py-1 shadow-sm"
        >
          Our Future Path
        </h2>
        <p
          className="mx-auto mt-3 max-w-2xl text-pretty text-base md:text-lg"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          A calm, mission-driven direction centered on inner transformation and
          social harmony grounded in Buddhist wisdom.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <CardFadeIn delay={0.0}>
          <div className="flex items-start gap-4">
            <IconMeditation />
            <div>
              <h3 className="font-serif text-2xl font-semibold text-(--color-navy-blue)">
                Mental Health & Inner Well-being
              </h3>
              <p className="mt-2 text-(--color-gray-100) leading-relaxed">
                Cultivating mindfulness, compassion, and clarity. A serene
                journey inward - guided by meditation, luminous awareness, and a
                gentle discipline of mind and heart.
              </p>
            </div>
          </div>
        </CardFadeIn>

        <CardFadeIn delay={0.1}>
          <div className="flex items-start gap-4">
            <IconNatureRetreat />
            <div>
              <h3 className="font-serif text-2xl font-semibold text-(--color-navy-blue)">
                A Society in Harmony with Nature and Self
              </h3>
              <p className="mt-2 text-(--color-gray-100) leading-relaxed">
                A thoughtful balance of community, ecology, and
                self-cultivation: trees, rivers, and small retreat spaces where
                learning and life flow together - quietly and responsibly.
              </p>
            </div>
          </div>
        </CardFadeIn>
      </div>
    </section>
  );
}

function CardFadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.article
      className="rounded-lg bg-white p-5 md:p-6 backdrop-blur-sm ring-1 ring-(--color-subtle-teal)/30 shadow-[0_1px_0_rgba(255,255,255,0.15)_inset,0_8px_20px_rgba(0,0,0,0.25)]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.article>
  );
}

function IconMeditation() {
  // Minimalist silhouette with inner glow
  return (
    <div
      aria-hidden
      className="grid size-12 shrink-0 place-items-center rounded-full"
      style={{
        background:
          "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.7), rgba(255,255,255,0.15) 60%, transparent 70%)",
        boxShadow:
          "0 4px 14px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.25)",
      }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        className="text-(--color-golden-yellow)"
        fill="currentColor"
      >
        {/* Seated figure */}
        <path d="M12 4.5a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5Z" />
        <path d="M6.5 19.5c.3-2.3 1.7-3.9 3.7-4.5l1.8-.5 1.8.5c2 .6 3.4 2.2 3.7 4.5H6.5Z" />
      </svg>
    </div>
  );
}

function IconNatureRetreat() {
  // Trees + river + small stupa/retreat outline
  return (
    <div
      aria-hidden
      className="grid size-12 shrink-0 place-items-center rounded-full"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.65), rgba(255,255,255,0.12) 60%, transparent 70%)",
        boxShadow:
          "0 4px 14px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.22)",
      }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        className="text-(--color-subtle-teal)"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* tree */}
        <path d="M6 14c2-1 2-3.5 0-4.5 1.5-.5 2.5-2.5 1-4C9 6 11 5 12 3c1 2 3 3 5 2-1.5 1.5-.5 3.5 1 4-2 1-2 3.5 0 4.5" />
        {/* river */}
        <path d="M3 19c2 .5 4 .5 6 0s4-.5 6 0 4 .5 6 0" />
        {/* retreat/stupa */}
        <path d="M12 10l2 3H10l2-3Z" />
      </svg>
    </div>
  );
}
