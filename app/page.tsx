'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from './data/products';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#30251F]">
      {/* Announcement Bar */}
      <div className="bg-[#49372D] py-2 text-center text-xs tracking-widest text-white">
        WELCOME TO NUSRAT ZARI
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#E8E0D6] bg-[#FAF8F4]/95 px-6 py-5 backdrop-blur">
        <div className="relative mx-auto flex max-w-7xl items-center justify-center md:justify-center">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="absolute left-0 text-sm tracking-widest hover:text-[#9B7950] md:hidden"
          >
            {isMenuOpen ? '✕ CLOSE' : '☰ MENU'}
          </button>

          {/* Logo */}
          <a
            href="/"
            className="text-2xl font-serif font-semibold tracking-widest md:text-3xl"
          >
            NUSRAT ZARI
          </a>

          {/* Desktop Navigation */}
          <nav className="absolute left-1/2 top-full hidden -translate-x-1/2 items-center gap-8 whitespace-nowrap text-xs tracking-widest md:flex">
            <a href="/" className="transition hover:text-[#9B7950]">
              HOME
            </a>

            <a href="#featured" className="transition hover:text-[#9B7950]">
              NEW ARRIVALS
            </a>

            {/* Collections Dropdown */}
            <div className="group relative">
              <button className="flex items-center gap-2 py-3 transition hover:text-[#9B7950]">
                COLLECTIONS <span>⌄</span>
              </button>

              <div className="invisible absolute left-0 top-full z-50 min-w-48 border border-[#E8E0D6] bg-[#FAF8F4] py-3 opacity-0 shadow-lg transition duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <a
                  href="/dresses"
                  className="block px-5 py-3 transition hover:bg-[#EDE6DD] hover:text-[#9B7950]"
                >
                  DRESSES
                </a>
                <a
                  href="/abayas"
                  className="block px-5 py-3 transition hover:bg-[#EDE6DD] hover:text-[#9B7950]"
                >
                  ABAYAS
                </a>
                <a
                  href="/stoles"
                  className="block px-5 py-3 transition hover:bg-[#EDE6DD] hover:text-[#9B7950]"
                >
                  STOLES
                </a>
              </div>
            </div>

            <a href="/about" className="transition hover:text-[#9B7950]">
              ABOUT US
            </a>

            <a href="/contact" className="transition hover:text-[#9B7950]">
              CONTACT US
            </a>
          </nav>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="mx-auto mt-5 max-w-7xl border-t border-[#E8E0D6] py-6 md:hidden">
            <div className="flex flex-col items-center gap-5 text-sm tracking-widest">
              <a href="/" onClick={() => setIsMenuOpen(false)}>
                HOME
              </a>
              <a href="#featured" onClick={() => setIsMenuOpen(false)}>
                NEW ARRIVALS
              </a>

              <button
                onClick={() => setIsCollectionsOpen(!isCollectionsOpen)}
                className="flex items-center gap-2"
              >
                COLLECTIONS
                <span>{isCollectionsOpen ? '⌃' : '⌄'}</span>
              </button>

              {isCollectionsOpen && (
                <div className="flex flex-col items-center gap-4 text-xs text-[#75685F]">
                  <a href="/dresses" onClick={() => setIsMenuOpen(false)}>
                    DRESSES
                  </a>
                  <a href="/abayas" onClick={() => setIsMenuOpen(false)}>
                    ABAYAS
                  </a>
                  <a href="/stoles" onClick={() => setIsMenuOpen(false)}>
                    STOLES
                  </a>
                </div>
              )}

              <a href="/about" onClick={() => setIsMenuOpen(false)}>
                ABOUT US
              </a>
              <a href="/contact" onClick={() => setIsMenuOpen(false)}>
                CONTACT US
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="space-y-6">
          <p className="text-xs tracking-[0.35em] text-[#9B7950]">
            ELEGANCE IN EVERY THREAD
          </p>

          <h2 className="font-serif text-5xl leading-tight md:text-7xl">
            Timeless Style.
            <br />
            Beautiful You.
          </h2>

          <p className="max-w-md text-base leading-8 text-[#75685F]">
            Discover our carefully selected collection of elegant Pakistani
            dresses, abayas and stoles.
          </p>

          <a
            href="#featured"
            className="inline-block bg-[#49372D] px-9 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#70533E]"
          >
            EXPLORE COLLECTION
          </a>
        </div>

        <div className="flex min-h-[380px] items-center justify-center bg-[#E9E0D5] p-8 md:min-h-[500px]">
          <div className="text-center">
            <p className="font-serif text-3xl text-[#76614F]">NUSRAT ZARI</p>
            <p className="mt-3 text-xs tracking-[0.3em] text-[#927D69]">
              YOUR STYLE, YOUR ELEGANCE
            </p>
            <p className="mt-8 text-sm text-[#927D69]">
              Collection Image Coming Soon
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="shop" className="bg-white px-6 py-16 md:py-20">
        {/* <section id="shop" className="px-6 py-20"> */}
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              EXPLORE OUR COLLECTION
            </p>
            <h2 className="mt-4 font-serif text-4xl">Shop By Category</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="bg-[#F3EEE8] p-10 text-center">
              <h3 className="font-serif text-2xl">Ladies Dresses</h3>
              <p className="mt-3 text-sm text-[#75685F]">
                Unstitched Collection
              </p>
              <a
                href="#featured"
                className="mt-6 inline-block text-xs tracking-widest underline"
              >
                EXPLORE
              </a>
            </div>

            <div className="bg-[#EEE8E1] p-10 text-center">
              <h3 className="font-serif text-2xl">Abayas</h3>
              <p className="mt-3 text-sm text-[#75685F]">Stitched Collection</p>
              <a
                href="#featured"
                className="mt-6 inline-block text-xs tracking-widest underline"
              >
                EXPLORE
              </a>
            </div>

            <div className="bg-[#F3EEE8] p-10 text-center">
              <h3 className="font-serif text-2xl">Stoles</h3>
              <p className="mt-3 text-sm text-[#75685F]">Elegant Accessories</p>
              <a
                href="#featured"
                className="mt-6 inline-block text-xs tracking-widest underline"
              >
                EXPLORE
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      {/* <section className="bg-[#FAF8F4] px-6 py-20"> */}
      <section id="featured" className="bg-[#FAF8F4] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              HANDPICKED FOR YOU
            </p>
            <h2 className="mt-4 font-serif text-4xl">Featured Collection</h2>
            <p className="mt-4 text-sm text-[#75685F]">
              Discover elegant styles for every occasion.
            </p>
          </div>
          {/* <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: 'Elegant Printed Dress',
                category: 'Unstitched Dress',
                price: 'Coming Soon',
              },
              {
                name: 'Classic Elegant Abaya',
                category: 'Stitched Abaya',
                price: 'Coming Soon',
              },
              {
                name: 'Multicolor Premium Stole',
                category: 'Stole Collection',
                price: 'Coming Soon',
              },
            ].map((product, index) => (
              <div key={index} className="group">
                <div className="flex aspect-[3/4] items-center justify-center bg-[#EDE6DD]">
                  <span className="font-serif text-lg text-[#8B7765]">
                    Product Image
                  </span>
                </div>

                <div className="mt-5 text-center">
                  <p className="text-xs tracking-widest text-[#9B7950]">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl">{product.name}</h3>
                  <p className="mt-2 text-sm text-[#75685F]">{product.price}</p>

                  <a
                    href="#contact"
                    className="mt-4 inline-block border border-[#49372D] px-6 py-3 text-xs tracking-widest transition hover:bg-[#49372D] hover:text-white"
                  >
                    VIEW DETAILS
                  </a>
                </div>
              </div>
            ))}
          </div> */}

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {products
              .filter((product) => product.featured)
              .map((product) => {
                const categoryLabel = {
                  dresses: 'UNSTITCHED DRESS',
                  abayas: 'STITCHED ABAYA',
                  stoles: 'STOLE COLLECTION',
                }[product.category];

                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group block transition duration-300 hover:-translate-y-2"
                  >
                    <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD] transition duration-500 group-hover:bg-[#E5DACE] group-hover:scale-[1.02]">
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
                          <p className="font-serif text-lg tracking-widest text-[#49372D]">
                            NUSRAT ZARI
                          </p>
                          <div className="mx-auto my-4 h-px w-12 bg-[#9B7950]" />
                          <p className="text-[10px] tracking-[0.3em] text-[#8B7765]">
                            COMING SOON
                          </p>
                        </div>
                      )}

                      <span className="absolute left-4 top-4 bg-white px-4 py-2 text-[10px] tracking-widest text-[#49372D]">
                        FEATURED
                      </span>
                    </div>

                    <div className="mt-6 text-center">
                      <p className="text-[10px] tracking-[0.2em] text-[#9B7950]">
                        {categoryLabel}
                      </p>

                      <h3 className="mt-3 font-serif text-xl text-[#30251F]">
                        {product.name}
                      </h3>

                      <p className="mt-3 text-sm text-[#75685F]">
                        PKR{' '}
                        {(product.salePrice ?? product.price).toLocaleString(
                          'en-PK'
                        )}
                      </p>

                      <span className="mt-5 inline-block border border-[#49372D] px-8 py-3 text-[10px] tracking-[0.2em] transition duration-300 group-hover:bg-[#49372D] group-hover:text-white">
                        VIEW DETAILS
                      </span>
                    </div>
                  </Link>
                );
              })}
          </div>

          <div className="mt-16 text-center">
            <a
              href="/shop"
              className="inline-block border border-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-[#49372D] transition duration-300 hover:bg-[#49372D] hover:text-white"
            >
              VIEW ALL COLLECTION
            </a>
          </div>
        </div>
      </section>

      {/* About Nusrat Zari */}
      {/* <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div className="flex min-h-[350px] items-center justify-center bg-[#EDE6DD] p-10">
            <div className="text-center">
              <p className="font-serif text-4xl tracking-widest text-[#49372D]">
                NUSRAT ZARI
              </p>
              <p className="mt-4 text-xs tracking-[0.3em] text-[#9B7950]">
                ELEGANCE IN EVERY THREAD
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">OUR BRAND</p>

            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Style That Speaks Elegance
            </h2>

            <p className="mt-6 leading-8 text-[#75685F]">
              At Nusrat Zari, we bring together elegant Pakistani fashion with
              carefully selected styles for women. Explore our collection of
              unstitched dresses, stitched abayas and beautiful stoles.
            </p>

            <p className="mt-4 leading-8 text-[#75685F]">
              Discover styles that complement your personality and make every
              occasion special.
            </p>

            <a
              href="#shop"
              className="mt-8 inline-block border border-[#49372D] px-8 py-4 text-xs tracking-widest transition hover:bg-[#49372D] hover:text-white"
            >
              DISCOVER OUR COLLECTION
            </a>
          </div>
        </div>
      </section> */}

      {/* About Nusrat Zari */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div className="group relative flex min-h-[400px] items-center justify-center overflow-hidden bg-[#F3EEE8] p-10">
            <div className="absolute inset-5 border border-[#D8C6AE] transition duration-500 group-hover:inset-7"></div>

            <div className="relative text-center">
              <p className="font-serif text-4xl tracking-[0.15em] text-[#49372D] md:text-5xl">
                NUSRAT ZARI
              </p>

              <div className="mx-auto mt-6 h-px w-20 bg-[#B49570]"></div>

              <p className="mt-6 text-[10px] tracking-[0.35em] text-[#9B7950]">
                ELEGANCE IN EVERY THREAD
              </p>
            </div>
          </div>

          <div className="md:pl-4">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              OUR BRAND STORY
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#30251F] md:text-5xl">
              Discover the Beauty of Timeless Elegance
            </h2>

            <p className="mt-7 text-sm leading-8 text-[#75685F]">
              At Nusrat Zari, we believe that every woman deserves to feel
              confident and elegant. Our collection brings together beautiful
              Pakistani fashion and carefully selected styles.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#75685F]">
              From elegant unstitched dresses to graceful stitched abayas and
              beautiful stoles, discover styles that make every occasion
              special.
            </p>

            <a
              href="#shop"
              className="mt-9 inline-block border border-[#49372D] px-9 py-4 text-[10px] tracking-[0.2em] text-[#49372D] transition duration-300 hover:bg-[#49372D] hover:text-white"
            >
              DISCOVER OUR COLLECTION
            </a>
          </div>
        </div>
      </section>

      {/* Brand Highlights */}
      {/* <section className="border-y border-[#E8E0D6] bg-[#FAF8F4] px-6 py-14"> */}
      <section className="mb-16 border-y border-[#E8E0D6] bg-[#FAF8F4] px-6 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 text-center md:grid-cols-3">
          <div>
            <div className="text-3xl text-[#9B7950]">✧</div>
            <h3 className="mt-4 font-serif text-xl text-[#49372D]">
              Carefully Selected
            </h3>
            <p className="mt-3 text-sm text-[#75685F]">
              Styles selected with attention to detail.
            </p>
          </div>

          <div>
            <div className="text-3xl text-[#9B7950]">◇</div>
            <h3 className="mt-4 font-serif text-xl text-[#49372D]">
              Elegant Collections
            </h3>
            <p className="mt-3 text-sm text-[#75685F]">
              Discover beautiful styles for every occasion.
            </p>
          </div>

          <div>
            <div className="text-3xl text-[#9B7950]">♡</div>
            <h3 className="mt-4 font-serif text-xl text-[#49372D]">
              Personal Assistance
            </h3>
            <p className="mt-3 text-sm text-[#75685F]">
              We are here to help with your orders.
            </p>
          </div>
        </div>
      </section>

      {/* WhatsApp Order Section */}
      <section className="bg-[#F3EEE8] px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            WE ARE HERE TO HELP
          </p>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            Need Help Choosing?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#75685F]">
            Have questions about our dresses, abayas or stoles? Contact us on
            WhatsApp for product details and order assistance.
          </p>

          <a
            href="https://wa.me/923XXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block bg-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#70533E]"
          >
            CONTACT US ON WHATSAPP
          </a>

          <p className="mt-4 text-xs text-[#8B7765]">
            Personal assistance for your orders.
          </p>
        </div>
      </section>

      {/* Delivery & Exchange Section */}
      {/* <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              SHOP WITH CONFIDENCE
            </p>
            <h2 className="mt-4 font-serif text-4xl">Delivery & Exchange</h2>
          </div>

          <div className="grid gap-10 text-center md:grid-cols-3">
            <div className="p-6">
              <h3 className="font-serif text-2xl">Delivery</h3>
              <p className="mt-4 leading-7 text-[#75685F]">
                Delivery details and estimated timelines will be confirmed when
                your order is placed.
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-serif text-2xl">Order Confirmation</h3>
              <p className="mt-4 leading-7 text-[#75685F]">
                Product availability, final price and delivery charges will be
                confirmed before dispatch.
              </p>
            </div>

            <div className="p-6">
              <h3 className="font-serif text-2xl">Exchange Policy</h3>
              <p className="mt-4 leading-7 text-[#75685F]">
                Please contact our team for exchange information before placing
                your order.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Delivery & Exchange Section */}
      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs tracking-[0.3em] text-[#9B7950]">
              SHOP WITH CONFIDENCE
            </p>

            <h2 className="mt-5 font-serif text-4xl text-[#30251F] md:text-5xl">
              Delivery & Exchange
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#75685F]">
              Everything you need to know before placing your order with Nusrat
              Zari.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="border border-[#E8E0D6] bg-[#FAF8F4] p-9 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg">
              <div className="text-3xl text-[#9B7950]">✧</div>

              <h3 className="mt-5 font-serif text-2xl text-[#49372D]">
                Delivery Information
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#75685F]">
                Delivery details and estimated timelines will be confirmed when
                your order is placed.
              </p>
            </div>

            <div className="border border-[#E8E0D6] bg-[#FAF8F4] p-9 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg">
              <div className="text-3xl text-[#9B7950]">◇</div>

              <h3 className="mt-5 font-serif text-2xl text-[#49372D]">
                Order Confirmation
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#75685F]">
                Product availability, final price and delivery charges will be
                confirmed before dispatch.
              </p>
            </div>

            <div className="border border-[#E8E0D6] bg-[#FAF8F4] p-9 text-center transition duration-300 hover:-translate-y-2 hover:shadow-lg">
              <div className="text-3xl text-[#9B7950]">♡</div>

              <h3 className="mt-5 font-serif text-2xl text-[#49372D]">
                Exchange Policy
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#75685F]">
                Please contact our team for exchange information before placing
                your order.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      {/* <section className="bg-[#F3EEE8] px-6 py-20"> */}
      {/* <section id="contact" className="bg-[#F3EEE8] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            Contact Nusrat Zari
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#75685F]">
            We would love to hear from you. For product information,
            availability or order assistance, feel free to contact our team.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/923XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#49372D] px-9 py-4 text-xs tracking-widest text-white transition hover:bg-[#70533E]"
            >
              WHATSAPP US
            </a>

            <a
              href="#"
              className="border border-[#49372D] px-9 py-4 text-xs tracking-widest text-[#49372D] transition hover:bg-[#49372D] hover:text-white"
            >
              FOLLOW US
            </a>
          </div>

          <p className="mt-8 font-serif text-xl tracking-widest text-[#49372D]">
            NUSRAT ZARI
          </p>
        </div>
      </section> */}

      {/* Contact Us Section */}
      <section id="contact" className="bg-[#F3EEE8] px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs tracking-[0.3em] text-[#9B7950]">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h2 className="mt-5 font-serif text-4xl text-[#30251F] md:text-5xl">
            Get In Touch
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#75685F]">
            Have questions about our collection? Need help choosing the right
            style? Our team is here to assist you with product details and order
            enquiries.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/923XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#70533E]"
            >
              CHAT ON WHATSAPP
            </a>

            <a
              href="#"
              className="border border-[#49372D] px-10 py-4 text-xs tracking-[0.2em] text-[#49372D] transition duration-300 hover:bg-[#49372D] hover:text-white"
            >
              FOLLOW OUR JOURNEY
            </a>
          </div>

          <div className="mx-auto mt-14 h-px max-w-xs bg-[#D8C6AE]"></div>

          <p className="mt-8 font-serif text-2xl tracking-[0.2em] text-[#49372D]">
            NUSRAT ZARI
          </p>

          <p className="mt-3 text-[10px] tracking-[0.3em] text-[#9B7950]">
            ELEGANCE IN EVERY THREAD
          </p>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="bg-[#30251F] px-6 py-14 text-[#FAF8F4]">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div>
            <h2 className="font-serif text-3xl tracking-widest">NUSRAT ZARI</h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-[#D5C9BC]">
              Elegant Pakistani fashion for women. Discover beautiful dresses,
              abayas and stoles at Nusrat Zari.
            </p>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] text-[#C6A77D]">
              QUICK LINKS
            </h3>
            <div className="mt-5 flex flex-col gap-4 text-sm text-[#D5C9BC]">
              <a href="/" className="hover:text-white">
                Home
              </a>
              <a href="#shop" className="hover:text-white">
                Shop
              </a>
              <a href="#shop" className="hover:text-white">
                Dresses
              </a>
              <a href="#shop" className="hover:text-white">
                Abayas
              </a>
              <a href="#shop" className="hover:text-white">
                Stoles
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.2em] text-[#C6A77D]">
              CUSTOMER CARE
            </h3>
            <div className="mt-5 flex flex-col gap-4 text-sm text-[#D5C9BC]">
              <a href="#" className="hover:text-white">
                About Us
              </a>
              <a href="#" className="hover:text-white">
                Delivery & Exchange
              </a>
              <a href="#" className="hover:text-white">
                Contact Us
              </a>
              <a href="#" className="hover:text-white">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-[#66574C] pt-6 text-center">
          <p className="text-xs tracking-wider text-[#C9BCAF]">
            © 2026 NUSRAT ZARI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer> */}

      {/* Footer */}
      <footer className="bg-[#30251F] px-6 py-16 text-[#FAF8F4]">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div>
            <h2 className="font-serif text-3xl tracking-[0.15em]">
              NUSRAT ZARI
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-8 text-[#D5C9BC]">
              Discover elegant Pakistani fashion for women. Explore our
              carefully selected collection of unstitched dresses, stitched
              abayas and beautiful stoles.
            </p>

            <p className="mt-6 text-[10px] tracking-[0.25em] text-[#C6A77D]">
              ELEGANCE IN EVERY THREAD
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs tracking-[0.2em] text-[#C6A77D]">
              QUICK LINKS
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-[#D5C9BC]">
              <a href="/" className="transition hover:text-white">
                Home
              </a>
              <a href="#shop" className="transition hover:text-white">
                Shop By Category
              </a>
              <a href="#featured" className="transition hover:text-white">
                Featured Collection
              </a>
              <a href="/contact" className="transition hover:text-white">
                Contact Us
              </a>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs tracking-[0.2em] text-[#C6A77D]">
              CUSTOMER CARE
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-[#D5C9BC]">
              <a href="/about" className="transition hover:text-white">
                About Us
              </a>
              <a href="/delivery" className="transition hover:text-white">
                Delivery & Exchange
              </a>
              <a
                href="https://wa.me/923216519314"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                WhatsApp Support
              </a>
              <a href="/privacy" className="transition hover:text-white">
                Privacy Policy
              </a>
              <a href="/terms" className="transition hover:text-white">
                Terms & Conditions
              </a>
            </div>
          </div>

          {/* Follow Us & Contact Information */}
          <div>
            <h3 className="text-xs tracking-[0.2em] text-[#C6A77D]">
              FOLLOW US
            </h3>

            {/* Social Icons - One Row */}
            <div className="mt-6 flex items-center gap-5">
              <a
                href="https://www.instagram.com/nusratzari/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-[#C6A77D] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-6 w-6"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1" fill="currentColor" />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@nusratzari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-[#C6A77D] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                >
                  <path d="M19.6 7.2a5.8 5.8 0 0 1-3.5-1.2v8.1a6.1 6.1 0 1 1-5.3-6v3.2a2.9 2.9 0 1 0 2.1 2.8V2h3.2a5.7 5.7 0 0 0 3.5 3.6v1.6Z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/nusratzari"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-[#C6A77D] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                >
                  <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13H10v8h3.5Z" />
                </svg>
              </a>
            </div>

            {/* Location */}
            <div className="mt-7 flex items-center gap-3 text-sm text-[#D5C9BC]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-5 w-5 shrink-0"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              Johar Town, Lahore
            </div>

            {/* Contact */}
            <div className="mt-4 flex items-center gap-3 text-sm text-[#D5C9BC]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-5 w-5 shrink-0"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
              </svg>
              +92 321-651-9314
            </div>

            {/* Email */}
            <div className="mt-4 flex items-center gap-3 text-sm text-[#D5C9BC]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-5 w-5 shrink-0"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              hello@nusratzari.com
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-14 max-w-7xl border-t border-[#66574C] pt-7 text-center">
          <p className="text-xs tracking-wider text-[#C9BCAF]">
            © 2026 NUSRAT ZARI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </main>
  );
}
