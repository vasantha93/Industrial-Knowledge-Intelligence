import {
  Upload,
  Search,
  BarChart3,
  Settings,
} from "lucide-react";

import { Link } from "react-router-dom";

function QuickActions() {
  const actions = [
    {
      title: "Upload Document",
      icon: <Upload size={22} />,
      path: "/documents",
      color: "bg-blue-600",
    },
    {
      title: "AI Search",
      icon: <Search size={22} />,
      path: "/ai-search",
      color: "bg-green-600",
    },
    {
      title: "Analytics",
      icon: <BarChart3 size={22} />,
      path: "/analytics",
      color: "bg-purple-600",
    },
    {
      title: "Settings",
      icon: <Settings size={22} />,
      path: "/settings",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.path}
            className={`${action.color} text-white rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:scale-105 transition`}
          >
            {action.icon}

            <span className="font-medium text-center">
              {action.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;