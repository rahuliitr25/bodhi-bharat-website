"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

export default function Header() {
  const pathname = usePathname()
  const linkClass = (href: string) =>
    cn(
      "transition-colors",
      "hover:text-(--color-subtle-teal)",
      pathname === href && "font-bold underline underline-offset-4",
    )

  return (
    <header className="bg-(--color-navy-blue) text-(--color-golden-yellow) p-4 shadow-md">
      <nav className="container mx-auto flex items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="Bodhi Bharat home">
          <Image
            src="/images/design-mode/Bodhi_Bharat.png"
            alt="Bodhi Bharat logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-2xl font-bold font-serif text-(--color-golden-yellow)">Bodhi Bharat</span>
        </Link>
        <details className="md:hidden">
          <summary className="cursor-pointer rounded-md px-3 py-2 text-(--color-golden-yellow) ring-1 ring-inset ring-(--color-golden-yellow)/30 hover:bg-(--color-golden-yellow)/10">
            <span className="sr-only">Open main menu</span>
            Menu
          </summary>
          <ul className="mt-3 flex flex-col gap-3">
            <li>
              <Link href="/" className={linkClass("/")}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={linkClass("/about")}>
                About
              </Link>
            </li>
            <li>
              <Link href="/knowledge-hub" className={linkClass("/knowledge-hub")}>
                Knowledge Hub
              </Link>
            </li>
            <li>
              <Link href="/community" className={linkClass("/community")}>
                Community
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkClass("/contact")}>
                Contact
              </Link>
            </li>
          </ul>
        </details>
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <Link href="/" className={linkClass("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className={linkClass("/about")}>
              About
            </Link>
          </li>
          <li>
            <Link href="/knowledge-hub" className={linkClass("/knowledge-hub")}>
              Knowledge Hub
            </Link>
          </li>
          <li>
            <Link href="/community" className={linkClass("/community")}>
              Community
            </Link>
          </li>
          <li>
            <Link href="/contact" className={linkClass("/contact")}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
