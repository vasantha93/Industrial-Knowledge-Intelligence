import StatCard from "../components/StatCard";
import RecentDocuments from "../components/RecentDocuments";
import AIActivityChart from "../components/AIActivityChart";
import RecentSearches from "../components/RecentSearches";
import QuickActions from "../components/QuickActions";

function Dashboard() {
  return (
    <>
      {/* Heading */}
      <h1 className="text-4xl font-bold">
        Welcome 👋
      </h1>

      <p className="text-gray-600 mt-2">
        Industrial Knowledge Intelligence Dashboard
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-4 gap-6 mt-10">
        <StatCard
          title="Documents"
          value="12,450"
          color="text-blue-600"
        />

        <StatCard
          title="AI Searches"
          value="8,230"
          color="text-green-600"
        />

        <StatCard
          title="Reports"
          value="452"
          color="text-purple-600"
        />

        <StatCard
          title="Users"
          value="105"
          color="text-red-600"
        />
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-2 gap-6 mt-8">
  <RecentDocuments />
  <AIActivityChart />
</div>
<div className="grid grid-cols-2 gap-6 mt-8">
  <RecentSearches />
  <QuickActions />
</div>
    </>
  );
}

export default Dashboard;