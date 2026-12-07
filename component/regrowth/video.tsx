"use client";

import Image from "next/image";
import { useState } from "react";

const resultImages = Array.from({ length: 19 }, (_, index) => ({
  src: `/sivakasi-2/bfaf-${index + 1}.jpeg`,
  alt: `Hair treatment result ${index + 1}`,
}));

export default function ImageGridCarousel() {
  const seamlessImages = [...resultImages, ...resultImages];
  const [isHolding, setIsHolding] = useState(false);

  return (
    <section className="overflow-hidden bg-[#fff7f7] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 text-center sm:mb-9">
          <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
            Real <span className="text-[#e82625]">Results!</span>
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base md:text-lg">
            Witness the transformation with our proven hair treatments
          </p>
        </div>

        <div
          className="result-carousel-mask"
          aria-label="Hair treatment result gallery"
          onPointerDown={() => setIsHolding(true)}
          onPointerUp={() => setIsHolding(false)}
          onPointerCancel={() => setIsHolding(false)}
          onPointerLeave={() => setIsHolding(false)}
        >
          <div className={`result-carousel-track ${isHolding ? "is-holding" : ""}`}>
            {seamlessImages.map((image, index) => (
              <figure
                key={`${image.src}-${index}`}
                className="w-[78vw] max-w-[360px] shrink-0 overflow-hidden rounded-2xl border-[3px] border-[#ea2424] bg-white shadow-lg sm:w-[340px] lg:w-[370px]"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1024}
                  height={1280}
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 340px, 370px"
                  className="h-auto w-full"
                  priority={index < 3}
                />
              </figure>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .result-carousel-mask {
          mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent);
        }

        .result-carousel-track {
          display: flex;
          width: max-content;
          gap: 1rem;
          animation: scroll-results 75s linear infinite;
          will-change: transform;
        }

        .result-carousel-mask:hover .result-carousel-track {
          animation-play-state: paused;
        }

        .result-carousel-track.is-holding {
          animation-play-state: paused;
        }

        @keyframes scroll-results {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .result-carousel-track { animation: none; }
        }
      `}</style>
    </section>
  );
}
