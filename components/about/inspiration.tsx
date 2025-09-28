"use client"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

type InspirationItem = {
  key: string
  title: string
  description: string
  Icon: (props: { className?: string }) => ReactNode
}

function LotusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 4c1.2 2.5.9 5.4 0 8-2.6-1.2-4.7-3.2-6-5.6 0 3.8 2 7.2 6 9.6-2.2.4-4.4.1-6.4-1 1.8 3.3 5 4.9 8.4 5 3.4-.1 6.6-1.7 8.4-5-2 .9-4.2 1.4-6.4 1 4-2.4 6-5.8 6-9.6-1.3 2.4-3.4 4.4-6 5.6-0.9-2.6-1.2-5.5 0-8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChakraIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 4v16M4 12h16M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ColumnIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 6h14M7 6v12M17 6v12M5 18h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

function BookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 5h8a3 3 0 0 1 3 3v11H9a3 3 0 0 0-3 3V5Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 5a3 3 0 0 1 3 3v14" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ScrollIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 5h8a3 3 0 0 1 3 3v9a2 2 0 1 0 0 4H9a4 4 0 0 1-4-4V8a3 3 0 0 1 3-3Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M9 9h6M9 12h6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3s2 2.5 2 5-1.3 3.9-2.7 5.1C9.7 14.6 9 15.8 9 17a3 3 0 0 0 6 0c0-2.7 2.5-4.2 3.5-7 .7-1.9.3-4-.5-5.7 0 0-1.1 2-3 3-1.2.7-2.7.9-4 .1C10.7 6.5 10 5 10 3.8 10.6 3.5 11.3 3.2 12 3Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
    </svg>
  )
}

function DoveIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 14c3 .5 5-1 7-3 2 3 6 4 9 3-2 2-4 3-7 3 1 1 2 2 3 3-3 0-6-1-8-3-1 1-2 2-4 2 1-1 1.5-2 0-5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12 7a3 3 0 1 0-6 0" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

const items: InspirationItem[] = [
  {
    key: "buddha",
    title: "Buddha",
    description:
      "The timeless wisdom of the Buddha inspires us to seek truth, practice compassion, and overcome suffering. His path of mindfulness and enlightenment continues to guide our mission.",
    Icon: LotusIcon,
  },
  {
    key: "ananda",
    title: "Ananda (Disciple of Buddha)",
    description:
      "Ananda’s devotion to preserving the Buddha’s teachings reminds us of the power of memory, oral tradition, and commitment to truth in keeping wisdom alive for future generations.",
    Icon: ScrollIcon,
  },
  {
    key: "nagarjuna",
    title: "Nāgārjuna (2nd–3rd century CE)",
    description:
      "Founder of the Madhyamaka (Middle Way) school of Mahayana Buddhism. His philosophy of śūnyatā (emptiness) is one of the most profound contributions to Buddhist thought.",
    Icon: DoveIcon,
  },
  {
    key: "ashoka",
    title: "Ashoka the Great",
    description:
      "The Mauryan emperor Ashoka represents the transformation of power through dharma. His ideals of righteous governance, tolerance, and welfare for all remain a beacon for democracy and social justice.",
    Icon: ChakraIcon,
  },
  {
    key: "dharampala",
    title: "Dharampala (Pala Dynasty)",
    description:
      "King Dharampala of the Pala dynasty symbolizes the flourishing of Buddhist education and culture. As a great patron of Nalanda, Vikramashila, and other Mahaviharas, he represents India’s intellectual and spiritual golden age rooted in Bihar.",
    Icon: ColumnIcon,
  },
  {
    key: "vivekananda",
    title: "Swami Vivekananda",
    description:
      "Swami Vivekananda’s call to awaken India through education, self-confidence, and service to humanity inspires us to channel spiritual strength into social transformation.",
    Icon: FlameIcon,
  },
  {
    key: "ambedkar",
    title: "Dr. B. R. Ambedkar",
    description:
      "Architect of India’s Constitution, Dr. Ambedkar inspires our fight against social inequality and caste oppression. His advocacy for liberty, equality, and fraternity resonates deeply with our vision of an enlightened and just society.",
    Icon: BookIcon,
  },
  {
    key: "gandhi",
    title: "Mahatma Gandhi",
    description:
      "Mahatma Gandhi’s practice of ahimsa and satyagraha showed the transformative power of truth and non‑violence in public life, inspiring ethical leadership, civic courage, and social harmony.",
    Icon: DoveIcon,
  },
]

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
}

export default function Inspiration() {
  return (
    <section
      aria-labelledby="inspiration-heading"
      className="mx-auto my-12 rounded-2xl shadow-inner"
      style={{
        background:
          "linear-gradient(135deg, var(--color-navy-blue) 10%, var(--color-golden-yellow) 50%, var(--color-subtle-teal) 90%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="flex items-center justify-center gap-3">
          <h2
            id="inspiration-heading"
            className="text-pretty text-center font-serif text-3xl font-bold text-(--color-gray-100) md:text-4xl"
          >
            Our Inspirations
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
          className="mt-8 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map(({ key, title, description, Icon }) => (
            <motion.article
              key={key}
              variants={item}
              className="group relative rounded-xl p-5 md:p-6"
              style={{
                background: "color-mix(in srgb, var(--color-navy-blue) 14%, transparent)",
              }}
            >
              <div className="flex items-start gap-4">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-(--color-gray-100)"
                  style={{
                    background: "color-mix(in srgb, var(--color-golden-yellow) 22%, var(--color-navy-blue))",
                  }}
                  aria-hidden="true"
                >
                  {Icon({ className: "h-5 w-5" })}
                </span>
                <div className="flex-1">
                  <h3 className="text-balance font-serif text-lg font-semibold text-(--color-gray-100)">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-(--color-gray-100)/85">{description}</p>
                </div>
              </div>

              <span
                className="pointer-events-none absolute inset-0 rounded-xl ring-0 transition duration-300 group-hover:ring-1"
                style={{ boxShadow: "0 0 0 1px color-mix(in srgb, var(--color-golden-yellow) 25%, transparent) inset" }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
