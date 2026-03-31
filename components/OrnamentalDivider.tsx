"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface OrnamentalDividerProps {
  className?: string;
}

export default function OrnamentalDivider({ className }: OrnamentalDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!ref.current) return;

    const el = ref.current;
    gsap.fromTo(
      el,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 0.65,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`w-full max-w-[280px] mx-auto my-6 origin-center ${className ?? ""}`}
    >
      <Image
        src="/Recursos/ornamentaLINEA.png"
        alt="Ornamento decorativo"
        width={560}
        height={50}
        className="w-full h-auto"
        priority={false}
      />
    </div>
  );
}
