"use client"

import useSWR from "swr"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type ArticleListItem = {
  id: string
  title: string
  description: string
  publishedAt: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ArticleSection() {
  const { data, error, isLoading } = useSWR<{ data: ArticleListItem[] }>("/api/articles", fetcher)

  return (
    <section id="articles" className="container mx-auto py-12 bg-(--color-gray-100) rounded-lg shadow-inner mt-8">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Articles & Essays</h2>

      {isLoading && <p className="text-center">Loading articles…</p>}
      {error && <p className="text-center text-red-600">Failed to load articles.</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data?.data?.map((article) => (
          <Card key={article.id} className="bg-white border-(--color-subtle-teal) shadow-lg">
            <CardHeader>
              <CardTitle className="text-(--color-navy-blue) text-2xl">{article.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-(--color-gray-800)">{article.description}</p>
              <Link
                href={`/knowledge-hub/articles/${article.id}`}
                className="inline-block mt-4 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
                aria-label={`Read ${article.title}`}
              >
                Read More →
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
