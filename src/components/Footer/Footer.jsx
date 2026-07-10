import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-logo">
          <h2>MYS</h2>
          <p>Match Your Shade</p>
        </div>

        <div className="footer-links">

          <a href="mailto:info@matchyourshade.in">
            📧 info@matchyourshade.in
          </a>

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            💼 Match Your Shade LinkedIn
          </a>

          <a
            href="#"
            target="_blank"
            rel="noreferrer"
          >
            🌐 www.matchyourshade.in
          </a>

        </div>

        <div className="footer-bottom">
          © 2026 Match Your Shade. Built with ❤️ by Pihu Tyagi.
        </div>

      </div>

    </footer>
  );
}

export default Footer;