import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { ProductsSection } from "@/components/products-section";
import { FinancialsSection } from "@/components/financials-section";
import { TimelineSection } from "@/components/timeline-section";
import { TeamSection } from "@/components/team-section";
import { MarketingSection } from "@/components/marketing-section";
import { DirectorySection } from "@/components/directory-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <FinancialsSection />
      <TimelineSection />
      <TeamSection />
      <MarketingSection />
      <DirectorySection />
      <Footer />
    </main>
  );
}
