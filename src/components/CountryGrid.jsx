import CountryCard from "./CountryCard.jsx";

export default function CountryGrid({ countries }) {
  return (
    <div className="country-grid">
      {countries.map((c) => (
        <CountryCard key={c.code} country={c} />
      ))}
    </div>
  );
}
