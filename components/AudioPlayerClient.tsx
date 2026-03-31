"use client";

import dynamic from "next/dynamic";

const AudioPlayer = dynamic(() => import("@/components/AudioPlayer"), {
  ssr: false,
});

export default function AudioPlayerClient() {
  return <AudioPlayer />;
}
