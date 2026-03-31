"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";
import { cn } from "@/lib/cn";

// Encode filename with special characters
const AUDIO_SRC =
  "/Recursos/Musica/C%C3%B3mo%20suena%20Regalo%20de%20Dios%20de%20Juli%C3%B3n%20%C3%81lvarez%20en%20Saxof%C3%B3n.mp3";

export default function AudioPlayer() {
  const howlRef = useRef<import("howler").Howl | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    import("howler").then(({ Howl }) => {
      if (cancelled) return;
      howlRef.current = new Howl({
        src: [AUDIO_SRC],
        loop: true,
        volume: 0.6,
        onload: () => setLoaded(true),
        onplay: () => setPlaying(true),
        onpause: () => setPlaying(false),
        onstop: () => setPlaying(false),
      });
    });

    return () => {
      cancelled = true;
      howlRef.current?.unload();
    };
  }, []);

  const toggle = () => {
    if (!howlRef.current) return;
    if (playing) {
      howlRef.current.pause();
    } else {
      howlRef.current.play();
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pausar música" : "Reproducir música"}
      className={cn(
        "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg",
        "flex items-center justify-center transition-all duration-300",
        "bg-[#765812] hover:bg-boda-gold-light active:scale-95",
        playing && "animate-pulse-soft",
        !loaded && "opacity-60 cursor-wait"
      )}
    >
      {playing ? (
        <Pause className="w-5 h-5 text-white" strokeWidth={2.5} />
      ) : (
        <Music className="w-5 h-5 text-white" strokeWidth={2.5} />
      )}

      {/* Ripple ring when playing */}
      {playing && (
        <span className="absolute inset-0 rounded-full border-2 border-boda-gold/50 animate-ping" />
      )}
    </button>
  );
}
