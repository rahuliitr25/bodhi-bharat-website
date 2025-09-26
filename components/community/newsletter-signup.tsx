import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function NewsletterSignup() {
  return (
    <section
      id="newsletter"
      className="container mx-auto px-4 py-12 text-center bg-(--color-gray-100) rounded-lg shadow-inner"
    >
      <h2 className="text-4xl font-bold font-serif text-(--color-navy-blue) mb-6">Subscribe to Our Newsletter</h2>
      <p className="text-lg text-(--color-gray-800) max-w-2xl mx-auto leading-relaxed mb-8">
        {"Weekly insights on Buddhism, Democracy & Transformation directly to your inbox."}
      </p>
      <div className="flex justify-center">
        <form className="flex w-full max-w-lg items-stretch flex-col sm:flex-row gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            aria-label="Email address"
            className="w-full p-3 border border-(--color-subtle-teal) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
          />
          <Button type="submit" className="btn btn-primary w-full sm:w-auto">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  )
}
