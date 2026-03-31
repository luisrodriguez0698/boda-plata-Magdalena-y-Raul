"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  useRotateOnScroll,
  useFloat,
  useFadeInSide,
  useParallax,
  useScaleIn,
  useTextReveal,
  useFadeInUp,
} from "@/hooks/useScrollAnimations";

export default function DressCode() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Refs flores
  const florIzqRef  = useRef<HTMLDivElement>(null); // hortensia izq
  const florDerRef  = useRef<HTMLDivElement>(null); // rosa/peonía der
  const florFondoRef = useRef<HTMLDivElement>(null); // hojas fondo der top

  // Refs contenido
  const iconRef   = useRef<HTMLDivElement>(null); // icono trajes
  const tituloRef = useRef<HTMLDivElement>(null); // título CÓDIGO DE VESTIMENTA
  const reglasRef = useRef<HTMLDivElement>(null); // caballeros / damas

  // ── Flores laterales entran desde sus lados
  useFadeInSide(florIzqRef, "left");
  useFadeInSide(florDerRef, "right");
  useFadeInSide(florFondoRef, "right", 0.1);

  // ── Hortensia izq: flota suavemente
  useFloat(florIzqRef, 7, 4);

  // ── Rosa der: gira con scroll (efecto pétalo que cae)
  useRotateOnScroll(florDerRef, 35);

  // ── Hojas fondo: parallax diferente velocidad
  useParallax(florFondoRef, -25);

  // ── Contenido: icono escala, título línea por línea, reglas suben
  useScaleIn(iconRef, 0.1);
  useTextReveal(tituloRef, 0.18);
  useFadeInUp(reglasRef, 0.15);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 px-6"
      aria-label="Código de vestimenta"
    >
      {/* Fondo dorado */}
      <div className="absolute inset-0 bg-texture bg-cover bg-center" />

      {/* Hortensia azul – izquierda */}
      <div ref={florIzqRef} className="absolute -left-[230px] top-1/2 -translate-y-1/2 w-80 pointer-events-none z-10">
        <Image
          src="/Recursos/floresBODAPLATA-01.png"
          alt=""
          width={360}
          height={360}
          className="w-full h-auto"
        />
      </div>

      {/* Rosa/peonía – derecha */}
      <div ref={florDerRef} className="absolute -right-20 bottom-10 w-44 pointer-events-none z-10">
        <Image
          src="/Recursos/floresBODAPLATA-02.png"
          alt=""
          width={320}
          height={320}
          className="w-full h-auto rotate-[-20deg]"
        />
      </div>

      {/* Hojas fondo – derecha superior */}
      <div ref={florFondoRef} className="absolute -right-24 top-24 w-64 pointer-events-none z-9">
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={280}
          height={280}
          className="w-full h-auto rotate-[60deg]"
        />
      </div>

      {/* Contenido */}
      <div
        ref={contentRef}
        className="relative z-20 flex flex-col items-center text-center gap-6"
      >
        {/* Icono trajes */}
        <div ref={iconRef} className="w-20 h-20">
          <Image
            src="/Recursos/3.png"
            alt="Código de vestimenta"
            width={160}
            height={160}
            className="w-full h-auto"
          />
        </div>

        {/* Título */}
        <div ref={tituloRef}>
          <h2 className="font-playfair text-white text-4xl font-light uppercase tracking-[0.05em] leading-tight">
            CÓDIGO DE
          </h2>
          <h2 className="font-playfair text-white text-4xl font-bold uppercase tracking-[0.05em] leading-tight">
            VESTIMENTA
          </h2>
          <h2 className="font-playfair text-white text-2xl font-bold uppercase tracking-[0.05em] leading-tight">
            FORMAL
          </h2>
        </div>

        {/* Reglas */}
        <div ref={reglasRef} className="flex flex-col gap-4 mt-2">
          <div>
            <p className="font-playfair text-white font-bold uppercase tracking-[0.15em] text-base">
              CABALLEROS
            </p>
            <p className="font-playfair text-white/90 text-sm mt-0.5">
              No gris Claro, No Plata
            </p>
          </div>

          <div>
            <p className="font-playfair text-white font-bold uppercase tracking-[0.15em] text-base">
              DAMAS
            </p>
            <p className="font-playfair text-white/90 text-sm mt-0.5">
              No Rosa baby, No plata
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
