import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <div className="bg-white rounded-xl shadow-sm px-8 py-5 flex justify-between items-center">

      <div className="relative w-[450px]">

        <Search
          className="absolute left-4 top-3.5 text-gray-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search manuals, SOPs, reports..."
          className="w-full border rounded-lg py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-blue-600"
        />

      </div>

      <div className="flex items-center gap-6">

        <Bell className="cursor-pointer" />

        <div className="flex items-center gap-2">
          <UserCircle size={38} />
          <div>
            <h3 className="font-semibold">
              Vasantha
            </h3>

            <p className="text-sm text-gray-500">
              Admin
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Navbar;