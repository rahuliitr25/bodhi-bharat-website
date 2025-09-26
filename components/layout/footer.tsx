import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="footer-themed pt-10 pb-8 mt-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/design-mode/Bodhi_Bharat.png"
              width={28}
              height={28}
              alt="Bodhi Bharat logo"
            />
            <span className="sr-only">Bodhi Bharat</span>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-(--color-golden-yellow) transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-(--color-golden-yellow) transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-hub"
                  className="hover:text-(--color-golden-yellow) transition-colors"
                >
                  Knowledge Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-(--color-golden-yellow) transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Social */}
          <div className="flex justify-center flex-wrap gap-4 mt-2">
            <Link
              href="https://www.youtube.com/@BodhiBharatOfficial"
              className="inline-flex items-center gap-2 hover:text-(--color-golden-yellow) transition-colors"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/social/youtube.png"
                alt="YouTube logo"
                width={20}
                height={20}
              />
              <span>YouTube</span>
            </Link>
            <Link
              href="https://x.com/bodhiBharatOrg"
              className="inline-flex items-center gap-2 hover:text-(--color-golden-yellow) transition-colors"
              aria-label="X"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/social/x-logo.jpg"
                alt="X logo"
                width={20}
                height={20}
              />
              <span>{"X(Twitter)"}</span>
            </Link>
            <Link
              href="https://www.instagram.com/bodhibharatorg/"
              className="inline-flex items-center gap-2 hover:text-(--color-golden-yellow) transition-colors"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/social/instagram.webp"
                alt="Instagram logo"
                width={20}
                height={20}
              />
              <span>Instagram</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/bodhi-bharatofficial/"
              className="inline-flex items-center gap-2 hover:text-(--color-golden-yellow) transition-colors"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/social/linkedin.png"
                alt="LinkedIn logo"
                width={20}
                height={20}
              />
              <span>LinkedIn</span>
            </Link>
          </div>

          {/* Quote */}
          <p className="mt-4 text-center text-(--color-gray-100)">
            “May all beings be free from suffering.”
          </p>

          {/* Copyright */}
          <p className="text-xs text-center text-(--color-gray-100)/80 mt-2">
            {"© 2025 Bodhi Bharat. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  );
}
