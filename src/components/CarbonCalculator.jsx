import { useState } from "react";
import RecommendationCard from "./RecommendationCard";
import EmissionChart from "./EmissionChart";

function CarbonCalculator() {
  const [km, setKm] = useState("");
  const [electricity, setElectricity] = useState("");
  const [meatMeals, setMeatMeals] = useState("");

  const [result, setResult] = useState(null);
  const [level, setLevel] = useState("");
  const [score, setScore] = useState(0);
  const [badge, setBadge] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  const [transportData, setTransportData] = useState(0);
  const [electricityData, setElectricityData] = useState(0);
  const [foodData, setFoodData] = useState(0);

  const calculate = () => {
    const transport = Number(km) * 0.21;
    const power = Number(electricity) * 0.85;
    const food = Number(meatMeals) * 2.5;

    const total = transport + power + food;

    setResult(total.toFixed(2));

    setTransportData(transport);
    setElectricityData(power);
    setFoodData(food);

    const carbonScore = Math.max(
      0,
      100 - Math.floor(total / 5)
    );

    setScore(carbonScore);

    if (total < 50) {
      setLevel("Green");
      setBadge("🌱 Eco Beginner");
    } else if (total < 120) {
      setLevel("Yellow");
      setBadge("🌿 Green Warrior");
    } else {
      setLevel("Red");
      setBadge("🌍 Climate Hero");
    }

    const tips = [];

    if (transport > 30) {
      tips.push(
        "Use public transportation or carpool to reduce transport emissions."
      );
    }

    if (power > 40) {
      tips.push(
        "Switch to LED bulbs and reduce electricity consumption."
      );
    }

    if (food > 20) {
      tips.push(
        "Reduce meat consumption and include more plant-based meals."
      );
    }

    if (tips.length === 0) {
      tips.push(
        "Excellent! Your carbon footprint is already very low."
      );
    }

    setSuggestions(tips);

    const history =
      JSON.parse(localStorage.getItem("carbonHistory")) || [];

    history.push({
      date: new Date().toLocaleString(),
      total: total.toFixed(2),
      score: carbonScore,
    });

    localStorage.setItem(
      "carbonHistory",
      JSON.stringify(history)
    );
  };

  return (
    <>
      <div className="card">
        <h2>Carbon Footprint Calculator</h2>

        <input
          type="number"
          placeholder="Kilometers Driven"
          value={km}
          onChange={(e) => setKm(e.target.value)}
        />

        <input
          type="number"
          placeholder="Electricity Units Used"
          value={electricity}
          onChange={(e) => setElectricity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Meat Meals Per Week"
          value={meatMeals}
          onChange={(e) => setMeatMeals(e.target.value)}
        />

        <button onClick={calculate}>
          Calculate Footprint
        </button>

        {result && (
          <>
            <div className="card" style={{ marginTop: "20px" }}>
              <h2>Carbon Score</h2>
              <h1>{score}/100</h1>
            </div>

            <h2>Total Carbon Footprint</h2>

            <h1>{result} kg CO₂</h1>

            <div
              className={`status ${level.toLowerCase()}`}
            >
              {level} Impact
            </div>

            <div
              className="card"
              style={{ marginTop: "20px" }}
            >
              <h2>Achievement Badge</h2>
              <h3>{badge}</h3>
            </div>
          </>
        )}
      </div>

      {result && (
        <EmissionChart
          transport={transportData}
          electricity={electricityData}
          food={foodData}
        />
      )}

      {suggestions.length > 0 && (
        <RecommendationCard
          suggestions={suggestions}
        />
      )}
    </>
  );
}

export default CarbonCalculator;