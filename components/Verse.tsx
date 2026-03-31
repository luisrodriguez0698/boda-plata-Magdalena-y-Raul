"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  useRotateOnScroll,
  useFloat,
  useFadeInSide,
  useTextReveal,
  useScaleIn,
} from "@/hooks/useScrollAnimations";

const TARGET = new Date("2026-05-01T16:00:00");

function getTimeLeft() {
  const diff = Math.max(0, TARGET.getTime() - Date.now());
  return [
    { label: "DÍAS",     value: Math.floor(diff / 86400000) },
    { label: "HORAS",    value: Math.floor((diff / 3600000) % 24) },
    { label: "MINUTOS",  value: Math.floor((diff / 60000) % 60) },
    { label: "SEGUNDOS", value: Math.floor((diff / 1000) % 60) },
  ];
}

export default function Verse() {
  const sectionRef   = useRef<HTMLElement>(null);
  const contentRef   = useRef<HTMLDivElement>(null);
  const [units, setUnits] = useState(getTimeLeft());

  // Refs para animaciones
  const florIzqRef   = useRef<HTMLDivElement>(null); // contenedor flor izquierda
  const florDerRef   = useRef<HTMLDivElement>(null); // contenedor flor derecha
  const calendarRef  = useRef<HTMLDivElement>(null); // icono calendario
  const fechaRef     = useRef<HTMLDivElement>(null); // bloque de fecha
  const countdownRef = useRef<HTMLDivElement>(null); // cuenta regresiva

  useEffect(() => {
    const id = setInterval(() => setUnits(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  // Animación original del contenido completo
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: contentRef.current, start: "top 85%" },
      }
    );
  }, []);

  // Flores laterales entran desde sus lados
  useFadeInSide(florIzqRef, "left");
  useFadeInSide(florDerRef, "right");

  // Flor derecha (hojas-03) gira suavemente con el scroll
  useRotateOnScroll(florDerRef, 30);

  // Flor izquierda flota suavemente
  useFloat(florIzqRef, 5, 4);

  // Icono calendario aparece escalando
  useScaleIn(calendarRef, 0.1);

  // Fecha aparece línea por línea
  useTextReveal(fechaRef, 0.15);

  // Cuenta regresiva aparece subiendo
  useScaleIn(countdownRef, 0.2);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 px-6"
      aria-label="Fecha y cuenta regresiva"
    >
      {/* Fondo dorado */}
      <div className="absolute inset-0 bg-texture bg-cover bg-center opacity-92" />

      {/* Hortensia izquierda */}
      <div
        ref={florIzqRef}
        className="absolute -left-36 top-1/2 -translate-y-1/2 rotate-90 w-60 pointer-events-none z-10 scale-x-[-1]"
      >
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={280}
          height={280}
          className="w-full h-auto absolute left-[120px] scale-x-[-1] z-0"
        />
        <Image
          src="/Recursos/floresBODAPLATA-01.png"
          alt=""
          width={320}
          height={320}
          className="w-full h-auto relative z-10"
        />
      </div>

      {/* Hojas derecha */}
      <div
        ref={florDerRef}
        className="absolute -right-32 top-1/2 -translate-y-1/2 rotate-[20rad] w-80 pointer-events-none z-10 rotate-180"
      >
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={280}
          height={280}
          className="w-full h-auto"
        />
      </div>

      {/* Contenido */}
      <div
        ref={contentRef}
        className="relative z-20 flex flex-col items-center text-center gap-5"
      >
        {/* Icono calendario */}
        <div ref={calendarRef} className="w-14 h-14 opacity-90">
          <Image
            src="/Recursos/iconoCALENDAR.png"
            alt="Calendario"
            width={112}
            height={112}
            className="w-full h-auto"
          />
        </div>

        {/* Texto de fecha */}
        <div ref={fechaRef} className="text-white leading-snug">
          <p className="font-playfair text-5xl font-bold">
            Viernes
          </p>
          <p className="font-playfair text-5xl font-bold mt-1">
            01 de MAYO
          </p>
          <p className="font-playfair text-5xl font-bold">
            del 2026
          </p>
        </div>

        {/* Cuenta regresiva */}
        <div ref={countdownRef} className="flex flex-col items-center gap-2 mt-2">
          <p className="font-playfair text-xl uppercase text-white">
            Faltán
          </p>

          <div className="flex items-start gap-1">
            {units.map(({ label, value }, i) => (
              <div key={label} className="flex items-start">
                <div className="flex flex-col items-center min-w-[52px]">
                  <span className="font-playfair text-4xl font-bold text-white tabular-nums leading-none">
                    {String(value).padStart(2, "0")}
                  </span>
                  <span className="font-lato text-[9px] uppercase tracking-widest text-white/70 mt-1">
                    {label}
                  </span>
                </div>
                {i < 3 && (
                  <span className="font-playfair text-4xl font-bold text-white leading-none mx-0.5 mt-0.5">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
