import Image from "next/image"

export default function FounderNote() {
  return (
    <section className="container mx-auto py-12 text-center">
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">Founder’s Note</h2>
      <div className="max-w-3xl mx-auto bg-(--color-card) p-8 rounded-lg shadow-lg">
        <Image
          src="/placeholder.svg?key=iqjcz"
          alt="Founder"
          width={150}
          height={150}
          className="mx-auto mb-6 rounded-full border-4 border-(--color-golden-yellow)"
        />
        <p className="text-lg text-(--color-gray-800) leading-relaxed italic">
          {
            ' "Bodhi Bharat is my lifelong vision — to connect young people, especially those from marginalized backgrounds, with knowledge that empowers them to live freely, think critically, and build a compassionate society. Inspired by the Buddha’s path of awakening, I believe change begins with education, awareness, and courage." '
          }
        </p>
      </div>
    </section>
  )
}
