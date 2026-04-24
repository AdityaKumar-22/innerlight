import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MethodologySection from "@/components/MethodologySection";
import ApproachSection from "@/components/ApproachSection";
import HealingSection from "@/components/HealingSection";
import InnerLightSection from "@/components/InnerLightSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MethodologySection />
      <ApproachSection />
      <HealingSection />
      <InnerLightSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
