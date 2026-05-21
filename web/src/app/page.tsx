import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ProductsSection } from "@/components/products-section";
import { BuilderSection } from "@/components/builder-section";
import { FinancialsSection } from "@/components/financials-section";
import { TimelineSection } from "@/components/timeline-section";
import { EquipmentSection } from "@/components/equipment-section";
import { TeamSection } from "@/components/team-section";
import { MarketingSection } from "@/components/marketing-section";
import { DirectorySection } from "@/components/directory-section";
import { GlobalMarketSection } from "@/components/global-market-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <BuilderSection />
      <FinancialsSection />
      <TimelineSection />
      <EquipmentSection />
      <TeamSection />
      <MarketingSection />
      <GlobalMarketSection />
      <DirectorySection />
      <Footer />
    </main>
  );
}
