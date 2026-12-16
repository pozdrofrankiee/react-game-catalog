function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search" className="visually-hidden">Szukaj po tytule</label>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="10" cy="10" r="7" />
        <path d="M15 15L21 21" strokeLinecap="round" />
      </svg>
      <input
        id="search"
        type="search"
        className="form-control search-input"
        placeholder="Wpisz tytuł gry…"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
