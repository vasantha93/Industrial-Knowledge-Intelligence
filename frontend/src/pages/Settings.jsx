import { User, Lock, Bell, Moon } from "lucide-react";

function Settings() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-gray-600 mt-2">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <User className="text-blue-600" />
          <h2 className="text-2xl font-semibold">Profile</h2>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value="Vasantha"
            className="w-full border rounded-xl p-3"
            readOnly
          />

          <input
            type="email"
            value="vasantha@example.com"
            className="w-full border rounded-xl p-3"
            readOnly
          />
        </div>
      </div>

      {/* Password */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <Lock className="text-red-600" />
          <h2 className="text-2xl font-semibold">
            Change Password
          </h2>
        </div>

        <input
          type="password"
          placeholder="New Password"
          className="w-full border rounded-xl p-3"
        />
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <Bell className="text-yellow-500" />
          <h2 className="text-2xl font-semibold">
            Notifications
          </h2>
        </div>

        <label className="flex items-center gap-3">
          <input type="checkbox" defaultChecked />
          Email Notifications
        </label>
      </div>

      {/* Theme */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <Moon className="text-purple-600" />
          <h2 className="text-2xl font-semibold">
            Theme
          </h2>
        </div>

        <button className="bg-slate-900 text-white px-6 py-3 rounded-xl">
          Dark Mode (Coming Soon)
        </button>
      </div>

      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl">
        Save Changes
      </button>

    </div>
  );
}

export default Settings;