import {
  useEffect,
  useState,
} from "react";

import {
  Link,
} from "react-router-dom";

import API from "./../../Api/API";

import {
  FaSearch,
  FaUsers,
  FaClock,
  FaPhone,
  FaUserTie,
  FaBookOpen,
  FaCalendarAlt,
  FaArrowRight,
} from "react-icons/fa";

function Attendance() {

  // SEARCH
  const [search, setSearch] =
    useState("");

  // GROUPS
  const [groups, setGroups] =
    useState([]);

  // LOADING
  const [loading, setLoading] =
    useState(true);

  // FETCH GROUPS
  const fetchGroups =
    async () => {

      try {

        const res =
          await API.get(
            "/groups"
          );

        setGroups(res.data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  useEffect(() => {
    fetchGroups();
  }, []);

  // FILTER
  const filteredGroups =
    groups.filter((g) =>
      g.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">

        {/* TITLE */}
   

        {/* SEARCH */}
        <div className="relative w-full lg:w-[360px] h-fit">

          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

          <input
            className="w-full pl-14 pr-5 py-5 rounded-3xl border border-gray-200 bg-white/80 backdrop-blur-xl shadow-xl outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Search group..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* TOTAL GROUPS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-xs uppercase tracking-[3px] text-gray-400 font-black">
                Total Groups
              </p>

              <h2 className="text-5xl font-black text-gray-800 mt-4">
                {groups.length}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-lg">

              <FaBookOpen />

            </div>

          </div>

        </div>

        {/* TOTAL STUDENTS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-xs uppercase tracking-[3px] text-gray-400 font-black">
                Total Students
              </p>

              <h2 className="text-5xl font-black text-gray-800 mt-4">
                {
                  groups.reduce(
                    (
                      acc,
                      item
                    ) =>
                      acc +
                      Number(
                        item.students || 0
                      ),
                    0
                  )
                }
              </h2>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-center text-3xl shadow-lg">

              <FaUsers />

            </div>

          </div>

        </div>

        {/* ACTIVE TEACHERS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-xs uppercase tracking-[3px] text-gray-400 font-black">
                Teachers
              </p>

              <h2 className="text-5xl font-black text-gray-800 mt-4">
                {
                  new Set(
                    groups.map(
                      (g) =>
                        g.teacher
                    )
                  ).size
                }
              </h2>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-600 text-white flex items-center justify-center text-3xl shadow-lg">

              <FaUserTie />

            </div>

          </div>

        </div>

        {/* ACTIVE DAYS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-xs uppercase tracking-[3px] text-gray-400 font-black">
                Active Classes
              </p>

              <h2 className="text-5xl font-black text-gray-800 mt-4">
                {filteredGroups.length}
              </h2>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center text-3xl shadow-lg">

              <FaCalendarAlt />

            </div>

          </div>

        </div>

      </div>

      {/* GROUP CARDS */}
      {loading ? (

        <div className="flex justify-center items-center py-20">

          <div className="w-20 h-20 border-[6px] border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

        </div>

      ) : filteredGroups.length ===
        0 ? (

        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-20 text-center">

          <h2 className="text-3xl font-black text-gray-700">
            No Groups Found
          </h2>

          <p className="text-gray-500 mt-3">
            Try searching with another keyword
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {filteredGroups.map(
            (group) => (

              <Link
                key={group._id}
                to={`/attendance-group/${group._id}`}
                state={group}
              >

                <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-7 hover:scale-[1.02] hover:shadow-indigo-100 transition-all duration-300 h-full">

                  {/* TOP */}
                  <div className="flex justify-between items-start">

                    {/* GROUP */}
                    <div>

                      <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-3xl shadow-lg mb-5">

                        <FaBookOpen />

                      </div>

                      <h2 className="text-3xl font-black text-gray-800">
                        {group.name}
                      </h2>

                      <p className="text-gray-500 mt-2">
                        Attendance Group
                      </p>

                    </div>

                    {/* STUDENTS */}
                    <div className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-2xl font-black text-sm">

                      {group.students} Students

                    </div>

                  </div>

                  {/* DETAILS */}
                  <div className="mt-8 space-y-5">

                    {/* TEACHER */}
                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-xl">

                        <FaUserTie />

                      </div>

                      <div>

                        <p className="text-xs text-gray-400 font-bold uppercase">
                          Teacher
                        </p>

                        <h3 className="font-bold text-gray-800">
                          {group.teacher}
                        </h3>

                      </div>

                    </div>

                    {/* PHONE */}
                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-xl">

                        <FaPhone />

                      </div>

                      <div>

                        <p className="text-xs text-gray-400 font-bold uppercase">
                          Contact
                        </p>

                        <h3 className="font-bold text-gray-800">
                          {group.phone}
                        </h3>

                      </div>

                    </div>

                    {/* DAYS */}
                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl">

                        <FaCalendarAlt />

                      </div>

                      <div>

                        <p className="text-xs text-gray-400 font-bold uppercase">
                          Schedule
                        </p>

                        <h3 className="font-bold text-gray-800">
                          {group.days}
                        </h3>

                      </div>

                    </div>

                    {/* TIME */}
                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-xl">

                        <FaClock />

                      </div>

                      <div>

                        <p className="text-xs text-gray-400 font-bold uppercase">
                          Time
                        </p>

                        <h3 className="font-bold text-gray-800">
                          {group.time}
                        </h3>

                      </div>

                    </div>

                  </div>

                  {/* BUTTON */}
                  <button className="mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-all">

                    Open Attendance

                    <FaArrowRight />

                  </button>

                </div>

              </Link>
            )
          )}

        </div>
      )}

    </div>
  );
}

export default Attendance;