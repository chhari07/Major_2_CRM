import { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { FaSearch, FaBell } from "react-icons/fa";

const Topbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
  }, []);

  return (
    <div className="flex justify-between items-center mb-6">

      {/* search */}
      <div className="flex items-center bg-white px-4 py-2 rounded-xl border w-72 shadow-sm">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          placeholder="Search analytics..."
          className="outline-none text-sm w-full"
        />
      </div>

      {/* right */}
      <div className="flex items-center gap-4">

        <FaBell className="text-gray-500" />

        <button className="px-4 py-2 border rounded-xl text-sm">
          Export
        </button>

        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm">
          + Add New
        </button>

        <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center">
          {user?.email?.[0]}
        </div>
      </div>
    </div>
  );
};

export default Topbar;