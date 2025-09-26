import Image from "next/image"

export default function Inspiration() {
  return (
    <section className="container mx-auto py-12 bg-(--color-gray-100) rounded-lg shadow-inner">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Our Inspirations</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-4">
          <Image
            src="/placeholder.svg?key=iqjcz"
            alt="Buddha"
            width={100}
            height={100}
            className="mx-auto mb-4 rounded-full"
          />
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Buddha</h3>
          <p className="text-(--color-gray-800)">
            The teachings of Buddha guide our pursuit of wisdom, compassion, and inner peace.
          </p>
        </div>
        <div className="p-4">
          <Image
            src="/placeholder.svg?key=iqjcz"
            alt="Ashoka"
            width={100}
            height={100}
            className="mx-auto mb-4 rounded-full"
          />
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Ashoka</h3>
          <p className="text-(--color-gray-800)">
            Emperor Ashoka's principles of dharma and righteous governance inspire our democratic values.
          </p>
        </div>
        <div className="p-4">
          <Image
            src="/placeholder.svg?key=iqjcz"
            alt="Nalanda"
            width={100}
            height={100}
            className="mx-auto mb-4 rounded-full"
          />
          <h3 className="text-2xl font-semibold font-serif text-(--color-golden-yellow) mb-2">Nalanda</h3>
          <p className="text-(--color-gray-800)">
            The ancient university of Nalanda symbolizes our commitment to knowledge and intellectual pursuit.
          </p>
        </div>
      </div>
    </section>
  )
}
