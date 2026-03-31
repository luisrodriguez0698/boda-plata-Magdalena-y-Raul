import Hero from "@/components/Hero";
import Verse from "@/components/Verse";
import Itinerary from "@/components/Itinerary";
import DressCode from "@/components/DressCode";
import Hotels from "@/components/Hotels";
import Gifts from "@/components/Gifts";
import RSVPWhatsApp from "@/components/RSVPWhatsApp";
import PhotoGallery from "@/components/PhotoGallery";
import Footer from "@/components/Footer";
import OrnamentalDivider from "@/components/OrnamentalDivider";
import AudioPlayerClient from "@/components/AudioPlayerClient";

export default function Page() {
  return (
    <main className="relative min-h-screen bg-boda-beige">
      {/* Contenedor mobile-first centrado */}
      <div className="max-w-md mx-auto overflow-hidden">
        {/* ─── Hero ─── */}
        <Hero />

        {/* ─── Versículo ─── */}
        {/* <OrnamentalDivider /> */}
        <Verse />

        {/* ─── Itinerario ─── */}
        {/* <OrnamentalDivider /> */}
        <Itinerary />

        {/* ─── Dress Code ─── */}
        {/* <OrnamentalDivider /> */}
        <DressCode />

        {/* ─── Galería ─── */}
        <PhotoGallery />

        {/* ─── Mesa de Regalos ─── */}
        <Gifts />

        {/* ─── Confirmar asistencia ─── */}
        <RSVPWhatsApp />

        {/* ─── Hospedaje ─── */}
        {/* <OrnamentalDivider /> */}
        <Hotels />

        {/* ─── Footer ─── */}
        <Footer />
      </div>

      {/* Reproductor flotante */}
      <AudioPlayerClient />
    </main>
  );
}
