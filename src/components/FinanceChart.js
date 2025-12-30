import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function FinanceChart({ income, expense }) {
  const data = {
    labels: ["Income", "Expense"],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ["#16a34a", "#dc2626"],
      },
    ],
  };

  return (
    <div style={{ maxWidth: "300px", margin: "20px auto" }}>
      <h3 style={{ textAlign: "center" }}>Income vs Expense</h3>
      <Pie data={data} />
    </div>
  );
}

export default FinanceChart;
