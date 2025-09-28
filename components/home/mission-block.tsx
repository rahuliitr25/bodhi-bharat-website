export default function MissionBlock() {
  return (
    <section className="container mx-auto py-6">
      <div className="rounded-lg p-6 md:p-8 bg-white border border-(--color-subtle-teal)">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-(--color-navy-blue)">Our Mission</h3>
        <p className="mt-4 text-(--color-gray-800) leading-relaxed">
          {
            "To make Buddhist thought and humane values accessible to all, by promoting education, nurturing critical awareness, and empowering people to overcome repressive traditions, financial hardships, and social barriers."
          }
        </p>
      </div>
    </section>
  )
}
