export default function VisionBlock() {
  return (
    <section className="container mx-auto py-10">
      <div className="rounded-lg p-6 md:p-8 bg-(--color-gray-100) border border-(--color-subtle-teal)">
        <h3 className="text-2xl md:text-3xl font-serif font-bold text-(--color-navy-blue)">Our Vision</h3>
        <p className="mt-4 text-(--color-gray-800) leading-relaxed">
          {
            "To build a just, compassionate, and enlightened society where every individual, especially the marginalized youth, can rise above suffering through knowledge, critical thinking, and the timeless wisdom of the Buddha."
          }
        </p>
      </div>
    </section>
  )
}
