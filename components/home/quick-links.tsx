import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function QuickLinks() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Explore Our Offerings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="h-full bg-(--color-gray-100) border-(--color-subtle-teal) shadow-lg">
          <CardHeader>
            <CardTitle className="text-(--color-navy-blue) text-2xl">Videos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-(--color-gray-800)">
              Watch insightful discussions and lectures on Buddhist wisdom and democratic values.
            </p>
            <Link
              href="/knowledge-hub#videos"
              className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
            >
              View Videos &rarr;
            </Link>
          </CardContent>
        </Card>

        <Card className="h-full bg-(--color-gray-100) border-(--color-subtle-teal) shadow-lg">
          <CardHeader>
            <CardTitle className="text-(--color-navy-blue) text-2xl">Articles & Essays</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-(--color-gray-800)">
              Read thought-provoking articles and essays on transformation and societal progress.
            </p>
            <Link
              href="/knowledge-hub#articles"
              className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
            >
              Read Articles &rarr;
            </Link>
          </CardContent>
        </Card>

        <Card className="h-full bg-(--color-gray-100) border-(--color-subtle-teal) shadow-lg">
          <CardHeader>
            <CardTitle className="text-(--color-navy-blue) text-2xl">Newsletter</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-(--color-gray-800)">
              Subscribe to our weekly insights on Buddhism, Democracy & Transformation.
            </p>
            <Link
              href="/community#newsletter"
              className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
            >
              Subscribe Now &rarr;
            </Link>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
