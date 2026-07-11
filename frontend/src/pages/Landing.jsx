import { Navbar } from "@/components/Navbar";
import ScrollyTelling from "@/sections/ScrollyTelling";
import CTASection from "@/sections/CTASection";
import Footer from "@/sections/Footer";

export default function Landing() {
  return (
    <main data-testid="landing-page">
      <Navbar />
      <ScrollyTelling />
      <CTASection />
      <Footer />
    </main>
  );
}
