import Link from 'next/link';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Hero Section */}
      <section className="bg-[#49372D] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.35em] text-[#D8B98C]">
          PLEASE READ CAREFULLY
        </p>

        <h1 className="mt-5 font-serif text-4xl md:text-5xl">
          Terms & Conditions
        </h1>

        <p className="mt-5 text-sm text-[#E5DCD4]">Shopping with Nusrat Zari</p>
      </section>

      {/* Terms Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm leading-8 text-[#75685F]">
          Welcome to Nusrat Zari. By using our website or placing an order, you
          agree to the following terms and conditions. Please read them
          carefully before shopping with us.
        </p>

        <div className="mt-12 space-y-10">
          <div>
            <h2 className="font-serif text-2xl">1. Products & Descriptions</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              We aim to display accurate product descriptions, prices and
              details. Actual product colours may vary slightly due to screen
              settings and photography.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">2. Orders & Confirmation</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Orders and product inquiries may be placed through our available
              contact channels. An order is subject to confirmation and product
              availability.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">3. Pricing & Payments</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              All prices are displayed in Pakistani Rupees (PKR). Applicable
              payment details will be shared when your order is confirmed.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">4. Delivery</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Delivery arrangements and estimated delivery times will be
              communicated during order confirmation. Delivery times may vary
              depending on location and courier services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">5. Returns & Exchanges</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Return and exchange requests are subject to our applicable return
              and exchange policy. Please contact us before sending any product
              back.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">6. Product Availability</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Products are subject to stock availability. We will inform
              customers if an ordered item becomes unavailable.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">7. Contact Information</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              For questions about these terms or your order, please contact
              Nusrat Zari.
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
