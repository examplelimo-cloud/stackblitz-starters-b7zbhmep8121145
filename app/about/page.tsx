import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Hero Section */}
      <section className="bg-[#49372D] px-6 py-24 text-center text-white">
        <p className="text-xs tracking-[0.35em] text-[#D8B98C]">OUR STORY</p>

        <h1 className="mt-5 font-serif text-4xl md:text-6xl">
          About Nusrat Zari
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#E5DCD4]">
          Discover timeless elegance, graceful designs and the beauty of
          traditional fashion.
        </p>
      </section>

      {/* Brand Story */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div className="flex aspect-[4/5] items-center justify-center bg-[#EDE6DD]">
          <div className="text-center">
            <p className="font-serif text-3xl tracking-widest text-[#49372D]">
              NUSRAT ZARI
            </p>
            <div className="mx-auto my-5 h-px w-16 bg-[#9B7950]" />
            <p className="text-xs tracking-[0.3em] text-[#8B7765]">
              ELEGANCE IN EVERY DETAIL
            </p>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">WHO WE ARE</p>

          <h2 className="mt-5 font-serif text-3xl leading-snug md:text-4xl">
            A Journey of Elegance and Style
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#75685F]">
            Nusrat Zari is a fashion brand dedicated to bringing elegance and
            beauty into everyday dressing.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#75685F]">
            Our collection includes beautiful unstitched dresses, graceful
            stitched abayas and elegant stoles, selected for women who
            appreciate timeless style.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#75685F]">
            We believe every outfit should make you feel confident, comfortable
            and special.
          </p>
        </div>
      </section>

      {/* Our Promise */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">OUR PROMISE</p>

          <h2 className="mt-4 font-serif text-3xl">What Makes Us Special</h2>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <div>
              <h3 className="font-serif text-xl">Elegant Designs</h3>
              <p className="mt-4 text-sm leading-7 text-[#75685F]">
                Styles that celebrate grace, beauty and timeless fashion.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl">Carefully Selected</h3>
              <p className="mt-4 text-sm leading-7 text-[#75685F]">
                Collections chosen with attention to design and detail.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl">Customer Care</h3>
              <p className="mt-4 text-sm leading-7 text-[#75685F]">
                We value every customer and aim to make shopping simple.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Collection */}
      <section className="px-6 py-20 text-center">
        <p className="text-xs tracking-[0.3em] text-[#9B7950]">
          DISCOVER YOUR STYLE
        </p>

        <h2 className="mt-4 font-serif text-3xl">Explore Our Collection</h2>

        <Link
          href="/shop"
          className="mt-8 inline-block bg-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#30251F]"
        >
          SHOP COLLECTION
        </Link>
      </section>
    </main>
  );
}
