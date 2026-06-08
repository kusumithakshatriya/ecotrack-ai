import { useState } from "react";
import CarbonCalculator from "../components/CarbonCalculator";
import Challenges from "../components/Challenges";
import History from "../components/History";
import ThemeToggle from "../components/ThemeToggle";

function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <ThemeToggle
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <header className="hero">
        <h1>🌍 EcoTrack AI</h1>

        <p className="subtitle">
          Understand, Track and Reduce Your Carbon Footprint
        </p>

        <div className="hero-stats">
          <div className="stat-card">
            <h3>100+</h3>
            <p>Users Impacted</p>
          </div>

          <div className="stat-card">
            <h3>50%</h3>
            <p>Emission Awareness</p>
          </div>

          <div className="stat-card">
            <h3>AI Powered</h3>
            <p>Recommendations</p>
          </div>
        </div>
      </header>

      <main>
        <CarbonCalculator />

        <Challenges />

        <History />
      </main>

      <footer className="footer">
        <p>
          🌱 Small actions today create a greener tomorrow.
        </p>

        <p>
          EcoTrack AI © 2026 | Carbon Footprint Awareness Platform
        </p>
      </footer>
    </div>
  );
}

export default Home;