"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  useRotateOnScroll,
  useFloat,
  useFadeInSide,
  useTextReveal,
  useScaleIn,
  useFadeInUp,
  usePulse,
} from "@/hooks/useScrollAnimations";

const WHATSAPP_NUMBER = "529612879209";
const WHATSAPP_MSG = encodeURIComponent(
  "¡Hola! Confirmo mi asistencia a la celebración de Bodas de Plata de Magdalena y Raúl."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

export default function RSVPWhatsApp() {
  const sectionRef = useRef<HTMLElement>(null);

  // Refs flores
  const florIzqRef   = useRef<HTMLDivElement>(null); // hortensia izq
  const florDerRef   = useRef<HTMLDivElement>(null); // rosa der
  const florFondo1Ref = useRef<HTMLImageElement>(null); // hojas-03 izq fondo
  const florFondo2Ref = useRef<HTMLImageElement>(null); // hojas-03 der fondo

  // Refs contenido
  const textoRef    = useRef<HTMLDivElement>(null); // texto superior
  const botonRef    = useRef<HTMLAnchorElement>(null); // botón
  const textoInfRef = useRef<HTMLParagraphElement>(null); // texto inferior
  const monogramRef = useRef<HTMLImageElement>(null); // 4.png

  // ── Flores laterales
  useFadeInSide(florIzqRef, "left");
  useFadeInSide(florDerRef, "right");
  useFloat(florIzqRef, 6, 4);
  useRotateOnScroll(florDerRef, 40);    // rosa gira con scroll

  // ── Hojas fondo: parallax con scroll
  useRotateOnScroll(florFondo1Ref as React.RefObject<Element>, -5);
  useRotateOnScroll(florFondo2Ref as React.RefObject<Element>, 15);

  // ── Contenido
  useTextReveal(textoRef, 0.15);        // texto aparece línea por línea
  useFadeInUp(botonRef as React.RefObject<Element>, 0.2);
  useFadeInUp(textoInfRef as React.RefObject<Element>, 0.3);
  useScaleIn(monogramRef as React.RefObject<Element>, 0.1);
  usePulse(monogramRef as React.RefObject<Element>, 1.04, 3); // late suave

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20 px-6"
      aria-label="Confirmar asistencia"
    >
      {/* Fondo dorado */}
      <div className="absolute inset-0 bg-texture bg-cover bg-center" />

      {/* Hortensia azul – inferior izquierda */}
      <div ref={florIzqRef} className="absolute bottom-10 -left-16 w-44 pointer-events-none z-30">
        <Image
          src="/Recursos/floresBODAPLATA-01.png"
          alt=""
          width={320}
          height={320}
          className="w-full h-auto rotate-[90deg]"
        />
      </div>

      {/* Rosa – inferior derecha */}
      <div ref={florDerRef} className="absolute bottom-20 right-0 w-32 pointer-events-none z-30">
        <Image
          src="/Recursos/floresBODAPLATA-02.png"
          alt=""
          width={280}
          height={280}
          className="w-[80%] h-auto"
        />
      </div>

      {/* Contenido */}
      <div className="relative z-20 flex flex-col items-center text-center gap-6">

        {/* Texto superior */}
        <div ref={textoRef} className="leading-snug leading-none">
          <p className="font-playfair text-white text-lg leading-6">
            ¿Nos acompañas a celebrar
          </p>
          <p className="font-playfair text-white text-lg leading-6">
            nuestros 25 años?
          </p>
          <p className="font-playfair text-white text-lg leading-6 font-bold mt-1">
            Confirmanos tu asistencia
          </p>
          <p className="font-playfair text-white text-lg leading-6 font-bold">
            por WhatsApp.
          </p>
        </div>

        {/* Botón */}
        <a
          ref={botonRef}
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 rounded-full bg-[#765812] p-2 text-white font-playfair text-base underline underline-offset-4 hover:bg-boda-gold transition-colors duration-200"
        >
          Confirma aquí
        </a>

        {/* Texto inferior */}
        <p ref={textoInfRef} className="font-playfair text-white text-lg italic">
          ¡nos hará mucha ilusión verte!
        </p>

        {/* Monograma RM */}
        <div className="w-40 mt-4 my-20">
          {/* Hojas grandes – centro fondo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-88">
              <Image
                
                src="/Recursos/floresBODAPLATA-03.png"
                alt=""
                width={800}
                height={800}
                className="w-full h-auto absolute top-[170px] -left-[60px] rotate-[-70deg] transform scale-x-[-1] z-0"
              />
            </div>
            <div className="w-64">
              <Image
                ref={florFondo2Ref}
                src="/Recursos/floresBODAPLATA-03.png"
                alt=""
                width={600}
                height={600}
                className="w-[95%] h-auto absolute top-[220px] -right-[120px] z-0"
              />
            </div>
          </div>
          <Image
            src="/Recursos/4.png"
            alt="RM"
            width={320}
            height={320}
            className="w-[100%] h-auto relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
