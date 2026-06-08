import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function EmissionChart({ transport, electricity, food }) {
  const data = {
    labels: ["Transport", "Electricity", "Food"],
    datasets: [
      {
        label: "CO₂ Emissions",
        data: [transport, electricity, food]
      }
    ]
  };

  return (
    <div className="card">
      <h2>Emission Breakdown</h2>
      <Bar data={data} />
    </div>
  );
}

export default EmissionChart;