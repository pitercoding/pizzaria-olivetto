"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// Thumbnail (grid), full-size image (modal) and alt text (accessibility)
const images = [
  { thumb: "/gallery/galeria1-thumb.webp", full: "/gallery/galeria1-large.webp", alt: "Ambiente interno 1" },
  { thumb: "/gallery/galeria2-thumb.webp", full: "/gallery/galeria2-large.webp", alt: "Ambiente interno 2" },
  { thumb: "/gallery/galeria3-thumb.webp", full: "/gallery/galeria3-large.webp", alt: "Mesa 1" },
  { thumb: "/gallery/galeria4-thumb.webp", full: "/gallery/galeria4-large.webp", alt: "Mesa 2" },
  { thumb: "/gallery/galeria5-thumb.webp", full: "/gallery/galeria5-large.webp", alt: "Prato 1" },
  { thumb: "/gallery/galeria6-thumb.webp", full: "/gallery/galeria6-large.webp", alt: "Forno" },
  { thumb: "/gallery/galeria7-thumb.webp", full: "/gallery/galeria7-large.webp", alt: "Prato especial 1" },
  { thumb: "/gallery/galeria8-thumb.webp", full: "/gallery/galeria8-large.webp", alt: "Prato especial 2" },
  { thumb: "/gallery/galeria9-thumb.webp", full: "/gallery/galeria9-large.webp", alt: "Forno a lenha" },
  { thumb: "/gallery/galeria10-thumb.webp", full: "/gallery/galeria10-large.webp", alt: "Pizza vegetariana" },
];

export default function GalleryView() {
  const [currentIndex, setCurrentIndex] = useState(null);
  const isOpen = currentIndex !== null;

  const thumbRefs = useRef([]);
  const openedFromIndex = useRef(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  const openImage = (index) => {
    openedFromIndex.current = index;
    setCurrentIndex(index);
  };
  const closeImage = () => setCurrentIndex(null);

  const showPrev = () =>
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
  const showNext = () =>
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));

  // While the modal is open: keyboard shortcuts, focus trap and focus restore.
  // Only depends on `isOpen`, so it does not re-run when the image changes.
  useEffect(() => {
    if (!isOpen) return;

    const thumbs = thumbRefs.current;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setCurrentIndex(null);
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
      } else if (e.key === "Tab") {
        // Keep keyboard focus inside the dialog
        const focusable = dialogRef.current?.querySelectorAll("button");
        if (!focusable || focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      // Give focus back to the thumbnail that opened the modal
      thumbs[openedFromIndex.current]?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <Header />

      {/* Full-width banner */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 mb-10 flex items-center justify-center">
        <Image
          src="/gallery/banner-galeria.webp"
          alt="banner-galeria"
          fill
          className="object-cover object-center rounded-lg"
          preload
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white text-center px-4">
            Galeria
          </h1>
        </div>
      </div>

      {/* Centered content */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        {/* Responsive grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <button
              type="button"
              key={img.thumb}
              ref={(el) => {
                thumbRefs.current[index] = el;
              }}
              className="relative w-full h-48 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
              onClick={() => openImage(index)}
              aria-label={`Ampliar foto: ${img.alt}`}
              aria-haspopup="dialog"
            >
              <Image
                src={img.thumb}
                alt=""
                fill
                className="object-cover rounded-lg shadow-md hover:opacity-80 transition"
              />
            </button>
          ))}
        </div>
      </main>

      {/* Fullscreen modal */}
      {isOpen && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${images[currentIndex].alt}, foto ${currentIndex + 1} de ${images.length}`}
          className="fixed inset-0 bg-black/90 flex justify-center items-center z-50"
        >
          <button
            type="button"
            ref={closeButtonRef}
            onClick={closeImage}
            aria-label="Fechar galeria ampliada"
            className="absolute top-3 right-3 flex h-12 w-12 items-center justify-center text-white text-3xl font-bold"
          >
            <span aria-hidden="true">✕</span>
          </button>

          {/* Enlarged image */}
          <div className="relative max-w-4xl w-full flex justify-center">
            <Image
              src={images[currentIndex].full}
              alt={images[currentIndex].alt}
              width={1200}
              height={800}
              className="rounded-lg object-contain max-h-[80vh]"
            />
          </div>

          {/* Navigation buttons */}
          <button
            type="button"
            onClick={showPrev}
            aria-label="Foto anterior"
            className="absolute left-3 sm:left-6 flex h-12 w-12 items-center justify-center text-white text-4xl font-bold bg-black/40 rounded-full hover:bg-black/70"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Próxima foto"
            className="absolute right-3 sm:right-6 flex h-12 w-12 items-center justify-center text-white text-4xl font-bold bg-black/40 rounded-full hover:bg-black/70"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}
