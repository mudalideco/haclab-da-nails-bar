"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
    alt: "Elegant red manicure with gold accents",
    width: 600,
    height: 800,
  },
  {
    src: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600&q=80",
    alt: "French tip nail art design",
    width: 600,
    height: 600,
  },
  {
    src: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=600&q=80",
    alt: "Gel polish application",
    width: 600,
    height: 750,
  },
  {
    src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    alt: "Salon interior and nail station",
    width: 600,
    height: 450,
  },
  {
    src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
    alt: "Pedicure treatment",
    width: 600,
    height: 900,
  },
  {
    src: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
    alt: "Nail art detail with gems",
    width: 600,
    height: 700,
  },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".gallery-item"), {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const openLightbox = (index: number) => {
    setPhotoIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Gallery
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Our Masterpieces
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            A glimpse into the artistry and precision that defines Da Nails Bar.
            Every design tells a story.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 sm:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map((img, index) => (
            <button
              key={index}
              className="gallery-item relative group overflow-hidden rounded-xl break-inside-avoid w-full cursor-pointer"
              onClick={() => openLightbox(index)}
              aria-label={`View ${img.alt}`}
            >
              <div
                className="w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${img.src})`,
                  aspectRatio: `${img.width}/${img.height}`,
                }}
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                }}
              >
                <span className="text-white text-sm font-medium px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm">
                  View
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Simple Lightbox overlay */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 backdrop-blur-md"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white text-3xl z-10"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
            >
              ✕
            </button>
            <button
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl z-10"
              onClick={(e) => {
                e.stopPropagation();
                setPhotoIndex(
                  (photoIndex - 1 + GALLERY_IMAGES.length) %
                    GALLERY_IMAGES.length
                );
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
            <div
              className="max-w-3xl max-h-[85vh] w-full mx-4 aspect-auto bg-contain bg-center bg-no-repeat rounded-2xl"
              style={{
                backgroundImage: `url(${GALLERY_IMAGES[photoIndex].src})`,
              }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-2xl z-10"
              onClick={(e) => {
                e.stopPropagation();
                setPhotoIndex(
                  (photoIndex + 1) % GALLERY_IMAGES.length
                );
              }}
              aria-label="Next image"
            >
              ›
            </button>
            <p className="absolute bottom-6 text-white/60 text-sm">
              {photoIndex + 1} / {GALLERY_IMAGES.length}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
