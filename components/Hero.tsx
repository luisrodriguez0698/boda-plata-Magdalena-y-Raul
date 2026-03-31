"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import {
  useRotateOnScroll,
  useFloat,
  usePulse,
  useFadeInUp,
  useTextReveal,
  useZoomPulse,
} from "@/hooks/useScrollAnimations";

export default function Hero() {
  const flowerLeftRef  = useRef<HTMLDivElement>(null);
  const flowerRightRef = useRef<HTMLDivElement>(null);
  const monogramRef    = useRef<HTMLDivElement>(null);
  const headingRef     = useRef<HTMLDivElement>(null);
  const dividerRef     = useRef<HTMLDivElement>(null);

  // Refs nuevos solo para animaciones (sin tocar el JSX de posición/tamaño)
  const monogramPulseRef = useRef<HTMLImageElement>(null); // 4.png late suave
  const flor04Ref        = useRef<HTMLImageElement>(null); // floresBODAPLATA-04 flota
  const bodasRef         = useRef<HTMLDivElement>(null);   // imagen bodas de plata
  const textRef          = useRef<HTMLDivElement>(null);   // bloque de texto
  const photoRef         = useRef<HTMLDivElement>(null);   // foto novios zoom

  // ── Animación inicial (entrada al cargar) ───────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      flowerLeftRef.current,
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 1.3 },
      0
    )
      .fromTo(
        flowerRightRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.3 },
        0
      )
      .fromTo(
        monogramRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: "back.out(1.7)" },
        0.5
      )
      .fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        0.8
      )
      .fromTo(
        dividerRef.current,
        { opacity: 0 },
        { opacity: 0.7, duration: 0.8 },
        1.2
      );
  }, []);

  // ── Animaciones continuas / scroll ──────────────────────────────────────
  useRotateOnScroll(flowerRightRef, 50);       // rosa gira con el scroll
  useFloat(flowerLeftRef, 6, 4);              // hortensia flota suavemente
  usePulse(monogramPulseRef, 1.05, 3);        // monograma 4.png late suave
  useFloat(flor04Ref, 5, 3.2);               // floresBODAPLATA-04 flota
  useFadeInUp(bodasRef, 0.1);                 // imagen bodas de plata aparece
  useTextReveal(textRef, 0.12);               // texto aparece línea por línea
  useZoomPulse(photoRef, 1, 1.08, 8);         // foto novios zoom in/out suave

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[#bd9c52]">
      {/* ── Foto de los novios ── */}
      <div className="relative w-full h-[35vh] flex-shrink-0 overflow-hidden">
        <div ref={photoRef} className="absolute inset-0">
        <Image
          src="/Recursos/fotosNOVIOS/IMG_2362.jpg"
          alt="Magdalena y Raúl"
          fill
          className="object-cover object-center"
          priority
        />
        </div>
        {/* Fade hacia el fondo dorado */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#8B6B2E]" />
      </div>

      <Image
        src="/Recursos/fondo/texturafondo02.png"
        alt="Magdalena y Raúl"
        fill
        className="object-cover object-center h-screen"
        priority
      />

      {/* ── Sección fondo dorado ── */}
      <div className="relative flex-1 flex flex-col items-center justify-between pb-10">
        {/* Textura dorada de fondo */}
        <div className="absolute inset-0" style={{ opacity: 0.92 }} />

        {/* Flores izquierda – hortensia azul, sobrepasa la foto */}
        <div
          ref={flowerLeftRef}
          className="absolute -top-[10px] -left-28 w-64 pointer-events-none z-10"
        >
          <Image
            src="/Recursos/floresBODAPLATA-01.png"
            alt=""
            width={380}
            height={380}
            className="w-full h-auto"
          />
        </div>

        {/* Flores derecha – rosa/peonía, sobrepasa la foto */}
        <div
          ref={flowerRightRef}
          className="absolute -top-[60px] -right-[120px] w-48 pointer-events-none z-10"
        >
          <Image
            src="/Recursos/floresBODAPLATA-02.png"
            alt=""
            width={340}
            height={340}
            className="w-full h-auto"
          />
        </div>

        {/* Contenido central */}
        <div className="relative items-center pt-10 px-6 text-center">
          {/* Monograma RM */}
          <div ref={monogramRef} className="w-full h-full mb-3 absolute mx-auto -top-8">
            <Image
              src="/Recursos/floresBODAPLATA-03.png"
              alt="RM"
              width={520}
              height={520}
              className="w-[90%] h-auto absolute mx-auto right-[35px] -top-24 z-2"
            />
            <Image
              ref={monogramPulseRef}
              src="/Recursos/4.png"
              alt="RM"
              width={220}
              height={220}
              className="w-[50%] h-auto absolute mx-auto -top-20 left-[80px] z-22"
            />
            <Image
              ref={flor04Ref}
              src="/Recursos/floresBODAPLATA-04.png"
              alt="RM"
              width={220}
              height={220}
              className="w-70 absolute top-36 -right-[70px]"
            />
          </div>

          {/* Nombres */}
          <div ref={headingRef} className="items-center gap-0 mt-56">
            <h1 className="font-playfair text-white uppercase text-[3rem] leading-7">
              MAGDALENA
            </h1>
            <p className="font-playfair text-white text-[3.5rem] mt-1 lea7ing-4">
              <span className="font-script text-[2.5rem] mr-8">&amp;</span>RAÚL
            </p>
          </div>

          {/* Divisor ornamental inferior */}
          <div ref={dividerRef} className="">
            <Image
              src="/Recursos/ornamentaLINEA.png"
              alt=""
              width={200}
              height={200}
              className="w-full h-auto my-4"
            />
          </div>

          <div ref={bodasRef} className="w-60 mx-auto">
            <Image
              src="/Recursos/bodasdeplata25.png"
              alt=""
              width={200}
              height={200}
              className="w-full h-auto"
            />
          </div>

          <div ref={textRef} className="mt-8 mx-8">
            <p className="text-justify text-white font-playfair">Te invitamos a ser parte de esta celebración
              donde renovamos nuestro votos matrimoniales.
            <br /><br />
              25 años de amor y aventuras compartidas,
              gracias Señor por unirnos y bendecir nuestro
              matrimonio. Que podamos seguir amándonos
              como el primer día y reflejar tu amor en
              nuestras vidas.
            <br /><br />
              El amor es paciente, es bondadoso; no tiene
              envidia, no presume, no se engrandece. No es
              grosero, no es egoísta, no se deja llevar por la
              ira, no guarda rencor. No se alegra de la
              injusticia, sino que se alegra con la verdad.</p>

            <p className="uppercase mb-4 font-playfair text-white mt-4">
              1 Corintios 13 : 4–7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
