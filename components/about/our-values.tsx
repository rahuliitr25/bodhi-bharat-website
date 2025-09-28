export default function OurValues() {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-8 text-center">Our Values</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-(--color-card) p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Compassion</h3>
          <p className="text-(--color-gray-800)">Every life has dignity and deserves freedom from suffering.</p>
        </div>
        <div className="bg-(--color-card) p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Wisdom</h3>
          <p className="text-(--color-gray-800)">Knowledge and reflection are the keys to transformation.</p>
        </div>
        <div className="bg-(--color-card) p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Justice</h3>
          <p className="text-(--color-gray-800)">Democracy and rights must empower the weakest voices.</p>
        </div>
        <div className="bg-(--color-card) p-6 rounded-lg shadow">
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Courage</h3>
          <p className="text-(--color-gray-800)">To question unreasonable traditions and challenge injustice.</p>
        </div>
      </div>
    </section>
  )
}
