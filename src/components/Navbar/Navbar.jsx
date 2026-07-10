import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* ================= Navbar ================= */}

      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <div className="container navbar-container">

          {/* Left */}

          <div className="navbar-left">

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Menu"
            >
              <div className={`hamburger ${menuOpen ? "open" : ""}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>

            <Link to="/" className="logo">
              MYS
            </Link>

          </div>

          {/* Right */}

          <div className="nav-buttons">

            <ThemeToggle />

            <Link
              to="/login"
              className="login-btn"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="signup-btn"
            >
              Sign Up
            </Link>

          </div>

        </div>
      </header>

      {/* Overlay */}

      <div
        className={`overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      ></div>

      {/* Side Menu */}

      <aside className={`side-menu ${menuOpen ? "active" : ""}`}>

        <div className="menu-top">

          <h2>MYS</h2>

          <button
            className="close-menu"
            onClick={closeMenu}
          >
            ✕
          </button>

        </div>

        <nav>

          <ul>

            <li>
              <Link to="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            <li>
              <a href="#features" onClick={closeMenu}>
                AI Features
              </a>
            </li>

            <li>
              <Link to="/about" onClick={closeMenu}>
                About
              </Link>
            </li>

            <li>
              <a href="#pricing" onClick={closeMenu}>
                Pricing
              </a>
            </li>

          </ul>

        </nav>

        <div className="menu-bottom">

          <Link
            to="/login"
            onClick={closeMenu}
          >
            Login
          </Link>

          <Link
            to="/signup"
            onClick={closeMenu}
          >
            Sign Up
          </Link>

        </div>

      </aside>
    </>
  );
}

export default Navbar;