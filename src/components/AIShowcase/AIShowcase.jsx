import "./AIShowcase.css";
import {
  ScanFace,
  Sparkles,
  Palette,
} from "lucide-react";

function AIShowcase() {
  return (
    <section className="ai-showcase">

      <div className="container ai-showcase-container">

        {/* LEFT */}

        <div className="ai-showcase-content">

          <span className="section-tag">
            LIVE AI EXPERIENCE
          </span>

          <h2>
            Your Personal
            <br />
            Beauty Intelligence
          </h2>

          <p>
            Upload one selfie and let MYS analyse your skin tone,
            undertone and facial features to generate luxury beauty
            recommendations curated exclusively for you.
          </p>

          <div className="ai-feature-list">

            <div className="ai-feature">

              <div className="ai-feature-icon">
                <ScanFace size={26} />
              </div>

              <div className="ai-feature-text">
                <h4>AI Face Scan</h4>
                <p>Advanced facial mapping with precision detection.</p>
              </div>

            </div>

            <div className="ai-feature">

              <div className="ai-feature-icon">
                <Palette size={26} />
              </div>

              <div className="ai-feature-text">
                <h4>Shade Detection</h4>
                <p>Perfect foundation and undertone matching.</p>
              </div>

            </div>

            <div className="ai-feature">

              <div className="ai-feature-icon">
                <Sparkles size={26} />
              </div>

              <div className="ai-feature-text">
                <h4>Luxury Recommendations</h4>
                <p>Beauty products selected specifically for you.</p>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="ai-preview">

          <div className="ai-preview-card">

            <div className="ai-preview-image">

              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900"
                alt="Beauty AI"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AIShowcase;