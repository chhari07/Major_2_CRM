import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function AttendanceGroup() {
  const { state: group } = useLocation();
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState([
    { id: 1, name: "Student 1", present: true },
    { id: 2, name: "Student 2", present: false },
    { id: 3, name: "Student 3", present: true },
    { id: 4, name: "Student 4", present: true },
  ]);

  const toggleAttendance = (id) => {
    setAttendance((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, present: !s.present } : s
      )
    );
  };

  const absent = attendance.filter((s) => !s.present);

  const handleSave = () => {
    console.log(attendance);
    alert("Attendance saved!");
  };

  return (
    <div className="p-3 sm:p-4 md:p-6 lg:p-8 bg-gray-100 min-h-screen">

      {/* TOP BAR */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-blue-600 text-sm"
          >
            ← Back
          </button>

          <h2 className="text-xl sm:text-2xl font-bold text-blue-600">
            {group?.name || "Group"} Attendance
          </h2>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {/* GROUP INFO */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="font-semibold text-blue-600 mb-3">
            Group Info
          </h3>

          <div className="space-y-1 text-sm">
            <p><strong>Teacher:</strong> {group?.teacher}</p>
            <p><strong>Phone:</strong> {group?.phone}</p>
            <p><strong>Days:</strong> {group?.days}</p>
            <p><strong>Time:</strong> {group?.time}</p>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold text-blue-600">
              Absent Students
            </h4>

            {absent.length === 0 ? (
              <p className="text-green-600 text-sm mt-1">
                All Present ✅
              </p>
            ) : (
              <ul className="list-disc ml-4 mt-2 text-sm">
                {absent.map((s) => (
                  <li key={s.id}>{s.name}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* STUDENTS */}
        <div className="md:col-span-2 bg-white rounded-xl shadow p-4">

          {/* MOBILE */}
          <div className="block md:hidden space-y-3">
            {attendance.map((s) => (
              <div
                key={s.id}
                className="flex justify-between items-center border rounded-lg p-3 bg-gray-50"
              >
                <span className="text-sm font-medium">{s.name}</span>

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
              <thead className="bg-blue-600 text-white text-sm">
                <tr>
                  <th className="p-2">#</th>
                  <th className="p-2 text-left">Student Name</th>
                  <th className="p-2 text-center">Status</th>
                </tr>
              </thead>

              <tbody>
                {attendance.map((s) => (
                  <tr
                    key={s.id}
                    className="odd:bg-white even:bg-gray-100"
                  >
                    <td className="p-2 text-center">{s.id}</td>
                    <td className="p-2">{s.name}</td>
                    <td className="p-2 text-center">
                      <button
                        onClick={() => toggleAttendance(s.id)}
                        className={`text-lg ${
                          s.present
                            ? "text-green-500"
                            : "text-red-500"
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

          {/* SAVE BUTTON */}
          <button
            onClick={handleSave}
            className="mt-4 w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save Attendance
          </button>
        </div>
      </div>
    </div>
  );
}

export default AttendanceGroup;