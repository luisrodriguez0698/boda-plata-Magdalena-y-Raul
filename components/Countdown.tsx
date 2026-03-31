"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const TARGET = new Date("2026-05-01T16:00:00");

interface TimeUnit {
  label: string;
  value: number;
}

function getTimeLeft(): TimeUnit[] {
  const diff = Math.max(0, TARGET.getTime() - Date.now());
  return [
    { label: "Días", value: Math.floor(diff / 86400000) },
    { label: "Horas", value: Math.floor((diff / 3600000) % 24) },
    { label: "Min", value: Math.floor((diff / 60000) % 60) },
    { label: "Seg", value: Math.floor((diff / 1000) % 60) },
  ];
}

export default function Countdown() {
  const [units, setUnits] = useState<TimeUnit[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUnits(getTimeLeft());
    const id = setInterval(() => setUnits(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!containerRef.current || units.length === 0) return;
    gsap.fromTo(
      containerRef.current.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  if (units.length === 0) return null;

  return (
    <div ref={containerRef} className="flex gap-2 justify-center mt-6">
      {units.map(({ label, value }) => (
        <div
          key={label}
          className="flex flex-col items-center bg-white/40 backdrop-blur-sm rounded-xl px-3 py-2.5 min-w-[58px] border border-boda-gold/20"
        >
          <span className="text-2xl font-playfair font-bold text-boda-brown tabular-nums leading-none">
            {String(value).padStart(2, "0")}
          </span>
          <span className="text-[10px] font-lato uppercase tracking-widest text-boda-brown-mid mt-1">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
