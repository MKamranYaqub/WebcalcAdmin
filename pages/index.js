import { useEffect, useState } from "react";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadConfigs() {
      try {
        const [ratesRes, criteriaRes] = await Promise.all([
          fetch("/api/rates"),
          fetch("/api/criteria"),
        ]);
        const [rates, criteria] = await Promise.all([
          ratesRes.json(),
          criteriaRes.json(),
        ]);

        window.RATES_DATA = rates;
        window.CRITERIA_CONFIG = criteria;
        setLoaded(true);
      } catch (err) {
        console.error("Failed to load configs:", err);
      }
    }

    loadConfigs();
  }, []);

  if (!loaded) {
    return (
      <div style={{
        fontFamily: "system-ui, sans-serif",
        padding: "60px",
        textAlign: "center",
      }}>
        <h2>Loading Calculator…</h2>
        <p style={{ color: "#666" }}>Fetching configuration files…</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "system-ui, sans-serif" }}>
      <header style={{ textAlign: "center", padding: "20px" }}>
        <h1>🏠 MFS BTL Calculator</h1>
        <p style={{ color: "#555" }}>
          Rates & Criteria loaded dynamically from JSON.
        </p>
      </header>

      <div id="root"></div>
      <script type="text/babel" src="/calc.js"></script>
    </div>
  );
}
