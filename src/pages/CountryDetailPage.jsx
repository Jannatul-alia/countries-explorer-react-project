import { useParams, useNavigate, Link } from "react-router-dom";
import { useCountries } from "../context/CountriesContext.jsx";
import { Loading, ErrorState } from "../components/StatusMessage.jsx";
import { flagUrl, formatNumber } from "../utils.js";

export default function CountryDetailPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const { countries, status, error, reload } = useCountries();

  if (status === "loading") return <Loading />;
  if (status === "error") return <ErrorState message={error} onRetry={reload} />;

  const country = countries.find((c) => c.code.toLowerCase() === code.toLowerCase());

  if (!country) {
    return (
      <div className="status">
        <div className="status-icon">🗺️</div>
        <p>No country with code “{code}”.</p>
        <Link to="/" className="btn">Back to all countries</Link>
      </div>
    );
  }

  return (
    <article className="detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      <img className="detail-flag" src={flagUrl(country.code)} alt={`Flag of ${country.name}`} />
      <h1>{country.name}</h1>
      <dl className="detail-stats">
        <div><dt>Capital</dt><dd>{country.capital}</dd></div>
        <div><dt>Population</dt><dd>{formatNumber(country.population)}</dd></div>
        <div><dt>Region</dt><dd>{country.region}</dd></div>
        <div><dt>Currency</dt><dd>{country.currency}</dd></div>
        <div><dt>Country code</dt><dd>{country.code}</dd></div>
      </dl>
    </article>
  );
}
