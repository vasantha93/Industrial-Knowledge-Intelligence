import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const searchData = [
  { month: "Jan", searches: 120 },
  { month: "Feb", searches: 180 },
  { month: "Mar", searches: 240 },
  { month: "Apr", searches: 300 },
  { month: "May", searches: 270 },
];

const documentData = [
  { name: "PDF", value: 65 },
  { name: "DOCX", value: 20 },
  { name: "Excel", value: 10 },
  { name: "Images", value: 5 },
];

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#ef4444"];

function Analytics() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Analytics
        </h1>

        <p className="text-gray-600 mt-2">
          View industrial document usage and AI search statistics.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6">

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Monthly AI Searches
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={searchData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="searches" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Document Types
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={documentData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {documentData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}

export default Analytics;