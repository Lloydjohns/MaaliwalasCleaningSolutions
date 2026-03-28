import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import ProblemSolution from "@/components/home/ProblemSolution";
import HowItWorks from "@/components/home/HowItWorks";
import ServicesGrid from "@/components/home/ServicesGrid";
import Stats from "@/components/home/Stats";
import BeforeAfter from "@/components/home/BeforeAfter";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import TrustSection from "@/components/home/TrustSection";
import ServiceArea from "@/components/home/ServiceArea";
import FinalCTA from "@/components/home/FinalCTA";

const Index = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <ServicesGrid />
        <Stats />
        <BeforeAfter />
        <Testimonials />
        <Pricing />
        <TrustSection />
        <ServiceArea />
        <FinalCTA />
      </main>
      <Footer />
      {/* Spacer for mobile bottom CTA */}
      <div className="h-20 md:hidden" />
    </>
  );
};

export default Index;
