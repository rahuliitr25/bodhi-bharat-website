import Link from "next/link";

export default function YouthCTA() {
  return (
    <section
      className="relative py-14 bg-youth-cta-gradient"
      aria-labelledby="youth-cta-title"
    >
      <div className="container mx-auto text-center">
        <h3
          id="youth-cta-title"
          className="text-2xl md:text-3xl font-serif font-bold text-(--color-navy-blue)"
        >
          We believe the common people hold the key to a better BHARAT, and a
          better WORLD.
        </h3>
        <p className="mt-4 text-(--color-gray-800) max-w-3xl mx-auto">
          Let’s rise together.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 md:flex-row md:justify-center">
          {/* Donate - Primary */}
          <Link href="/contact#donate" className="btn btn-donate">
            Donate
          </Link>
          {/* Join Community - Secondary */}
          <Link href="/community" className="btn btn-secondary">
            Join Community
          </Link>
        </div>
      </div>
    </section>
  );
}
