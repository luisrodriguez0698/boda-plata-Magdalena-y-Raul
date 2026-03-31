"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Copy, Check } from "lucide-react";
import {
  useRotateOnScroll,
  useFloat,
  useFadeInSide,
  useParallax,
  useScaleIn,
  useFadeInUp,
  useTextReveal,
} from "@/hooks/useScrollAnimations";

const EVENT_CODE = "51859558";

export default function Gifts() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef    = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Refs flores
  const florIzqRef  = useRef<HTMLDivElement>(null); // floresBODAPLATA-05 izq
  const florDerRef  = useRef<HTMLDivElement>(null); // floresBODAPLATA-02 der
  const florFondoRef = useRef<HTMLDivElement>(null); // floresBODAPLATA-03 fondo

  // Refs contenido
  const mesaRef    = useRef<HTMLDivElement>(null); // imagen mesa de regalo
  const textoRef   = useRef<HTMLDivElement>(null); // texto BODAS DE PLATA + código
  const liverpoolRef = useRef<HTMLDivElement>(null); // logo Liverpool

  const copyCode = () => {
    navigator.clipboard.writeText(EVENT_CODE).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // ── Flores
  useFadeInSide(florIzqRef, "left");
  useFadeInSide(florDerRef, "right");
  useFloat(florIzqRef, 6, 4);
  useRotateOnScroll(florDerRef, 35);       // rosa gira con scroll
  useParallax(florFondoRef, -30);          // hojas fondo se mueven distinto
  useFadeInSide(florFondoRef, "right", 0.1);

  // ── Contenido
  useScaleIn(mesaRef, 0.1);               // imagen mesa escala al entrar
  useTextReveal(textoRef, 0.2);           // texto aparece línea por línea
  useFadeInUp(liverpoolRef, 0.25);        // logo Liverpool sube

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden py-16 px-6"
      aria-label="Mesa de regalos"
    >
      {/* Fondo dorado */}
      <div className="absolute inset-0 bg-texture bg-cover bg-center" />
      <div className="absolute inset-0 z-1 bg-[#765812]/80 mt-20"
          style={{ borderRadius: "50% 50% 8px 8px / 35% 35% 0px 0px" }}
      >
        <Image
          src="/Recursos/fondo/texturafondo02.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto" />
      </div>

      {/* Flor blanca – inferior izquierda */}
      <div ref={florIzqRef} className="absolute bottom-10 -left-[90px] w-36 pointer-events-none z-10">
        <Image
          src="/Recursos/floresBODAPLATA-05.png"
          alt=""
          width={300}
          height={300}
          className="w-full h-auto"
        />
      </div>

      {/* Rosa – inferior derecha */}
      <div ref={florDerRef} className="absolute bottom-10 -right-[70px] w-32 pointer-events-none z-10">
        <Image
          src="/Recursos/floresBODAPLATA-02.png"
          alt=""
          width={280}
          height={280}
          className="w-full h-auto"
        />
      </div>

      {/* Contenido */}
      <div
        ref={cardRef}
        className="relative z-20 flex flex-col items-center"
      >
        {/* Arco con hojas encima */}
        <div className="relative w-[88%]">

          {/* Hojas fondo sobre el arco */}
          <div ref={florFondoRef} className="absolute -top-20 -right-[220px] -translate-x-1/2 w-72 pointer-events-none z-30">
            <Image
              src="/Recursos/floresBODAPLATA-03.png"
              alt=""
              width={400}
              height={400}
              className="w-full h-auto rotate-[50deg]"
            />
          </div>

          {/* Arco oscuro / dorado oscuro */}
          <div className="relative w-full pt-16 pb-10 px-6 flex flex-col items-center gap-5 z-20">

            {/* Imagen Mesa de Regalo */}
            <div ref={mesaRef} className="w-68 pointer-events-none mx-auto mt-20">
              <Image
                src="/Recursos/mesaREGALO.png"
                alt="Mesa de Regalo"
                width={560}
                height={320}
                className="w-full h-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </div>

            {/* Texto */}
            <div ref={textoRef} className="text-center">
              <p className="font-playfair text-white text-2xl uppercase">
                BODAS DE PLATA
              </p>
              <button
                onClick={copyCode}
                className="mt-1 flex items-center justify-center gap-2 group"
              >
                <span className="font-playfair text-white text-2xl font-semibold">
                  Evento:{EVENT_CODE}
                </span>
                {copied ? (
                  <Check className="w-4 h-4 text-green-300 flex-shrink-0" />
                ) : (
                  <Copy className="w-4 h-4 text-white/60 group-hover:text-white flex-shrink-0 transition-colors" />
                )}
              </button>
              {copied && (
                <p className="text-green-300 text-xs font-lato mt-1">¡Copiado!</p>
              )}
            </div>

            {/* Logo Liverpool */}
            <div ref={liverpoolRef} className="flex items-center gap-2 px-5 py-2.5">
              <Image
                src="/Recursos/LIVERPOOL.png"
                alt="Mesa de Regalo"
                width={560}
                height={320}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
