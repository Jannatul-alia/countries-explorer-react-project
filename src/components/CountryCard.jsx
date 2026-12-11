import { Link } from "react-router-dom";
import { flagUrl, formatNumber } from "../utils.js";

export default function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.code}`} className="country-card">
      <img src={flagUrl(country.code, 320)} alt={`Flag of ${country.name}`} loading="lazy" />
      <div className="card-body">
        <h3>{country.name}</h3>
        <p>{country.capital}</p>
        <p className="muted">{formatNumber(country.population)} people</p>
      </div>
    </Link>
  );
}
