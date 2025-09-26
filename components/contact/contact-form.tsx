import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  return (
    <section className="container mx-auto py-12">
      <h2 className="text-4xl font-bold font-serif text-center text-(--color-navy-blue) mb-8">
        Contact Us
      </h2>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg border border-(--color-subtle-teal)">
        <p className="text-lg text-(--color-gray-800) text-center mb-6">
          {
            "We'd love to hear from you! Please fill out the form below for collaborations or inquiries."
          }
        </p>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-(--color-navy-blue) mb-2"
            >
              Name
            </label>
            <Input
              type="text"
              id="name"
              placeholder="Your Name"
              className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-(--color-navy-blue) mb-2"
            >
              Email
            </label>
            <Input
              type="email"
              id="email"
              placeholder="Your Email"
              className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-(--color-navy-blue) mb-2"
            >
              Message
            </label>
            <Textarea
              id="message"
              placeholder="Your message"
              rows={5}
              className="w-full p-3 border border-(--color-gray-100) rounded-md focus:ring-2 focus:ring-(--color-golden-yellow)"
            />
          </div>
          <Button type="submit" className="btn btn-primary w-full">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
}
