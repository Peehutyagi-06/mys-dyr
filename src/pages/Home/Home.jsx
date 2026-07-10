import "./Home.css";

import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import FeatureSection from "../../components/FeatureSection/FeatureSection";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import AIShowcase from "../../components/AIShowcase/AIShowcase";
import BeautyRecommendations from "../../components/BeautyRecommendations/BeautyRecommendations";
import AIAnalyzer from "../../components/AIAnalyzer/AIAnalyzer";
import Testimonials from "../../components/Testimonials/Testimonials";
import Pricing from "../../components/Pricing/Pricing";
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureSection />
      <HowItWorks />
      <AIShowcase />
      <BeautyRecommendations />
      <AIAnalyzer />
      <Testimonials />
      <Pricing />
      <Footer />
    </>
  );
}

export default Home;