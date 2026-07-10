import "./HowItWorks.css";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Upload Your Selfie",
      text: "Take or upload a clear photo for AI analysis.",
    },
    {
      number: "02",
      title: "AI Detects Your Beauty Profile",
      text: "We identify skin tone, undertone, facial features and skin type.",
    },
    {
      number: "03",
      title: "Get Personalized Matches",
      text: "Receive makeup, skincare and outfit recommendations curated only for you.",
    },
  ];

  return (
    <section className="how-it-works">
      <div className="container">

        <p className="section-tag">HOW IT WORKS</p>

        <h2>
          Luxury Beauty.
          <br />
          Powered by AI.
        </h2>

        <div className="steps">

          {steps.map((step) => (
            <div className="step-card" key={step.number}>

              <span>{step.number}</span>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;