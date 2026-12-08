import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Hero Section */}
      <section className="bg-[#49372D] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.35em] text-[#D8B98C]">
          YOUR PRIVACY MATTERS
        </p>

        <h1 className="mt-5 font-serif text-4xl md:text-5xl">Privacy Policy</h1>

        <p className="mt-5 text-sm text-[#E5DCD4]">
          Your trust and privacy are important to us.
        </p>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm leading-8 text-[#75685F]">
          At Nusrat Zari, we respect your privacy and are committed to
          protecting the personal information you share with us when you visit
          our website or place an order.
        </p>

        <div className="mt-12 space-y-10">
          <div>
            <h2 className="font-serif text-2xl">1. Information We Collect</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              When you contact us or place an order, we may receive information
              such as your name, phone number, delivery address and order
              details.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">
              2. How We Use Your Information
            </h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              We use your information to respond to inquiries, process orders,
              arrange deliveries and provide customer support.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">3. Information Sharing</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              We do not sell your personal information. We may share necessary
              delivery details with relevant delivery services to fulfil your
              order.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">4. Data Protection</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              We take reasonable steps to protect the information shared with us
              from unauthorized access or misuse.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">5. Third-Party Services</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Our website may link to third-party platforms such as WhatsApp and
              social media. Their privacy practices are governed by their own
              policies.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">6. Contact Us</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              If you have any questions about this Privacy Policy, please
              contact us.
            </p>

            <p className="mt-4 text-sm">Email: hello@nusratzari.com</p>

            <p className="mt-2 text-sm">Phone: +92 321-651-9314</p>
          </div>
        </div>

        <div className="mt-16 border-t border-[#E5DDD3] pt-8 text-center">
          <Link
            href="/contact"
            className="text-sm text-[#49372D] underline underline-offset-4 transition hover:text-[#9B7950]"
          >
            Contact Nusrat Zari
          </Link>
        </div>
      </section>
    </main>
  );
}
