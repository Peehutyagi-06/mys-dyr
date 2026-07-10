import "./Testimonials.css";

const testimonials = [
  {
    name: "Sarah Williams",
    role: "Beauty Enthusiast",
    review:
      "MYS matched my foundation perfectly. I've never found my shade this accurately before.",
  },
  {
    name: "Aanya Kapoor",
    role: "Makeup Artist",
    review:
      "The AI recommendations saved me hours while selecting products for clients.",
  },
  {
    name: "Emily Carter",
    role: "Fashion Creator",
    review:
      "The outfit colour suggestions completely changed how I style myself.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">

      <div className="container">

        <div className="section-heading">

          <span className="section-tag">
            TESTIMONIALS
          </span>

          <h2>
            Loved by Beauty Lovers
          </h2>

        </div>

        <div className="testimonial-grid">

          {testimonials.map((item) => (

            <div
              className="testimonial-card"
              key={item.name}
            >

              <p>"{item.review}"</p>

              <h3>{item.name}</h3>

              <span>{item.role}</span>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;