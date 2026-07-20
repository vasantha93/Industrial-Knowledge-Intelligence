import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", searches: 20 },
  { day: "Tue", searches: 35 },
  { day: "Wed", searches: 28 },
  { day: "Thu", searches: 42 },
  { day: "Fri", searches: 55 },
  { day: "Sat", searches: 38 },
  { day: "Sun", searches: 30 },
];

function AIActivityChart() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-full">
      <h2 className="text-2xl font-bold mb-6">
        AI Search Activity
      </h2>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="searches"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AIActivityChart;