import "./AIPreview.css";

function AIPreview() {
  return (
    <section className="ai-preview">

      <div className="container">

        <p className="section-tag">
          LIVE AI PREVIEW
        </p>

        <h2>
          See How MYS Understands
          <br />
          Your Beauty
        </h2>

        <div className="preview-box">

          <div className="preview-left">

            <div className="upload-box">

              <h3>Upload Selfie</h3>

              <p>
                Your image will appear here.
              </p>

            </div>

          </div>

          <div className="preview-right">

            <div className="analysis-card">

              <h4>AI Analysis</h4>

              <ul>

                <li>✓ Skin Tone</li>

                <li>✓ Undertone</li>

                <li>✓ Skin Type</li>

                <li>✓ Foundation Match</li>

                <li>✓ Lipstick Match</li>

                <li>✓ Outfit Palette</li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AIPreview;