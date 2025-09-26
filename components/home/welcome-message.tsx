export default function WelcomeMessage() {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-(--color-navy-blue) text-center">
        Welcome to Bodhi Bharat
      </h2>
      <p className="mt-6 text-(--color-gray-800) leading-relaxed max-w-3xl mx-auto text-center">
        {
          "Welcome to Bodhi Bharat, a platform dedicated to awakening minds and transforming lives. Inspired by Bihar’s Buddhist golden age and India’s democratic values, we aim to nurture critical thinking, challenge unjust traditions, and empower especially the marginalized youth to live with dignity and freedom."
        }
      </p>
    </section>
  )
}
