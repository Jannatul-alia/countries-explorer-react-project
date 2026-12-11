import { createContext, useContext, useEffect, useState, useCallback } from "react";

const CountriesContext = createContext(null);

export function CountriesProvider({ children }) {
  const [countries, setCountries] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState("");

  const loadCountries = useCallback(async () => {
    setStatus("loading");
    setError("");
    try {
      // public/countries.json theke data fetch kora hocche (base path shoho)
      const res = await fetch(`${import.meta.env.BASE_URL}countries.json`);
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data = await res.json();
      // Loading state ta chokhe pore tai choto ekta delay
      await new Promise((r) => setTimeout(r, 600));
      setCountries(data.countries);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Could not load countries");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadCountries();
  }, [loadCountries]);

  return (
    <CountriesContext.Provider value={{ countries, status, error, reload: loadCountries }}>
      {children}
    </CountriesContext.Provider>
  );
}

export function useCountries() {
  const ctx = useContext(CountriesContext);
  if (!ctx) throw new Error("useCountries must be used inside CountriesProvider");
  return ctx;
}