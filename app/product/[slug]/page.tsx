import Link from 'next/link';
import { getProductBySlug } from '../../data/products';
import ProductGallery from './ProductGallery';
import { notFound } from 'next/navigation';

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryName = {
    dresses: 'UNSTITCHED DRESS',
    abayas: 'STITCHED ABAYA',
    stoles: 'STOLE COLLECTION',
  }[product.category];

  const displayPrice = product.salePrice ?? product.price;

  const whatsappMessage = `Assalam-o-Alaikum! I am interested in this product:

Product: ${product.name}
Product Code: ${product.code}
Price: PKR ${displayPrice}

Please share availability and ordering details.`;

  return (
    <main className="min-h-screen bg-[#FAF8F4] px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-10 text-xs tracking-widest text-[#9B7950]">
          <Link href="/">HOME</Link>
          <span className="mx-3">/</span>
          <Link href="/shop">SHOP</Link>
          <span className="mx-3">/</span>
          <span>{product.name.toUpperCase()}</span>
        </div>

        {/* Product Layout */}
        <div className="grid gap-12 md:grid-cols-2">
          {/* Product Gallery */}
          <ProductGallery images={product.images} />

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              NUSRAT ZARI COLLECTION
            </p>

            <p className="mt-5 text-[10px] tracking-[0.25em] text-[#9B7950]">
              {categoryName}
            </p>

            <h1 className="mt-3 font-serif text-4xl text-[#30251F] md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-xs tracking-widest text-[#75685F]">
              PRODUCT CODE: {product.code}
            </p>

            {/* Price */}
            <div className="mt-7 border-y border-[#E8E0D6] py-6">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-serif text-3xl text-[#49372D]">
                  PKR {displayPrice.toLocaleString('en-PK')}
                </p>

                {product.salePrice && (
                  <p className="text-sm text-[#9B7950] line-through">
                    PKR {product.price.toLocaleString('en-PK')}
                  </p>
                )}
              </div>

              <p className="mt-3 text-sm text-[#75685F]">
                Contact us for ordering and delivery information.
              </p>
            </div>

            {/* Product Details */}
            <div className="mt-8">
              <h2 className="font-serif text-2xl text-[#49372D]">
                Product Details
              </h2>

              <div className="mt-5 space-y-4 border-b border-[#E8E0D6] pb-6">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#8B7765]">Category</span>
                  <span className="text-right text-[#49372D]">
                    {categoryName}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#8B7765]">Product Code</span>
                  <span className="text-[#49372D]">{product.code}</span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-[#8B7765]">Fabric</span>
                  <span className="text-right text-[#49372D]">
                    {product.fabric}
                  </span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {product.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-start gap-3 text-sm text-[#75685F]"
                  >
                    <span className="text-[#9B7950]">✦</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mt-8">
              <h2 className="font-serif text-2xl text-[#49372D]">
                Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-[#75685F]">
                {product.description}
              </p>
            </div>

            {/* Availability */}
            <div className="mt-8 flex items-center gap-3">
              <span className="text-sm text-[#75685F]">Availability:</span>

              <span
                className={`border px-4 py-2 text-[10px] tracking-widest ${
                  product.inStock
                    ? 'border-[#D8C8B3] text-[#786044]'
                    : 'border-[#E8D5D0] text-[#A15C50]'
                }`}
              >
                {product.inStock ? 'IN STOCK' : 'UNAVAILABLE'}
              </span>
            </div>

            {/* WhatsApp Order */}
            {product.inStock && (
              <a
                href={`https://wa.me/923XXXXXXXXX?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-block bg-[#49372D] px-10 py-5 text-center text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#70533E]"
              >
                ORDER ON WHATSAPP
              </a>
            )}

            <Link
              href="/shop"
              className="mt-6 text-center text-xs tracking-widest text-[#9B7950] underline underline-offset-4"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
