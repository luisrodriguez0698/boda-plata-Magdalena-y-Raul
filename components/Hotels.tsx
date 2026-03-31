"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Phone } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

interface Hotel {
  name: string;
  img: string;
  stars: number;
  address: string;
  url: string;
  phone: string;
}

const HOTELS: Hotel[] = [
  {
    name: "Marriott Tuxtla Gutiérrez",
    img: "/Recursos/hoteles/marriot_2.jpg",
    stars: 5,
    address: "RESERVA CON EL CÓDIGO: BODA MAGDALENA Y RAUL",
    url: "https://maps.app.goo.gl/VyerDCVBZTnfnzus9",
    phone: "9616177777",
  },
  {
    name: "Hilton Garden Inn",
    img: "/Recursos/hoteles/hiltonGARDEN.JPEG",
    stars: 3,
    address: "RESERVA CON EL CÓDIGO: 3049090",
    url: "https://maps.app.goo.gl/AQYTC3QB4Frqob5p8",
    phone: "9616171800",
  },
  {
    name: "Holiday Inn Tuxtla",
    img: "/Recursos/hoteles/HOLIDAY.png",
    stars: 4,
    address: "RESERVA CON EL CÓDIGO: B04, tarifa preferencial",
    url: "https://maps.app.goo.gl/eHwmuLK56XBWYLQn8",
    phone: "9616171000",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-boda-gold text-xs">
          ★
        </span>
      ))}
    </div>
  );
}

export default function Hotels() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const flowerRef = useRef<HTMLDivElement>(null);

  const prev = () => setCurrent((c) => (c === 0 ? HOTELS.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === HOTELS.length - 1 ? 0 : c + 1));

  // Slide animation on change
  useEffect(() => {
    if (!sliderRef.current) return;
    gsap.fromTo(
      sliderRef.current,
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
    );
  }, [current]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (flowerRef.current) {
      gsap.to(flowerRef.current, {
        y: -35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.querySelector(".hotels-content"),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  const hotel = HOTELS[current];

  return (
    <section
      ref={sectionRef}
      className="relative py-14 px-6 overflow-hidden bg-texture"
      aria-label="Hospedaje"
    >

      <div className="max-w-sm mx-auto hotels-content">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="font-lato text-xl text-white mb-2">
            Recomendaciones de
          </p>
          <h2 className="font-playfair text-5xl text-white uppercase">Hospedaje</h2>
          {/* <div className="gold-line" /> */}
        </div>

        {/* Slider */}
        <div className="relative">
          <div ref={sliderRef} className="boda-card overflow-hidden">
            {/* Imagen */}
            <div className="relative h-44 bg-boda-beige-dark">
              <Image
                src={hotel.img}
                alt={hotel.name}
                fill
                className="object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-4">
              <Stars count={hotel.stars} />
              <h3 className="font-playfair font-semibold text-boda-brown text-lg mt-1">
                {hotel.name}
              </h3>
              <p className="font-lato text-xs text-boda-brown-mid mt-1 leading-snug">
                {hotel.address}
              </p>
              <div className="flex justify-between gap-4 mt-3">
                <a
                  href={hotel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-lato text-lg text-boda-gold hover:underline"
                >
                  Ver ubicación
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${hotel.phone}`}
                  className="inline-flex items-center gap-1.5 font-lato text-lg text-boda-gold hover:underline"
                >
                  <Phone className="w-4 h-4" />
                  Llamar
                </a>
              </div>
            </div>
          </div>

          {/* Controles */}
          <div className="flex items-center justify-between mt-4 px-1">
            <button
              onClick={prev}
              className="w-9 h-9 rounded-full border bg-white border-boda-gold/40 flex items-center justify-center text-boda-gold hover:bg-[#765812] hover:text-white transition-colors"
              aria-label="Hotel anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {HOTELS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={cn(
                    "rounded-full transition-all duration-300",
                    i === current
                      ? "w-4 h-2 bg-white"
                      : "w-2 h-2 bg-white/30"
                  )}
                  aria-label={`Hotel ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-9 h-9 rounded-full border bg-white border-boda-gold/40 flex items-center justify-center text-boda-gold hover:bg-[#765812] hover:text-white transition-colors"
              aria-label="Hotel siguiente"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
