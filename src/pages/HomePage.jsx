import { useMemo, useState } from "react";
import { useCountries } from "../context/CountriesContext.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CountryGrid from "../components/CountryGrid.jsx";
import { Loading, EmptyState, ErrorState } from "../components/StatusMessage.jsx";

export default function HomePage() {
  const { countries, status, error, reload } = useCountries();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");

  const regions = useMemo(
    () => [...new Set(countries.map((c) => c.region))].sort(),
    [countries]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return countries.filter((c) => {
      const matchText =
        c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q);
      const matchRegion = region === "All" || c.region === region;
      return matchText && matchRegion;
    });
  }, [countries, query, region]);

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <SearchBar
        value={query}
        onChange={setQuery}
        region={region}
        onRegionChange={setRegion}
        regions={regions}
      />
      <p className="result-count">{filtered.length} of {countries.length} countries</p>
      {filtered.length === 0 ? (
        <EmptyState query={query} onClear={() => { setQuery(""); setRegion("All"); }} />
      ) : (
        <CountryGrid countries={filtered} />
      )}
    </>
  );
}
