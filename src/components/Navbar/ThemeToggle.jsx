import { useTheme } from "../../context/ThemeContext";

function ThemeToggle() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle Theme"
    >
      {darkMode ? "☀︎ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;