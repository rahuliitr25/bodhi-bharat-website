"use client"

import useSWR from "swr"
import Link from "next/link"

type Podcast = { id: string; title: string; audioUrl?: string; platformUrl?: string }

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function PodcastSection() {
  const { data, isLoading, error } = useSWR<{ data: Podcast[] }>("/api/podcasts", fetcher)
  const podcasts = data?.data ?? []

  return (
    <section id="podcasts" className="container mx-auto py-12 mt-8">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Podcasts</h2>

      {isLoading && <p className="text-center">Loading podcasts…</p>}
      {error && <p className="text-center text-red-600">Failed to load podcasts.</p>}

      {podcasts.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white rounded-lg shadow-lg border border-(--color-subtle-teal) py-16">
          <p className="text-2xl font-semibold text-(--color-navy-blue)">Coming Soon</p>
          <div className="mt-4 flex items-center gap-2" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:-0.3s]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:0.3s]"></span>
          </div>
          <p className="mt-3 text-center">Our podcasts will be available here soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {podcasts.map((p) => (
            <div key={p.id} className="bg-white rounded-lg shadow border border-(--color-subtle-teal) p-4">
              <h3 className="font-semibold text-(--color-navy-blue) mb-2">{p.title}</h3>
              {p.audioUrl ? (
                <audio controls className="w-full">
                  <source src={p.audioUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              ) : null}
              {p.platformUrl ? (
                <Link
                  href={p.platformUrl}
                  className="inline-block mt-3 text-(--color-subtle-teal) hover:text-(--color-golden-yellow) transition-colors font-semibold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Listen on platform →
                </Link>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
