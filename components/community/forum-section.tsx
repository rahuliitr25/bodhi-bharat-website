export default function ForumSection() {
  return (
    <section
      id="forum"
      className="container mx-auto py-12 text-center mt-8 bg-(--color-gray-100) rounded-lg shadow-inner"
    >
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">Forum & Discussion</h2>
      <p className="text-lg text-(--color-gray-800) max-w-3xl mx-auto leading-relaxed">
        {
          "Our community forum is coming soon! Join us for engaging discussions on various topics related to Bodhi Bharat's mission."
        }
      </p>
      <div className="mt-8">
        <p className="text-md text-(--color-subtle-teal)">{"Stay tuned for updates!"}</p>
      </div>
    </section>
  )
}
