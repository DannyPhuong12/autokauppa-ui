function SearchBar({ searchTerm, setSearchTerm, sortBy, setSortBy }) {
  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
      <input
        type="text"
        placeholder="Hae merkkiä tai mallia"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '10px', minWidth: '250px' }}
      />

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        style={{ padding: '10px' }}
      >
        <option value="">Ei lajittelua</option>
        <option value="price-asc">Hinta nouseva</option>
        <option value="price-desc">Hinta laskeva</option>
        <option value="year-asc">Vuosi nouseva</option>
        <option value="year-desc">Vuosi laskeva</option>
      </select>
    </div>
  );
}

export default SearchBar;