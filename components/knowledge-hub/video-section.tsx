export default function VideoSection() {
  const videos = [
    {
      id: "video1",
      title: "Introduction to Buddhist Philosophy",
      youtubeId: "dQw4w9WgXcQ", // Placeholder YouTube ID
    },
    {
      id: "video2",
      title: "Democracy and Ethical Governance",
      youtubeId: "dQw4w9WgXcQ", // Placeholder YouTube ID
    },
    {
      id: "video3",
      title: "The Path to Personal Transformation",
      youtubeId: "dQw4w9WgXcQ", // Placeholder YouTube ID
    },
  ]

  return (
    <section id="videos" className="container mx-auto py-12">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Videos</h2>

      <div className="flex flex-col items-center justify-center bg-white rounded-lg shadow-lg border border-(--color-subtle-teal) py-16">
        <p className="text-2xl font-semibold text-(--color-navy-blue)">Coming Soon</p>

        <div className="mt-4 flex items-center gap-2" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:-0.3s]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s]"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-(--color-golden-yellow) animate-bounce [animation-duration:1.2s] [animation-delay:0.3s]"></span>
        </div>

        <p className="mt-3 text-center">Our videos will be available here soon.</p>
      </div>
    </section>
  )
}
