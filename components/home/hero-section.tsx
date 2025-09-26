import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center justify-center text-center bg-(--color-navy-blue) overflow-hidden">
      {/* Background image */}
      <Image
        src="/bodhi-tree-silhouette-and-glowing-ashoka-chakra.jpg"
        alt="Bodhi Tree and Ashoka Chakra"
        fill
        className="object-cover opacity-25"
      />
      {/* Gradient overlay per draft: Deep Navy → Golden Yellow with hint of teal */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,27,42,0.7) 0%, rgba(242,201,76,0.25) 60%, rgba(26,188,156,0.2) 100%)",
        }}
      />
      <div className="relative z-10 text-(--color-golden-yellow) p-4 container mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold font-serif text-balance">
          Enlighten. Empower. Transform.
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-white/90">
          Bodhi Bharat is a platform rooted in Buddhist wisdom and India&apos;s
          democratic values, focusing on knowledge-sharing and transformation
          for a better future.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <Link
            href="https://www.youtube.com/@BodhiBharatOfficial"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-(--color-golden-yellow) text-(--color-golden-yellow) px-6 py-3 rounded-full text-lg font-semibold hover:bg-(--color-golden-yellow) hover:text-(--color-navy-blue) transition-colors"
          >
            View Our Works{" "}
            <span aria-hidden="true" className="ml-1">
              {"→"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
