import "./Founder.css";
import founder from "../../assets/founder.jpg";

function Founder() {
  return (
    <section className="founder">

      <div className="container founder-container">

        <div className="founder-image">

          <img
            src={founder}
            alt="Founder"
          />

        </div>

        <div className="founder-content">

          <span className="section-tag">
            FOUNDER'S STORY
          </span>

          <h2>
            Built From A
            <br />
            Personal Problem.
          </h2>

          <p>
            Hi, I'm <strong>Pihu Tyagi</strong>, the founder of Match Your Shade.
          </p>

          <p>
            Finding the perfect makeup shade online has always been frustrating.
            Every brand uses different shade names, different undertones and
            inconsistent recommendations.
          </p>

          <p>
            That's why I started building MYS — an AI-powered beauty platform
            that helps everyone discover products perfectly matched to their
            unique skin tone, undertone and personal style.
          </p>

          <button className="primary-btn">
            Learn More
          </button>

        </div>

      </div>

    </section>
  );
}

export default Founder;