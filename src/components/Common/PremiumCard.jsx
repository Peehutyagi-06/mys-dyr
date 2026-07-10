import "./PremiumCard.css";

function PremiumCard({
  category,
  title,
  description,
  icon,
  link = "#",
}) {
  return (
    <article className="premium-card">
      <div className="premium-icon">
        {icon}
      </div>

      <span className="premium-category">
        {category}
      </span>

      <h3>{title}</h3>

      <p>{description}</p>

      <a href={link} className="premium-link">
        Explore →
      </a>
    </article>
  );
}

export default PremiumCard;