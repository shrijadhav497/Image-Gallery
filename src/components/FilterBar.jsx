function FilterBar({
  activeCategory,
  setActiveCategory,
  search,
  setSearch,
}) {
  const categories = [
    "All",
    "Nature",
    "Travel",
    "Food",
    "Technology",
  ];

  return (
    <section className="toolbar">
      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "filter active"
                : "filter"
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="search-box">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Search images..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button
            className="clear-search"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </section>
  );
}

export default FilterBar;