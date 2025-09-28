"use client"

import useSWR from "swr"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type Article = {
  id: string
  title: string
  description: string
  content: string
  publishedAt: string
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function ArticleReader({ id }: { id: string }) {
  const {
    data: articleRes,
    error: articleError,
    isLoading: articleLoading,
  } = useSWR<{ data: Article }>(id ? `/api/articles/${id}` : null, fetcher)
  const { data: listRes } = useSWR<{ data: Pick<Article, "id" | "title">[] }>("/api/articles", fetcher)

  if (articleLoading) return <p className="text-center">Loading article…</p>
  if (articleError || !articleRes?.data) return <p className="text-center text-red-600">Article not found.</p>

  const article = articleRes.data
  const list = listRes?.data ?? []
  const idx = Math.max(
    0,
    list.findIndex((a) => a.id === article.id),
  )
  const prev = idx > 0 ? list[idx - 1] : null
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null

  const paragraphs = article.content.split("\n\n")

  return (
    <article className="container mx-auto py-10 prose prose-neutral max-w-3xl">
      <header className="mb-8">
        <h1 className="font-serif text-4xl text-(--color-navy-blue) text-balance">{article.title}</h1>
        <p className="mt-2 text-sm text-(--color-gray-700)">
          Published on {new Date(article.publishedAt).toLocaleDateString()}
        </p>
      </header>

      <main className="space-y-6 leading-relaxed">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </main>

      <nav className="mt-10 flex items-center justify-between">
        {prev ? (
          <Button asChild variant="outline">
            <Link href={`/knowledge-hub/articles/${prev.id}`} aria-label={`Previous article: ${prev.title}`}>
              ← Previous
            </Link>
          </Button>
        ) : (
          <span />
        )}

        {next ? (
          <Button asChild>
            <Link href={`/knowledge-hub/articles/${next.id}`} aria-label={`Next article: ${next.title}`}>
              Next →
            </Link>
          </Button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  )
}
