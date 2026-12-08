import Link from 'next/link';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Hero Section */}
      <section className="bg-[#49372D] px-6 py-24 text-center text-white">
        <p className="text-xs tracking-[0.35em] text-[#D8B98C]">GET IN TOUCH</p>

        <h1 className="mt-5 font-serif text-4xl md:text-6xl">Contact Us</h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E5DCD4]">
          We would love to hear from you. Feel free to contact us for product
          inquiries and order assistance.
        </p>
      </section>

      {/* Contact Information */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              WE ARE HERE TO HELP
            </p>

            <h2 className="mt-5 font-serif text-3xl">Let's Connect</h2>

            <p className="mt-6 text-sm leading-8 text-[#75685F]">
              Have a question about our dresses, abayas or stoles? Contact us
              through WhatsApp or email. We will be happy to assist you.
            </p>

            <div className="mt-10 space-y-7">
              <div>
                <p className="text-xs tracking-widest text-[#9B7950]">
                  PHONE / WHATSAPP
                </p>
                <p className="mt-2 text-sm">+92 321-651-9314</p>
              </div>

              <div>
                <p className="text-xs tracking-widest text-[#9B7950]">
                  EMAIL ADDRESS
                </p>
                <p className="mt-2 text-sm">hello@nusratzari.com</p>
              </div>

              <div>
                <p className="text-xs tracking-widest text-[#9B7950]">
                  OUR LOCATION
                </p>
                <p className="mt-2 text-sm">Johar Town, Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          {/* WhatsApp Contact Card */}
          <div className="flex flex-col items-center justify-center bg-white px-8 py-14 text-center shadow-sm">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              CUSTOMER SUPPORT
            </p>

            <h3 className="mt-5 font-serif text-2xl">Need Assistance?</h3>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#75685F]">
              Contact us directly on WhatsApp for product details, availability
              and order inquiries.
            </p>

            <a
              href="https://wa.me/923216519314"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 bg-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#30251F]"
            >
              CHAT ON WHATSAPP
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="border-t border-[#E5DDD3] px-6 py-16 text-center">
        <h2 className="font-serif text-2xl">
          Thank You for Choosing Nusrat Zari
        </h2>

        <Link
          href="/shop"
          className="mt-7 inline-block border border-[#49372D] px-8 py-3 text-xs tracking-widest transition hover:bg-[#49372D] hover:text-white"
        >
          EXPLORE COLLECTION
        </Link>
      </section>
    </main>
  );
}
