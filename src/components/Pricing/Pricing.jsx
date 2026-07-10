import "./Pricing.css";
import { Check } from "lucide-react";

const plans = [
  {
    title: "Free",
    price: "₹0",
    period: "/month",
    featured: false,
    features: [
      "1 AI Beauty Analysis",
      "Basic Shade Match",
      "Skin Tone Detection",
      "Community Support",
    ],
  },
  {
    title: "Pro",
    price: "₹499",
    period: "/month",
    featured: true,
    features: [
      "Unlimited AI Analysis",
      "Luxury Product Matching",
      "Foundation & Lipstick AI",
      "Outfit Colour Suggestions",
      "Save Beauty Reports",
      "Priority Support",
    ],
  },
  {
    title: "Enterprise",
    price: "Custom",
    period: "",
    featured: false,
    features: [
      "Beauty Brands",
      "Salon Dashboard",
      "API Access",
      "Dedicated Manager",
    ],
  },
];

function Pricing() {
  return (
    <section className="pricing">

      <div className="container">

        <div className="pricing-header">

          <span className="section-tag">
            PRICING
          </span>

          <h2>
            Choose Your
            <br />
            Beauty Journey
          </h2>

        </div>

        <div className="pricing-grid">

          {plans.map((plan) => (

            <div
              key={plan.title}
              className={`price-card ${plan.featured ? "featured" : ""}`}
            >

              {plan.featured && (
                <div className="popular-tag">
                  MOST POPULAR
                </div>
              )}

              <h3>{plan.title}</h3>

              <div className="price">

                {plan.price}

                <span>{plan.period}</span>

              </div>

              <ul>

                {plan.features.map((feature) => (

                  <li key={feature}>

                    <Check size={18}/>

                    {feature}

                  </li>

                ))}

              </ul>

              <button className="primary-btn">
                Get Started
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Pricing;