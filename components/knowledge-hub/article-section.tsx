import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ArticleSection() {
  const articles = [
    {
      id: "article1",
      title: "The Four Noble Truths in Modern Context",
      description: "An exploration of ancient Buddhist wisdom applied to contemporary challenges.",
      link: "#",
    },
    {
      id: "article2",
      title: "Strengthening Democratic Institutions in India",
      description: "Analyzing the pillars of Indian democracy and pathways for resilience.",
      link: "#",
    },
    {
      id: "article3",
      title: "Mindfulness as a Tool for Societal Change",
      description: "How individual transformation can lead to collective progress.",
      link: "#",
    },
  ]

  return (
    <section id="articles" className="container mx-auto py-12 bg-(--color-gray-100) rounded-lg shadow-inner mt-8">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Articles & Essays</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <Card key={article.id} className="bg-white border-(--color-subtle-teal) shadow-lg">
            <CardHeader>
              <CardTitle className="text-(--color-navy-blue) text-2xl">{article.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-(--color-gray-800)">{article.description}</p>
              <Link
                href={article.link}
                className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
              >
                Read More &rarr;
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
