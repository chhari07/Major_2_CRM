import { useState } from "react";

const Groups = () => {
  const [selectedGroup, setSelectedGroup] = useState(null);

  const [attendance, setAttendance] = useState([
    { id: 1, name: "Muhammadaliyev Ibrohim", present: true },
    { id: 2, name: "Ali Hasan", present: true },
    { id: 3, name: "Karimov Aziz", present: false },
  ]);

  const groups = [
    {
      id: 1,
      name: "Mathematics",
      teacher: "Muhammadaliyev Ibrohim",
      phone: "+998900113861",
      days: "Mon-Wed-Fri",
      time: "14:00 - 16:00",
      students: 5,
    },
    {
      id: 2,
      name: "Physics",
      teacher: "Ali Hasan",
      phone: "+998901234567",
      days: "Tue-Thu",
      time: "10:00 - 12:00",
      students: 8,
    },
  ];

  const toggleAttendance = (id) => {
    setAttendance((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, present: !s.present } : s
      )
    );
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen">

      {!selectedGroup ? (
        <>
          {/* 🔥 HEADER */}
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Group Management
          </h2>

          {/* ✅ FORM */}
          <form className="bg-white/70 backdrop-blur-xl border p-4 sm:p-6 rounded-2xl shadow-lg space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">
              Create New Group
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <input className="p-3 border rounded-lg" placeholder="Course Name" />
              <input className="p-3 border rounded-lg" placeholder="Days" />
              <input className="p-3 border rounded-lg" placeholder="Time" />
              <input className="p-3 border rounded-lg" placeholder="Teacher Name" />
              <input className="p-3 border rounded-lg" placeholder="Phone" />
              <input type="file" className="p-3 border rounded-lg" />
            </div>

            <div className="flex justify-end">
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg">
                Add Group
              </button>
            </div>
          </form>

          {/* 🔍 SEARCH */}
          <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-3">
            <h3 className="text-lg font-semibold text-gray-700">
              Existing Groups
            </h3>

            <input
              placeholder="Search group..."
              className="w-full sm:w-72 px-4 py-2 border rounded-lg"
            />
          </div>

          {/* 📦 GROUP CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
            {groups.map((group) => (
              <div
                key={group.id}
                onClick={() => setSelectedGroup(group)}
                className="bg-white rounded-2xl shadow hover:shadow-xl p-4 cursor-pointer transition"
              >
                <h3 className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-2 rounded-lg text-center font-semibold">
                  {group.name}
                </h3>

                <div className="mt-3 text-sm text-gray-700 space-y-1">
                  <p><strong>Teacher:</strong> {group.teacher}</p>
                  <p><strong>Phone:</strong> {group.phone}</p>
                  <p><strong>Days:</strong> {group.days}</p>
                  <p><strong>Time:</strong> {group.time}</p>
                  <p><strong>Students:</strong> {group.students}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {/* 🔙 BACK */}
          <button
            onClick={() => setSelectedGroup(null)}
            className="mb-4 text-blue-600 font-medium"
          >
            ← Back to Groups
          </button>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {selectedGroup.name} Attendance
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* 📊 GROUP INFO */}
            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="font-semibold text-blue-600 mb-3">
                Group Info
              </h3>

              <p><strong>Teacher:</strong> {selectedGroup.teacher}</p>
              <p><strong>Phone:</strong> {selectedGroup.phone}</p>
              <p><strong>Days:</strong> {selectedGroup.days}</p>
              <p><strong>Time:</strong> {selectedGroup.time}</p>
            </div>

            {/* 📋 ATTENDANCE */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow p-4">

              {/* MOBILE */}
              <div className="block md:hidden space-y-3">
                {attendance.map((s) => (
                  <div
                    key={s.id}
                    className="flex justify-between items-center border rounded p-3"
                  >
                    <span>{s.name}</span>

                    <button
                      onClick={() => toggleAttendance(s.id)}
                      className={`text-lg ${
                        s.present ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {s.present ? "✔" : "✖"}
                    </button>
                  </div>
                ))}
              </div>

              {/* TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full mt-2">
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th className="p-2">#</th>
                      <th>Name</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {attendance.map((s) => (
                      <tr key={s.id} className="even:bg-gray-100">
                        <td className="p-2 text-center">{s.id}</td>
                        <td>{s.name}</td>
                        <td className="text-center">
                          <button
                            onClick={() => toggleAttendance(s.id)}
                            className={`${
                              s.present ? "text-green-500" : "text-red-500"
                            }`}
                          >
                            {s.present ? "✔" : "✖"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">
                Save Attendance
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Groups;