export default function SearchBar({ value, onChange, region, onRegionChange, regions }) {
  return (
    <div className="search-row">
      <label className="search-box">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          placeholder="Search countries..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search countries"
        />
      </label>
      <select
        className="region-select"
        value={region}
        onChange={(e) => onRegionChange(e.target.value)}
        aria-label="Filter by region"
      >
        <option value="All">All regions</option>
        {regions.map((r) => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
    </div>
  );
}
