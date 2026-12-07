import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ApologySection from "@/components/ApologySection";
import LanguageSection from "@/components/LanguageSection";
import ForgivenessSection from "@/components/ForgivenessSection";
import FinalSection from "@/components/FinalSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ApologySection />
        <LanguageSection />
        <ForgivenessSection />
      </main>
      <FinalSection />
    </div>
  );
}
