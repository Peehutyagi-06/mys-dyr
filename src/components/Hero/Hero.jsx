import "./Hero.css";
import heroImage from "../../assets/hero.png";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">

      {/* Background Glow */}
      <div className="hero-glow hero-glow-left"></div>
      <div className="hero-glow hero-glow-right"></div>

      <div className="container hero-container">

        {/* Left Content */}
        <div className="hero-content">

          <span className="hero-badge">
            ✨ AI BEAUTY TECHNOLOGY
          </span>

          <h1 className="hero-title">
            Beauty,
            <br />
            <span>Designed Around You.</span>
          </h1>

          <p className="hero-description">
            Experience luxury beauty powered by Artificial Intelligence.
            Discover your perfect foundation, skincare routine,
            lipstick shades, skincare essentials and outfit colours
            curated exclusively for your unique beauty profile.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/analyzer")}
            >
              Discover My Match
            </button>

            <button className="secondary-btn">
              Explore AI
            </button>

          </div>

          <div className="hero-stats">

            <div className="stat-card">
              <h3>500+</h3>
              <p>Beauty Shades</p>
            </div>

            <div className="stat-card">
              <h3>98%</h3>
              <p>AI Accuracy</p>
            </div>

            <div className="stat-card">
              <h3>24/7</h3>
              <p>Smart Analysis</p>
            </div>

          </div>

        </div>

        {/* Right Image */}

        <div className="hero-image">

          <div className="hero-image-wrapper">

            <img
              src={heroImage}
              alt="MYS AI Beauty"
            />

            {/* AI Scan Effect */}

            <div className="scan-line"></div>

            <div className="scan-glow"></div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;