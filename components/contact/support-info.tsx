import Link from "next/link";
import Image from "next/image";

export default function SupportInfo() {
  const email = "bodhibharatOfficial@gmail.com";
  return (
    <section id="donate" className="container mx-auto py-12 mt-8 space-y-8">
      {/* Support & Engagement */}
      <div className="section-support-engagement rounded-lg shadow-inner px-6 py-10 text-center">
        <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">
          Support & Engagement
        </h2>
        <p className="text-lg text-(--color-gray-800) max-w-3xl mx-auto leading-relaxed mb-8">
          {
            "Connect with us on social media or consider supporting our mission through future donations or memberships."
          }
        </p>
        <div className="flex justify-center gap-3 md:gap-6 flex-wrap">
          <Link
            href="https://www.youtube.com/@BodhiBharatOfficial"
            target="_blank"
            className="inline-flex items-center gap-2 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors text-xl"
            aria-label="YouTube"
          >
            <Image
              src="/images/social/youtube.png"
              alt="YouTube logo"
              width={22}
              height={22}
            />
            <span>YouTube</span>
          </Link>
          <Link
            href="https://x.com/bodhiBharatOrg"
            target="_blank"
            className="inline-flex items-center gap-2 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors text-xl"
            aria-label="Instagram"
          >
            <Image
              src="/images/social/x-logo.jpg"
              alt="X logo"
              width={22}
              height={22}
            />
            <span>{"X(Twitter)"}</span>
          </Link>
          <Link
            href="https://www.instagram.com/bodhibharatorg/"
            target="_blank"
            className="inline-flex items-center gap-2 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors text-xl"
            aria-label="Instagram"
          >
            <Image
              src="/images/social/instagram.webp"
              alt="Instagram logo"
              width={22}
              height={22}
            />
            <span>Instagram</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/bodhi-bharatofficial/"
            target="_blank"
            className="inline-flex items-center gap-2 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors text-xl"
            aria-label="LinkedIn"
          >
            <Image
              src="/images/social/linkedin.png"
              alt="LinkedIn logo"
              width={22}
              height={22}
            />
            <span>LinkedIn</span>
          </Link>
        </div>
      </div>

      {/* Support Our Mission */}
      <div className="section-support-mission rounded-lg shadow px-6 py-10 text-center">
        <h3 className="text-2xl font-semibold font-serif mb-4">
          Support Our Mission
        </h3>
        <p className="text-lg max-w-2xl mx-auto leading-relaxed">
          {
            "We are working on options for donations and memberships to help sustain our platform and expand our reach. Your support will enable us to continue sharing valuable knowledge and fostering transformation."
          }
        </p>
        <p
          className="mt-4 text-md"
          style={{ color: "rgb(var(--color-golden-yellow))" }}
        >
          {"Details coming soon!"}
        </p>
      </div>

      <div className="section-support-engagement rounded-lg shadow-inner px-6 py-10 text-center">
        <p className="text-lg max-w-2xl mx-auto leading-relaxed">
          {
            "We’d love to hear from you. For any service, collaboration, or concern, feel free to reach out to us directly."
          }
        </p>
        <p
          className="mt-4 text-md font-medium"
          style={{ color: "rgb(var(--color-golden-yellow))" }}
        >
          <span style={{ color: "navy" }}>✉️</span>{" "}
          <a href={`mailto:${email}`} className="underline hover:no-underline">
            {email}
          </a>
        </p>
        <p className="mt-4 text-md italic">
          {"Together, we can Enlighten. Empower. Transform."}
        </p>
      </div>
    </section>
  );
}
