"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const PHOTOS = [
  { src: "/Recursos/fotosNOVIOS/IMG_2362.jpg", alt: "Magdalena y Raúl" },
  { src: "/Recursos/fotosNOVIOS/IMG_2092.jpg", alt: "Magdalena y Raúl" },
  { src: "/Recursos/fotosNOVIOS/IMG_2298.jpg", alt: "Magdalena y Raúl" },
  { src: "/Recursos/fotosNOVIOS/IMG_1910.jpg", alt: "Magdalena y Raúl" },
];

export default function PhotoGallery() {
  const listRef     = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const imgRef      = useRef<HTMLDivElement>(null);

  // null = cerrado, número = índice activo
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // ── Estado de zoom con pinch ──────────────────────────────────────────────
  const scaleRef    = useRef(1);
  const originRef   = useRef({ x: 0, y: 0 });
  const touchStartRef = useRef<{ dist: number; scale: number } | null>(null);

  // ── Helpers de navegación ─────────────────────────────────────────────────
  const goTo = useCallback((index: number) => {
    const next = (index + PHOTOS.length) % PHOTOS.length;
    // Reset zoom al cambiar foto
    scaleRef.current = 1;
    if (imgRef.current) {
      gsap.set(imgRef.current, { scale: 1, x: 0, y: 0 });
    }
    setActiveIndex(next);
  }, []);

  const goPrev = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const goNext = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  // ── Swipe táctil ─────────────────────────────────────────────────────────
  const touchXRef = useRef<number | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchXRef.current = e.touches[0].clientX;
    }
    // Pinch inicio
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchStartRef.current = {
        dist: Math.sqrt(dx * dx + dy * dy),
        scale: scaleRef.current,
      };
      originRef.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
      };
    }
  };

  const onTouchMove = (e: React.TouchEvent) => {
    // Pinch zoom
    if (e.touches.length === 2 && touchStartRef.current && imgRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const newScale = Math.min(4, Math.max(1, touchStartRef.current.scale * (dist / touchStartRef.current.dist)));
      scaleRef.current = newScale;
      gsap.set(imgRef.current, { scale: newScale });
    }
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    touchStartRef.current = null;
    if (e.changedTouches.length === 1 && touchXRef.current !== null && activeIndex !== null) {
      const delta = touchXRef.current - e.changedTouches[0].clientX;
      if (Math.abs(delta) > 50 && scaleRef.current <= 1) {
        if (delta > 0) goTo(activeIndex + 1);
        else goTo(activeIndex - 1);
      }
      touchXRef.current = null;
    }
  };

  // ── Doble tap para reset zoom ─────────────────────────────────────────────
  const lastTapRef = useRef(0);
  const onDoubleTap = (_e: React.TouchEvent) => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      scaleRef.current = 1;
      if (imgRef.current) gsap.to(imgRef.current, { scale: 1, x: 0, y: 0, duration: 0.3 });
    }
    lastTapRef.current = now;
  };

  // ── Animación entrada lightbox ────────────────────────────────────────────
  useEffect(() => {
    if (activeIndex !== null && imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)" }
      );
    }
  }, [activeIndex]);

  // ── Animación entrada fotos en galería ───────────────────────────────────
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!listRef.current) return;
    const items = listRef.current.querySelectorAll(".photo-item");
    items.forEach((el, i) => {
      const fromX = i % 2 === 0 ? -60 : 60;
      gsap.fromTo(
        el,
        { x: fromX, opacity: 0, scale: 0.97 },
        {
          x: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
        }
      );
    });
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <section aria-label="Galería de fotos">
      <div ref={listRef} className="flex flex-col">
        {PHOTOS.map((photo, i) => (
          <button
            key={photo.src}
            onClick={() => setActiveIndex(i)}
            className="photo-item relative w-full aspect-[3/4] overflow-hidden cursor-pointer group"
            aria-label={`Ver foto ${i + 1}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="100vw"
            />
            {i < PHOTOS.length - 1 && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-boda-gold/60 z-10" />
            )}
          </button>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {activeIndex !== null && (
        <div
          ref={lightboxRef}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center"
          onClick={() => setActiveIndex(null)}
        >
          {/* Cerrar */}
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
            aria-label="Cerrar"
            onClick={() => setActiveIndex(null)}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Contador */}
          <p className="absolute top-4 left-1/2 -translate-x-1/2 text-white/70 font-lato text-sm z-10">
            {activeIndex + 1}/{PHOTOS.length}
          </p>

          {/* Imagen */}
          <div
            ref={imgRef}
            className="relative w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden touch-none"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={(e) => { onTouchEnd(e); onDoubleTap(e); }}
          >
            <Image
              src={PHOTOS[activeIndex].src}
              alt={PHOTOS[activeIndex].alt}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>

          {/* Flechas */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-3 pointer-events-none">
            <button
              onClick={goPrev}
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={goNext}
              className="pointer-events-auto w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Foto siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-6 flex gap-2">
            {PHOTOS.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); goTo(i); }}
                className={`rounded-full transition-all duration-300 ${i === activeIndex ? "w-4 h-2 bg-white" : "w-2 h-2 bg-white/30"}`}
                aria-label={`Ir a foto ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
