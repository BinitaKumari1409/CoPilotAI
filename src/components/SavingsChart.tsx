
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface SavingsChartProps {
  currentCost: number;
  optimizedCost: number;
}

function SavingsChart({
  currentCost,
  optimizedCost,
}: SavingsChartProps) {
  const monthlySavings = Math.max(0, currentCost - optimizedCost);

  const data = [
    {
      name: "Monthly Cost",
      current: currentCost,
      optimized: optimizedCost,
      savings: monthlySavings,
    },
  ];

  return (
    <div className="chart-container">
      <h2>Monthly Cost & Savings Comparison</h2>
      <p>Compare current spending, optimized spending and savings.</p>

      <h3>Monthly Savings: ${monthlySavings.toFixed(2)}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#394762" />
          <XAxis dataKey="name" stroke="#ffffff" />
          <YAxis stroke="#ffffff" />

          <Tooltip
            formatter={(value) => `$${Number(value).toFixed(2)}`}
            contentStyle={{
              background: "#151d32",
              border: "1px solid #51417d",
              borderRadius: "8px",
              color: "#ffffff",
            }}
          />

          <Legend />

          <Bar
            dataKey="current"
            name="Current Cost"
            fill="#9875ff"
            radius={[6, 6, 0, 0]}
          />

          <Bar
            dataKey="optimized"
            name="Optimized Cost"
            fill="#4ade80"
            radius={[6, 6, 0, 0]}
          />

          <Bar
            dataKey="savings"
            name="Monthly Savings"
            fill="#38bdf8"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SavingsChart;
