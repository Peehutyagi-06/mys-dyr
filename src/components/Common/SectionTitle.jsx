import "./SectionTitle.css";

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-title-wrapper">

      <span className="section-subtitle">
        {subtitle}
      </span>

      <h2 className="section-title">
        {title}
      </h2>

    </div>
  );
}

export default SectionTitle;