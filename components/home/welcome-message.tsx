export default function WelcomeMessage() {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-(--color-navy-blue) text-center">
        Welcome to Bodhi Bharat
      </h2>
      <p className="mt-8 text-(--color-gray-800) leading-relaxed max-w-3xl mx-auto text-center">
        {`Bodhi Bharat is more than a platform - it is a movement. Rooted in the wisdom of the Buddha and inspired by India’s Constitution, we seek to help the youth, especially from marginalized communities, rise above barriers of ignorance, repression, and financial struggles. Together, let’s create a just, compassionate, and enlightened world.`}
      </p>
    </section>
  );
}
