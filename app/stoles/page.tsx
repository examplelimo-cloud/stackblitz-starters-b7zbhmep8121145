import Image from 'next/image';
import Link from 'next/link';
import { getProductsByCategory } from '../data/products';

export default function StolesPage() {
  const stoles = getProductsByCategory('stoles');

  return (
    <main className="min-h-screen bg-[#FAF8F4] px-6 py-20">
      {/* Page Heading */}
      <section className="mx-auto max-w-7xl text-center">
        <p className="text-xs tracking-[0.3em] text-[#9B7950]">
          NUSRAT ZARI COLLECTION
        </p>

        <h1 className="mt-5 font-serif text-4xl text-[#30251F] md:text-6xl">
          Elegant Stoles
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#75685F]">
          Complete your look with beautiful stoles, featuring elegant colours
          and versatile styles.
        </p>
      </section>

      {/* Collection Information */}
      <section className="mx-auto mt-16 max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8E0D6] pb-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl text-[#49372D]">
              Our Stole Collection
            </h2>

            <p className="mt-2 text-sm text-[#75685F]">
              Explore our beautiful stole selection.
            </p>
          </div>

          <Link
            href="/shop"
            className="text-xs tracking-widest text-[#9B7950] underline underline-offset-4"
          >
            BACK TO SHOP
          </Link>
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stoles.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group block"
            >
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD] transition duration-500 group-hover:bg-[#E5DACE]">
                {product.images?.[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-center">
                    <p className="font-serif text-2xl tracking-widest text-[#49372D]">
                      NUSRAT ZARI
                    </p>
                    <div className="mx-auto mt-3 h-px w-12 bg-[#9B7950]" />
                    <p className="mt-3 text-[10px] tracking-[0.3em] text-[#9B7950]">
                      COMING SOON
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 text-center">
                <p className="text-[10px] tracking-[0.2em] text-[#9B7950]">
                  STOLE COLLECTION
                </p>

                <h3 className="mt-3 font-serif text-xl text-[#30251F]">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm text-[#75685F]">{product.code}</p>

                <p className="mt-3 text-sm text-[#49372D]">
                  PKR {(product.salePrice ?? product.price).toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
