import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { CountriesProvider } from "./context/CountriesContext.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CountriesProvider>
        <App />
      </CountriesProvider>
    </BrowserRouter>
  </React.StrictMode>
);
