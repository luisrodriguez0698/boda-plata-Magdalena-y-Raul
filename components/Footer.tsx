"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative w-full h-full py-12 px-6 bg-texture text-center overflow-hidden">
      {/* Flores decorativas en esquinas */}
      <div className="absolute top-0 -left-20 w-48 pointer-events-none">
        <Image
          src="/Recursos/floresBODAPLATA-01.png"
          alt=""
          width={192}
          height={192}
          className="w-full h-auto rotate-[60deg]"
        />
      </div>
      <div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] pointer-events-none z-0">
          <Image
            src="/Recursos/floresBODAPLATA-03.png"
            alt=""
            width={192}
            height={192}
            className="w-full h-auto"
          />
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 pointer-events-none z-10">
          <Image
            src="/Recursos/floresBODAPLATA-05.png"
            alt=""
            width={192}
            height={192}
            className="w-full h-auto"
          />
        </div>
      </div>
      <div className="absolute top-1 -right-4 w-28 pointer-events-none scale-x-[-1]">
        <Image
          src="/Recursos/floresBODAPLATA-02.png"
          alt=""
          width={192}
          height={192}
          className="w-full h-auto rotate-[40deg]"
        />
      </div>

      {/* <div className="relative z-10">
        <p className="font-script text-4xl text-boda-gold mb-2">
          Magdalena &amp; Raúl
        </p>
        <p className="font-playfair italic text-boda-gold/60 text-sm">
          25 años · 1 de mayo de 2026
        </p>

        <div className="flex justify-center my-5">
          <Image
            src="/Recursos/ornamentaLINEA.png"
            alt=""
            width={200}
            height={20}
            className="w-36 h-auto opacity-30"
          />
        </div>

        <p className="font-lato text-xs text-boda-gold/40 uppercase tracking-widest">
          Con amor · Familia Domínguez
        </p>
      </div> */}
    </footer>
  );
}
