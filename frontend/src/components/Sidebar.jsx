import {
  LayoutDashboard,
  Search,
  FileText,
  BarChart3,
  Settings,
  Factory,
  UserCircle,
  LogOut,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
  {
    name: "Dashboard",
    icon: <LayoutDashboard size={22} />,
    path: "/dashboard",
  },
  {
    name: "AI Search",
    icon: <Search size={22} />,
    path: "/ai-search",
  },
  {
    name: "Documents",
    icon: <FileText size={22} />,
    path: "/documents",
  },
  {
    name: "Analytics",
    icon: <BarChart3 size={22} />,
    path: "/analytics",
  },
  {
  name: "Settings",
  icon: <Settings size={22} />,
  path: "/settings",
},
];

  return (
    <div className="w-72 h-screen bg-slate-900 text-white flex flex-col shadow-2xl">
      {/* Logo */}
      <div className="p-8 border-b border-slate-700">
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-xl">
            <Factory size={30} />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-wide">
              IKI
            </h1>

            <p className="text-sm text-gray-400">
              Industrial AI Platform
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <p className="text-xs uppercase text-gray-500 px-4 mb-3">
          Main Menu
        </p>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-4 rounded-xl px-4 py-4 mb-2 transition-all duration-300 ${
              location.pathname === item.path
                ? "bg-blue-600 text-white shadow-lg"
                : "text-gray-300 hover:bg-slate-800"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* User */}
      <div className="border-t border-slate-700 p-5">
        <div className="flex items-center gap-3">
          <UserCircle size={45} />

          <div>
            <h2 className="font-semibold">
              Vasantha
            </h2>

            <p className="text-sm text-gray-400">
              Administrator
            </p>
          </div>
        </div>

        <button className="mt-6 w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 py-3 rounded-xl transition">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;