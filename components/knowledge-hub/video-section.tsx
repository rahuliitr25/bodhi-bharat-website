"use client"

import useSWR from "swr"

type Video = { id: string; title: string; youtubeId?: string }

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function VideoSection() {
  const { data, isLoading, error } = useSWR<{ data: Video[] }>("/api/videos", fetcher)
  const videos = data?.data ?? []

  return (
    <section id="videos" className="container mx-auto py-12">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Videos</h2>

      {isLoading && <p className="text-center">Loading videos…</p>}
      {error && <p className="text-center text-red-600">Failed to load videos.</p>}

      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center bg-white rounded-lg shadow-lg border border-(--color-subtle-teal) py-16">
          <p className="text-2xl font-semibold text-(--color-navy-blue)">Coming Soon</p>
          <div className="mt-4 flex items-center gap-2" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:-0.3s]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s]"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:0.3s]"></span>
          </div>
          <p className="mt-3 text-center">Our videos will be available here soon.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((v) => (
            <div key={v.id} className="bg-white rounded-lg shadow border border-(--color-subtle-teal) overflow-hidden">
              <div className="aspect-video bg-black">
                {v.youtubeId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${v.youtubeId}`}
                    title={v.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : null}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-(--color-navy-blue)">{v.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
