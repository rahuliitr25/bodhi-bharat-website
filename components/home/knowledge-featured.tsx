import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function FeatureCard({
  title,
  description,
  href,
}: {
  title: string
  description: string
  href: string
}) {
  return (
    <Card className="bg-white border-(--color-subtle-teal) shadow-sm hover:shadow-md transition-shadow">
      <CardHeader>
        <CardTitle className="text-(--color-navy-blue) text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-(--color-gray-800) leading-relaxed">{description}</p>
        <Link
          href={href}
          className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
        >
          Learn more →
        </Link>
      </CardContent>
    </Card>
  )
}

export default function KnowledgeFeatured() {
  return (
    <section className="container mx-auto py-12">
      <h3 className="text-2xl md:text-3xl font-serif font-bold text-(--color-navy-blue) text-center">
        Wisdom for a Better Future
      </h3>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          title="Study & Learning"
          description="Curated resources for students to build strong foundations in ethics, philosophy, and civic understanding."
          href="/knowledge-hub#articles"
        />
        <FeatureCard
          title="Buddha’s Wisdom"
          description="Practical teachings for modern life—compassion, mindfulness, and freedom from suffering."
          href="/knowledge-hub#videos"
        />
        <FeatureCard
          title="Rights & Awareness"
          description="Understand democracy, justice, and rights—clear guides for informed citizenship."
          href="/knowledge-hub#articles"
        />
      </div>
    </section>
  )
}
