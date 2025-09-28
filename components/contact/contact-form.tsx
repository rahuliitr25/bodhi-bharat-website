import ContactFormClient from "@/components/contact/contact-form-client"

export default function ContactForm() {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">Contact Us</h2>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg border border-(--color-subtle-teal)">
        <p className="text-lg text-(--color-gray-800) text-center mb-6">
          {"We'd love to hear from you! Please fill out the form below for collaborations or inquiries."}
        </p>
        {/* Replace static form with client form */}
        <ContactFormClient />
      </div>
    </section>
  )
}
