import NewsletterFormClient from "@/components/community/newsletter-form-client";

export default function NewsletterSignup() {
  return (
    <section
      id="newsletter"
      className="container mx-auto px-4 py-12 text-center bg-(--color-gray-100) rounded-lg shadow-inner"
    >
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">
        Subscribe to Our Newsletter
      </h2>
      <p className="text-lg text-(--color-gray-800) max-w-2xl mx-auto leading-relaxed mb-8">
        {"Weekly insights on Buddhism & Transformation directly to your inbox."}
      </p>
      <div className="flex justify-center">
        <NewsletterFormClient />
      </div>
    </section>
  );
}
