import Navbar from "@/components/layout/Navbar";
import HeroCarousel from "@/components/sections/HeroCarousel";
import GenerateSection from "@/components/sections/GenerateSection";
import ExtraSections from "@/components/sections/ExtraSections";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <Navbar />
      <main className="flex-1 overflow-y-auto">
        <HeroCarousel />
        <GenerateSection />
        <ExtraSections />
      </main>
    </div>
  );
}
