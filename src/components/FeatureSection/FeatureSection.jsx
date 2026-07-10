import "./FeatureSection.css";

import { Sparkles, ScanFace, Shirt, Gem } from "lucide-react";

import SectionTitle from "../Common/SectionTitle";
import PremiumCard from "../Common/PremiumCard";

const features = [
  {
    category: "AI FOUNDATION",
    title: "Makeup Match",
    description:
      "Instantly discover your perfect foundation, concealer, blush and lipstick shades with precision AI analysis.",
    icon: <Sparkles size={38} strokeWidth={1.5} />,
  },
  {
    category: "SKIN INTELLIGENCE",
    title: "Skin Analysis",
    description:
      "Analyze your skin type, undertones and texture to build a personalised skincare routine.",
    icon: <ScanFace size={38} strokeWidth={1.5} />,
  },
  {
    category: "SMART STYLING",
    title: "Outfit Match",
    description:
      "Receive colour palettes and outfit recommendations that naturally complement your complexion.",
    icon: <Shirt size={38} strokeWidth={1.5} />,
  },
  {
    category: "LUXURY BEAUTY",
    title: "Luxury Dupes",
    description:
      "Find premium beauty products and luxury alternatives perfectly suited to your beauty profile.",
    icon: <Gem size={38} strokeWidth={1.5} />,
  },
];

function FeatureSection() {
  return (
    <section className="feature-section" id="features">
      <div className="container">

        <SectionTitle
          subtitle="AI BEAUTY EXPERIENCE"
          title="Discover Everything MYS Can Do"
        />

        <p className="feature-description">
          MYS combines Artificial Intelligence with luxury beauty expertise
          to create personalised makeup, skincare and styling experiences
          designed exclusively for you.
        </p>

        <div className="feature-grid">
          {features.map((feature) => (
            <PremiumCard
              key={feature.title}
              category={feature.category}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeatureSection;