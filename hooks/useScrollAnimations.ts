/**
 * useScrollAnimations
 * Colección de animaciones GSAP + ScrollTrigger reutilizables.
 *
 * USO RÁPIDO:
 *   const ref = useRef<HTMLDivElement>(null);
 *   useRotateOnScroll(ref);           // gira con el scroll
 *   useFadeInUp(ref);                 // aparece al entrar
 *   useParallax(ref, -40);            // mueve en Y al scrollear
 *   useTextReveal(ref);               // letras aparecen una a una
 *   usePulse(ref);                    // latido suave infinito
 */

import { useEffect, RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ─── helpers ────────────────────────────────────────────────────────────────

function register() {
  if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
}

// ─── 1. ROTATE ON SCROLL ────────────────────────────────────────────────────
// Ideal para floresBODAPLATA-02.png (rosas) y floresBODAPLATA-06.png
// La imagen gira suavemente mientras el usuario hace scroll.
// degrees: cuántos grados rota durante el recorrido del trigger (+ = horario)
export function useRotateOnScroll(
  ref: RefObject<Element | null>,
  degrees = 40
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        rotation: degrees,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    });
    return () => ctx.revert();
  }, [ref, degrees]);
}

// ─── 2. FADE IN UP ──────────────────────────────────────────────────────────
// El elemento aparece subiendo desde abajo al entrar en pantalla.
// delay: retraso en segundos (útil para escalonar varios elementos)
export function useFadeInUp(
  ref: RefObject<Element | null>,
  delay = 0
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [ref, delay]);
}

// ─── 3. FADE IN DOWN ────────────────────────────────────────────────────────
// El elemento cae desde arriba al entrar en pantalla.
export function useFadeInDown(
  ref: RefObject<Element | null>,
  delay = 0
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: -50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [ref, delay]);
}

// ─── 4. FADE IN FROM SIDE ───────────────────────────────────────────────────
// El elemento entra deslizando desde un lado.
// direction: "left" | "right"
export function useFadeInSide(
  ref: RefObject<Element | null>,
  direction: "left" | "right" = "left",
  delay = 0
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const x = direction === "left" ? -60 : 60;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { x, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [ref, direction, delay]);
}

// ─── 5. SCALE IN ────────────────────────────────────────────────────────────
// El elemento aparece expandiéndose desde el centro.
export function useScaleIn(
  ref: RefObject<Element | null>,
  delay = 0
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { scale: 0.6, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: "back.out(1.7)",
          delay,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [ref, delay]);
}

// ─── 6. PARALLAX ────────────────────────────────────────────────────────────
// El elemento se mueve en Y a una velocidad distinta al scroll (efecto profundidad).
// yOffset: cuántos px se desplaza (negativo = sube, positivo = baja)
export function useParallax(
  ref: RefObject<Element | null>,
  yOffset = -40
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: yOffset,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [ref, yOffset]);
}

// ─── 7. FLOAT (bucle suave infinito) ────────────────────────────────────────
// El elemento flota arriba y abajo suavemente, sin scroll.
// Ideal para flores decorativas estáticas.
export function useFloat(
  ref: RefObject<Element | null>,
  amplitude = 8,
  duration = 3.5
) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: `-=${amplitude}`,
        duration,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [ref, amplitude, duration]);
}

// ─── 8. PULSE (latido suave infinito) ───────────────────────────────────────
// El elemento crece y encoge ligeramente. Ideal para monogramas o iconos.
export function usePulse(
  ref: RefObject<Element | null>,
  scale = 1.06,
  duration = 2.5
) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        scale,
        duration,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, [ref, scale, duration]);
}

// ─── 9. TEXT REVEAL ─────────────────────────────────────────────────────────
// Cada hijo directo del elemento aparece escalonado al entrar en pantalla.
// Ideal para h1, h2 o un <div> que contenga varios <p>.
export function useTextReveal(
  ref: RefObject<Element | null>,
  stagger = 0.15
) {
  useEffect(() => {
    register();
    if (!ref.current) return;
    const children = ref.current.children;
    if (!children.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        Array.from(children),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [ref, stagger]);
}

// ─── 10. ZOOM PULSE (zoom in/out infinito) ──────────────────────────────────
// La imagen escala suavemente hacia adentro y vuelve, en bucle infinito.
// Ideal para fotos de fondo o retratos destacados.
// fromScale: escala inicial, toScale: escala máxima, duration: duración de cada ciclo
export function useZoomPulse(
  ref: RefObject<Element | null>,
  fromScale = 1,
  toScale = 1.08,
  duration = 8
) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { scale: fromScale },
        {
          scale: toScale,
          duration,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        }
      );
    });
    return () => ctx.revert();
  }, [ref, fromScale, toScale, duration]);
}

// ─── 11. STAGGER LIST ───────────────────────────────────────────────────────
// Anima un array de refs (ej: tarjetas) apareciendo en cascada.
export function useStaggerList(
  refs: RefObject<(Element | null)[]>,
  stagger = 0.18
) {
  useEffect(() => {
    register();
    const els = refs.current?.filter(Boolean) as Element[];
    if (!els?.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        els,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: els[0],
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
    return () => ctx.revert();
  }, [refs, stagger]);
}
