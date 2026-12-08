'use client';

import { useState } from 'react';

type ProductGalleryProps = {
  images?: string[];
};

const galleryViews = [
  { label: 'FRONT VIEW', color: 'bg-[#EDE6DD]' },
  { label: 'BACK VIEW', color: 'bg-[#E8DED2]' },
  { label: 'DETAIL VIEW', color: 'bg-[#E4D8CA]' },
  { label: 'FABRIC VIEW', color: 'bg-[#EFE8DF]' },
];

export default function ProductGallery({ images = [] }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(0);

  const hasImages = images.length > 0;

  return (
    <div>
      {/* Main Image */}
      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#EDE6DD]">
        {hasImages ? (
          <img
            key={images[activeImage]}
            src={images[activeImage]}
            alt={`Product view ${activeImage + 1}`}
            className="h-full w-full object-cover transition duration-500"
          />
        ) : (
          <div className="text-center">
            <p className="font-serif text-3xl tracking-widest text-[#49372D]">
              NUSRAT ZARI
            </p>

            <div className="mx-auto mt-4 h-px w-16 bg-[#9B7950]" />

            <p className="mt-4 text-[10px] tracking-[0.3em] text-[#9B7950]">
              {galleryViews[activeImage % galleryViews.length].label}
            </p>

            <p className="mt-2 text-[9px] tracking-widest text-[#8B7765]">
              COMING SOON
            </p>
          </div>
        )}
      </div>

      {/* Image Thumbnails */}
      <div className="mt-4 grid grid-cols-4 gap-3">
        {hasImages
          ? images.map((image, index) => (
              <button
                key={image}
                onClick={() => setActiveImage(index)}
                aria-label={`Show product image ${index + 1}`}
                className={`aspect-square overflow-hidden border transition ${
                  activeImage === index
                    ? 'border-2 border-[#9B7950]'
                    : 'border border-[#E8E0D6] hover:border-[#9B7950]'
                }`}
              >
                <img
                  src={image}
                  alt={`Product thumbnail ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))
          : galleryViews.map((view, index) => (
              <button
                key={view.label}
                onClick={() => setActiveImage(index)}
                aria-label={view.label}
                className={`flex aspect-square items-center justify-center transition ${
                  view.color
                } ${
                  activeImage === index
                    ? 'border-2 border-[#9B7950]'
                    : 'border border-[#E8E0D6] hover:border-[#9B7950]'
                }`}
              >
                <span className="px-1 text-center text-[8px] tracking-wider text-[#8B7765]">
                  {index + 1}
                </span>
              </button>
            ))}
      </div>
    </div>
  );
}
