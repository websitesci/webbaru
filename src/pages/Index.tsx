import { lazy, Suspense } from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import Footer from "@/components/landing/Footer";

// Lazy-load all below-fold sections to reduce initial JS bundle
const BlueThreadSection = lazy(() => import("@/components/landing/BlueThreadSection"));
const JenjangSection = lazy(() => import("@/components/landing/JenjangSection"));
const BoardingSection = lazy(() => import("@/components/landing/BoardingSection"));
const FasilitasSection = lazy(() => import("@/components/landing/FasilitasSection"));
const WawasanSlider = lazy(() => import("@/components/landing/WawasanSlider"));
const TestimonialsSection = lazy(() => import("@/components/landing/TestimonialsSection"));
const TrustBar = lazy(() => import("@/components/landing/TrustBar"));
const CTASection = lazy(() => import("@/components/landing/CTASection"));

const Index = () => {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <Suspense fallback={null}>
          <div className="cv-auto">
            <BlueThreadSection />
          </div>
          <div className="cv-auto">
            <JenjangSection />
          </div>
          <div className="cv-auto">
            <BoardingSection />
          </div>
          <div className="cv-auto">
            <FasilitasSection />
          </div>
          <div className="cv-auto">
            <WawasanSlider />
          </div>
          <div className="cv-auto">
            <TestimonialsSection />
          </div>
          <div className="cv-auto">
            <TrustBar />
          </div>
          <div className="cv-auto">
            <CTASection />
          </div>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
