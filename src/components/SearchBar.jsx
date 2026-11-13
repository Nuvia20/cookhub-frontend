function SearchBar({ value, onChange, placeholder = 'Buscar recetas...' }) {
  return (
    <label className="searchbar" aria-label="Buscar recetas">
      <span className="search-icon">⌕</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

export default SearchBar;
