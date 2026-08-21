function Header({ darkMode, setDarkMode }) {
  return (
    <header className="hero">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span>Vista Gallery</span>
        </div>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </nav>

      <div className="hero-content">
        <span className="hero-label">
          CURATED COLLECTION
        </span>

        <h1>
          Discover the
          <span> extraordinary.</span>
        </h1>

        <p>
          Explore a carefully curated collection of
          nature, travel, food and technology photography.
        </p>
      </div>
    </header>
  );
}

export default Header;