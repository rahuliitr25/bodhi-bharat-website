export default function EventsSection() {
  return (
    <section
      id="events"
      className="container mx-auto py-12 text-center bg-(--color-gray-100) rounded-lg shadow-inner mt-8"
    >
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">Webinars & Events</h2>
      <p className="text-lg text-(--color-gray-800) max-w-3xl mx-auto leading-relaxed">
        {
          "We are planning a series of webinars and events to bring our community together. Check back soon for our schedule!"
        }
      </p>
      <div className="mt-8">
        <p className="text-md text-(--color-subtle-teal)">{"Exciting events are on the horizon!"}</p>
      </div>
    </section>
  )
}
