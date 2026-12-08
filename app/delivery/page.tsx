import Link from 'next/link';

export default function DeliveryPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Hero Section */}
      <section className="bg-[#49372D] px-6 py-20 text-center text-white">
        <p className="text-xs tracking-[0.35em] text-[#D8B98C]">
          SHOP WITH CONFIDENCE
        </p>

        <h1 className="mt-5 font-serif text-4xl md:text-5xl">
          Delivery & Exchange
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#E5DCD4]">
          Your shopping experience matters to us. Please read our delivery and
          exchange information.
        </p>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-10">
          <div>
            <h2 className="font-serif text-2xl">1. Order Confirmation</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Once you place an order, our team will contact you to confirm
              product availability, order details, delivery address and payment
              arrangements.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">2. Delivery Information</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Delivery arrangements and estimated delivery times will be shared
              when your order is confirmed. Delivery may vary depending on your
              location and courier service.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">3. Shipping Charges</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Applicable delivery charges, if any, will be communicated before
              your order is confirmed.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">4. Exchange Policy</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              If you receive a damaged, defective or incorrect product, please
              contact us with your order details and clear product pictures so
              we can review your request.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">5. Exchange Conditions</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              Products requested for exchange should remain unused and in their
              original condition, with tags and packaging intact. Exchange
              requests are subject to review and approval.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl">6. Need Help?</h2>
            <p className="mt-4 text-sm leading-8 text-[#75685F]">
              For delivery updates or exchange inquiries, contact our customer
              support team.
            </p>

            <p className="mt-4 text-sm">WhatsApp: +92 321-651-9314</p>

            <p className="mt-2 text-sm">Email: hello@nusratzari.com</p>
          </div>
        </div>

        <div className="mt-16 border-t border-[#E5DDD3] pt-8 text-center">
          <Link
            href="/contact"
            className="inline-block bg-[#49372D] px-9 py-4 text-xs tracking-widest text-white transition hover:bg-[#30251F]"
          >
            CONTACT US
          </Link>
        </div>
      </section>
    </main>
  );
}
