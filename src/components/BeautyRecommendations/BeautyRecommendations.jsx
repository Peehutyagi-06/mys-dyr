import "./BeautyRecommendations.css";
import {
  ScanFace,
  Palette,
  Sparkles,
  Shirt,
  Droplets,
} from "lucide-react";

function BeautyRecommendations() {
  return (
    <section className="beauty-report">

      <div className="container beauty-report-container">

        {/* LEFT */}

        <div className="report-left">

          <span className="section-tag">
            AI BEAUTY REPORT
          </span>

          <h2>
            Your Personal
            <br />
            Beauty Profile
          </h2>

          <p>
            Every recommendation is generated using your facial features,
            skin tone and undertone to create a completely personalised
            beauty experience.
          </p>

          <div className="report-list">

            <div className="report-item">

              <ScanFace size={24}/>

              <div>

                <h4>Skin Tone</h4>

                <span>Warm Beige</span>

              </div>

            </div>

            <div className="report-item">

              <Palette size={24}/>

              <div>

                <h4>Undertone</h4>

                <span>Neutral Warm</span>

              </div>

            </div>

            <div className="report-item">

              <Droplets size={24}/>

              <div>

                <h4>Foundation</h4>

                <span>Armani Luminous Silk 5.5</span>

              </div>

            </div>

            <div className="report-item">

              <Sparkles size={24}/>

              <div>

                <h4>Lipstick</h4>

                <span>Charlotte Tilbury Pillow Talk</span>

              </div>

            </div>

            <div className="report-item">

              <Shirt size={24}/>

              <div>

                <h4>Best Colours</h4>

                <span>Champagne • Olive • Emerald</span>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="report-card">

          <div className="report-header">

            <span>AI Match Score</span>

            <h1>99.2%</h1>

          </div>

          <div className="score-circle">

            <div className="score-inner">

              <span>AI</span>

            </div>

          </div>

          <div className="report-footer">

            <div>

              <h4>Luxury Match</h4>

              <p>Premium Beauty Intelligence</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default BeautyRecommendations;