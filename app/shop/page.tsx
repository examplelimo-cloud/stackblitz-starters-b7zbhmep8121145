import Image from 'next/image';
import { getProductsByCategory } from '../data/products';

export default function ShopPage() {
  const dresses = getProductsByCategory('dresses');
  const abayas = getProductsByCategory('abayas');
  const stoles = getProductsByCategory('stoles');

  return (
    <main className="min-h-screen bg-[#FAF8F4] px-6 py-20">
      {/* Shop Header */}
      <section className="mx-auto max-w-7xl text-center">
        <p className="text-xs tracking-[0.3em] text-[#9B7950]">
          NUSRAT ZARI COLLECTION
        </p>

        <h1 className="mt-5 font-serif text-4xl text-[#30251F] md:text-6xl">
          Discover Our Collection
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#75685F]">
          Explore elegant dresses, graceful abayas and beautiful stoles,
          carefully selected for your style.
        </p>
      </section>

      {/* Category Navigation */}
      <section className="mx-auto mt-16 max-w-7xl">
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#dresses"
            className="border border-[#49372D] bg-[#49372D] px-8 py-3 text-xs tracking-widest text-white"
          >
            ALL COLLECTION
          </a>
          <a
            href="/dresses"
            className="border border-[#D8C6AE] px-8 py-3 text-xs tracking-widest text-[#49372D] transition hover:bg-[#49372D] hover:text-white"
          >
            DRESSES
          </a>
          <a
            href="/abayas"
            className="border border-[#D8C6AE] px-8 py-3 text-xs tracking-widest text-[#49372D] transition hover:bg-[#49372D] hover:text-white"
          >
            ABAYAS
          </a>
          <a
            href="/stoles"
            className="border border-[#D8C6AE] px-8 py-3 text-xs tracking-widest text-[#49372D] transition hover:bg-[#49372D] hover:text-white"
          >
            STOLES
          </a>
        </div>
      </section>

      {/* Dresses */}
      <section id="dresses" className="mt-20">
        <div className="mb-8">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            OUR COLLECTION
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#30251F]">
            Ladies Dresses
          </h2>
          <p className="mt-3 text-sm text-[#75685F]">
            Elegant unstitched styles for every occasion.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dresses.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.slug}`}
              className="group bg-white p-6 text-center"
            >
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD]">
                {product.images[0] ? (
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
              <p className="mt-5 font-serif text-xl text-[#49372D]">
                {product.name}
              </p>
              <p className="mt-2 text-xs text-[#9B7950]">{product.code}</p>
              <p className="mt-3 text-sm text-[#75685F]">
                PKR{' '}
                {(product.salePrice ?? product.price).toLocaleString('en-PK')}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Abayas */}
      <section id="abayas" className="mt-24">
        <div className="mb-8">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            GRACEFUL STYLE
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#30251F]">
            Stitched Abayas
          </h2>
          <p className="mt-3 text-sm text-[#75685F]">
            Timeless elegance and modest fashion.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {abayas.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.slug}`}
              className="group bg-white p-6 text-center"
            >
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD]">
                {product.images[0] ? (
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
              <p className="mt-5 font-serif text-xl text-[#49372D]">
                {product.name}
              </p>
              <p className="mt-2 text-xs text-[#9B7950]">{product.code}</p>
              <p className="mt-3 text-sm text-[#75685F]">
                PKR{' '}
                {(product.salePrice ?? product.price).toLocaleString('en-PK')}
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Stoles */}
      <section id="stoles" className="mt-24">
        <div className="mb-8">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            FINISH YOUR LOOK
          </p>
          <h2 className="mt-3 font-serif text-3xl text-[#30251F]">
            Elegant Stoles
          </h2>
          <p className="mt-3 text-sm text-[#75685F]">
            Beautiful accessories to complement your style.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stoles.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.slug}`}
              className="group bg-white p-6 text-center"
            >
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD]">
                {product.images[0] ? (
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
              <p className="mt-5 font-serif text-xl text-[#49372D]">
                {product.name}
              </p>
              <p className="mt-2 text-xs text-[#9B7950]">{product.code}</p>
              <p className="mt-3 text-sm text-[#75685F]">
                PKR{' '}
                {(product.salePrice ?? product.price).toLocaleString('en-PK')}
              </p>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
