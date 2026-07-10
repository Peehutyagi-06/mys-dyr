import "./AIAnalyzer.css";
import { Upload, Image as ImageIcon, Sparkles } from "lucide-react";
import { useState } from "react";

function Analyzer() {

  const [image, setImage] = useState(null);

  const handleImage = (e) => {

    const file = e.target.files[0];

    if(file){

      setImage(URL.createObjectURL(file));

    }

  };

  return (

    <section className="analyzer-page">

      <div className="container">

        <span className="section-subtitle">
          AI BEAUTY ANALYZER
        </span>

        <h1 className="section-title">
          Discover Your Perfect Beauty Match
        </h1>

        <p className="section-description">
          Upload one clear selfie and let MYS build your personalised beauty profile.
        </p>

        <div className="upload-box">

          {image ? (

            <img
              src={image}
              alt="Preview"
              className="preview-image"
            />

          ) : (

            <>
              <Upload size={60} />

              <h3>Upload Your Selfie</h3>

              <p>PNG • JPG • JPEG</p>

            </>

          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

        </div>

        <button className="primary-btn analyze-btn">

          <Sparkles size={20}/>

          Analyze My Beauty

        </button>

      </div>

    </section>

  );

}

export default Analyzer;