"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  useRotateOnScroll,
  useFloat,
  useFadeInSide,
  useParallax,
  useStaggerList,
  useScaleIn,
} from "@/hooks/useScrollAnimations";

interface EventItem {
  icon: string;
  timeLabel: string;
  time: string;
  venue: string;
  address: string;
  mapsUrl: string;
  photo?: string;
}

const EVENTS: EventItem[] = [
  {
    icon: "/Recursos/5.png",
    timeLabel: "MISA",
    time: "4:00 ",
    venue: "Glorioso Cristo de Chiapas Copoya, Chis.",
    address: "Calzada de los Hombres Ilustres, Tuxtla Gutiérrez, Chis.",
    mapsUrl: "https://maps.google.com/?q=Glorioso+Cristo+de+Chiapas+Tuxtla+Gutierrez",
    photo: "/Recursos/cristodeCOPOYA.jpg",
  },
  {
    icon: "/Recursos/1.png",
    timeLabel: "RECEPCIÓN DE INVITADOS",
    time: "5:00 ",
    venue: "Salón de eventos Glück Tuxtla Gutierrez, Chis.",
    address: "Tuxtla Gutiérrez, Chiapas",
    mapsUrl: "https://maps.google.com/?q=Salon+Gluck+Tuxtla+Gutierrez",
    photo: "/Recursos/salongluck.jpg",
  },
  {
    icon: "/Recursos/7.png",
    timeLabel: "ENTRADA DE NOVIOS",
    time: "6:20 ",
    venue: "",
    address: "",
    mapsUrl: "",
  },
  {
    icon: "/Recursos/8.png",
    timeLabel: "CENA",
    time: "7:00",
    venue: "",
    address: "",
    mapsUrl: "",
  },
];

export default function Itinerary() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef   = useRef<HTMLDivElement[]>([]);

  // Refs para animaciones de flores
  const florIzqTopRef    = useRef<HTMLDivElement>(null); // hojas izq top
  const florDerTopRef    = useRef<HTMLDivElement>(null); // hojas der top
  const flor04Ref        = useRef<HTMLDivElement>(null); // floresBODAPLATA-04 bottom der
  const florIzqBotRef    = useRef<HTMLDivElement>(null); // floresBODAPLATA-01 bottom izq
  const florDerBotRef    = useRef<HTMLDivElement>(null); // floresBODAPLATA-03 bottom der
  const flor06Ref        = useRef<HTMLDivElement>(null); // floresBODAPLATA-06 top center

  // ── Flores top laterales: entran desde sus lados
  useFadeInSide(florIzqTopRef, "left");
  useFadeInSide(florDerTopRef, "right");

  // ── Flores top: parallax suave (se mueven a distinta velocidad)
  useParallax(florIzqTopRef, -30);
  useParallax(florDerTopRef, -20);

  // ── floresBODAPLATA-06 (top center): gira suavemente izq-der con scroll
  useRotateOnScroll(flor06Ref, 20);

  // ── Flores bottom: entran desde sus lados + flotan
  useFadeInSide(florIzqBotRef, "left");
  useFadeInSide(florDerBotRef, "right");
  useFloat(florIzqBotRef, 6, 4);
  useFloat(flor04Ref, 5, 3.5);

  // ── floresBODAPLATA-03 bottom der: gira con scroll
  useRotateOnScroll(florDerBotRef, 25);

  // ── Tarjetas del itinerario en cascada
  useStaggerList(cardsRef as React.RefObject<(HTMLDivElement | null)[]>);

  // ── Icono de cada card
  const icon0Ref = useRef<HTMLDivElement>(null);
  const icon1Ref = useRef<HTMLDivElement>(null);
  const icon2Ref = useRef<HTMLDivElement>(null);
  const icon3Ref = useRef<HTMLDivElement>(null);
  useScaleIn(icon0Ref, 0.1);
  useScaleIn(icon1Ref, 0.2);
  useScaleIn(icon2Ref, 0.3);
  useScaleIn(icon3Ref, 0.4);
  const iconRefs = [icon0Ref, icon1Ref, icon2Ref, icon3Ref];

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden pb-8"
      aria-label="Itinerario"
    >
      {/* Fondo dorado */}
      <div className="absolute inset-0 bg-texture bg-cover bg-center" />
      <div className="absolute inset-0 z-1 bg-boda-beige mt-24 opacity-[0.55]"
          style={{ borderRadius: "50% 50% 8px 8px / 15% 15% 8px 8px" }}
      >
        <Image
          src="/Recursos/fondo/texturafondo02.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto" />
      </div>

      {/* Hojas izquierda top */}
      <div ref={florIzqTopRef} className="absolute -left-28 top-[25%] w-64 pointer-events-none z-10 -translate-x-4">
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto"
        />
      </div>

      {/* Hojas derecha top */}
      <div ref={florDerTopRef} className="absolute -right-[100px] top-[20%] w-64 pointer-events-none z-10 translate-x-4">
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto rotate-[20deg]"
        />
      </div>

      {/* floresBODAPLATA-04 bottom derecha */}
      <div ref={flor04Ref} className="absolute -right-[100px] bottom-[18%] w-64 pointer-events-none z-10 translate-x-4">
        <Image
          src="/Recursos/floresBODAPLATA-04.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto rotate-[10deg]"
        />
      </div>

      {/* floresBODAPLATA-01 bottom izquierda */}
      <div ref={florIzqBotRef} className="absolute -left-32 bottom-[2%] w-64 pointer-events-none z-10 -translate-x-4">
        <Image
          src="/Recursos/floresBODAPLATA-01.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto"
        />
      </div>

      {/* floresBODAPLATA-03 bottom derecha */}
      <div ref={florDerBotRef} className="absolute -right-[120px] bottom-[2%] w-64 pointer-events-none z-10 translate-x-4">
        <Image
          src="/Recursos/floresBODAPLATA-03.png"
          alt=""
          width={240}
          height={240}
          className="w-full h-auto rotate-[20deg]"
        />
      </div>

      <div className="relative z-5 flex flex-col items-center pt-10 gap-12">

        {/* ── Encabezado con arco ── */}
        <div className="relative w-full flex flex-col items-center">
          {/* floresBODAPLATA-06 – gira suavemente con scroll */}
          <div ref={flor06Ref} className="absolute -top-6 left-1/2 -translate-x-1/2 w-40 pointer-events-none z-30">
            <Image
              src="/Recursos/floresBODAPLATA-06.png"
              alt=""
              width={280}
              height={280}
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* ── Tarjetas de eventos ── */}
        <div className="mt-16 w-full">
          {EVENTS.map((event, i) => (
            <div
              key={event.timeLabel}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="w-full flex flex-col items-center gap-4"
            >
              {/* Icono del evento */}
              <div ref={iconRefs[i]} className="w-16 h-16">
                <Image
                  src={event.icon}
                  alt=""
                  width={120}
                  height={120}
                  className="w-full h-auto"
                />
              </div>

              {/* Hora */}
              <div className="text-center leading-none">
                <p className="font-playfair text-[#765812] text-5xl uppercase leading-11">
                  {event.timeLabel}
                </p>
                <p className="font-playfair text-[#765812] text-5xl leading-tight leading-11">
                  {event.time} <span className="text-3xl">PM</span>
                </p>
              </div>

              {/* Ubicación */}
              {event.venue && (
                <div className="flex items-center gap-2">
                  <Image
                    src="/Recursos/2.png"
                    alt=""
                    width={36}
                    height={36}
                    className="w-6 h-6"
                  />
                  <p className="font-playfair text-[#765812] text-base w-3/4 text-center font-semibold">
                    {event.venue}
                  </p>
                </div>
              )}

              {/* Botón */}
              {event.mapsUrl && (
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-2.5 rounded-full bg-[#765812] text-white font-lato text-sm font-semibold tracking-wider hover:bg-boda-gold transition-colors duration-200"
                >
                  Ver ubicación aquí
                </a>
              )}

              {/* Foto del lugar (opcional) */}
              {event.photo && (
                <div className="relative w-full h-56 overflow-hidden mt-2">
                  <Image
                    src={event.photo}
                    alt={event.venue}
                    fill
                    className="object-cover w"
                  />
                </div>
              )}

              {/* Separador entre eventos */}
              {i < EVENTS.length - 1 && (
                <div className="w-16 h-px bg-boda-gold/40 mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
