import {
  useEffect,
  useState,
} from "react";
import API from "./../../Api/API";


import {
  FaUsers,
  FaChalkboardTeacher,
  FaCheckCircle,
  FaBell,
  FaArrowUp,
  FaCalendarAlt,
  FaClock,
  FaBookOpen,
  FaClipboardCheck,
  FaChartLine,
  FaUserGraduate,
} from "react-icons/fa";

/* ===========================
   REUSABLE CARD
=========================== */
const StatCard = ({
  title,
  value,
  trend,
  icon,
  gradient,
}) => {

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6 hover:scale-[1.02] transition-all duration-300">

      <div className="flex justify-between items-start">

        {/* LEFT */}
        <div>

          <p className="text-xs uppercase tracking-[3px] text-gray-400 font-black">
            {title}
          </p>

          <h2 className="text-5xl font-black text-gray-800 mt-3">
            {value}
          </h2>

          <div className="flex items-center gap-2 mt-3 text-green-600 font-bold text-sm">

            <FaArrowUp />

            {trend}

          </div>

        </div>

        {/* ICON */}
        <div
          className={`w-16 h-16 rounded-3xl bg-gradient-to-r ${gradient} text-white flex items-center justify-center text-3xl shadow-lg`}
        >

          {icon}

        </div>

      </div>

    </div>
  );
};

/* ===========================
   FACULTY DASHBOARD
=========================== */
const FacultyDashboard = () => {

  // STATES
  const [students, setStudents] =
    useState([]);

  const [appeals, setAppeals] =
    useState([]);

  const [courses, setCourses] =
    useState([]);

  // FETCH DATA
  const fetchData =
    async () => {

      try {

        const [
          studentRes,
          appealRes,
          courseRes,
        ] = await Promise.all([
          API.get("/students"),
          API.get("/appeals"),
          API.get("/courses"),
        ]);

        setStudents(
          studentRes.data
        );

        setAppeals(
          appealRes.data
        );

        setCourses(
          courseRes.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchData();
  }, []);

  // ATTENDANCE %
  const attendance = 92;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">

     

        {/* ACTIONS */}
        <div className="flex gap-3 flex-wrap h-fit">

          <button className="px-6 py-4 rounded-2xl bg-white border border-gray-200 shadow-lg font-bold hover:scale-[1.02] transition-all">

            Export Report

          </button>

          <button className="px-6 py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg font-bold hover:scale-[1.02] transition-all flex items-center gap-3">

            <FaClipboardCheck />

            Mark Attendance

          </button>

        </div>

      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* STUDENTS */}
        <StatCard
          title="My Students"
          value={students.length}
          trend="+5 this month"
          icon={<FaUsers />}
          gradient="from-green-500 to-emerald-600"
        />

        {/* COURSES */}
        <StatCard
          title="Classes"
          value={courses.length}
          trend="Active Classes"
          icon={
            <FaChalkboardTeacher />
          }
          gradient="from-blue-500 to-indigo-600"
        />

        {/* ATTENDANCE */}
        <StatCard
          title="Attendance"
          value={`${attendance}%`}
          trend="Class Average"
          icon={<FaCheckCircle />}
          gradient="from-cyan-500 to-blue-600"
        />

        {/* APPEALS */}
        <StatCard
          title="Pending Appeals"
          value={
            appeals.filter(
              (a) =>
                a.status ===
                "Pending"
            ).length
          }
          trend="Need Response"
          icon={<FaBell />}
          gradient="from-purple-500 to-pink-600"
        />

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* ATTENDANCE OVERVIEW */}
        <div className="xl:col-span-2 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-10">

            <div>

              <h2 className="text-3xl font-black">
                Attendance Overview
              </h2>

              <p className="text-gray-500 mt-2">
                Weekly attendance analytics
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaChartLine />

            </div>

          </div>

          {/* CHART */}
          <div className="h-72 flex items-end justify-between gap-5 px-4">

            {[
              40,
              70,
              45,
              90,
              65,
              80,
              60,
            ].map(
              (h, i) => (

                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-3"
                >

                  <div
                    style={{
                      height: `${h}%`,
                    }}
                    className="w-full rounded-t-[30px] bg-gradient-to-t from-green-600 to-emerald-400 shadow-xl hover:scale-105 transition-all duration-300"
                  ></div>

                  <p className="text-sm font-bold text-gray-400">
                    {
                      [
                        "Mon",
                        "Tue",
                        "Wed",
                        "Thu",
                        "Fri",
                        "Sat",
                        "Sun",
                      ][i]
                    }
                  </p>

                </div>
              )
            )}

          </div>

        </div>

        {/* TODAY CLASSES */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Today's Classes
              </h2>

              <p className="text-gray-500 mt-2">
                Daily class schedule
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaCalendarAlt />

            </div>

          </div>

          {/* CLASSES */}
          <div className="space-y-5">

            {/* CLASS */}
            <ClassCard
              title="Maths - 10A"
              time="09:00 AM"
              status="Completed"
              statusColor="bg-green-100 text-green-600"
            />

            {/* CLASS */}
            <ClassCard
              title="Physics - 12C"
              time="11:00 AM"
              status="Ongoing"
              statusColor="bg-blue-100 text-blue-600"
            />

            {/* CLASS */}
            <ClassCard
              title="Computer Science"
              time="02:00 PM"
              status="Upcoming"
              statusColor="bg-yellow-100 text-yellow-600"
            />

          </div>

          {/* BUTTON */}
          <button className="mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:scale-[1.02] transition-all">

            View Full Schedule

          </button>

        </div>

      </div>

      {/* BOTTOM GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

        {/* RECENT STUDENTS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Recent Students
              </h2>

              <p className="text-gray-500 mt-2">
                Newly added students
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaUserGraduate />

            </div>

          </div>

          {/* LIST */}
          <div className="space-y-5">

            {students
              .slice(0, 4)
              .map((student) => (

                <div
                  key={student._id}
                  className="flex justify-between items-center p-5 rounded-3xl border border-gray-100 hover:shadow-lg transition-all"
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        student.image
                          ? `http://localhost:5000/uploads/${student.image}`
                          : `https://ui-avatars.com/api/?name=${student.name}`
                      }
                      alt=""
                      className="w-14 h-14 rounded-2xl object-cover"
                    />

                    <div>

                      <h3 className="font-bold text-lg">
                        {student.name}
                      </h3>

                      <p className="text-sm text-gray-400">
                        {student.course}
                      </p>

                    </div>

                  </div>

                  <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-bold">

                    Active

                  </span>

                </div>
              ))}

          </div>

        </div>

        {/* UPCOMING TASKS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Upcoming Tasks
              </h2>

              <p className="text-gray-500 mt-2">
                Faculty reminders and activities
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaClock />

            </div>

          </div>

          {/* TASKS */}
          <div className="space-y-5">

            <TaskCard
              title="Prepare Exam Paper"
              date="Tomorrow"
            />

            <TaskCard
              title="Submit Attendance"
              date="Today"
            />

            <TaskCard
              title="Parent Meeting"
              date="Friday"
            />

            <TaskCard
              title="Course Assignment"
              date="Next Week"
            />

          </div>

        </div>

      </div>

    </div>
  );
};

/* ===========================
   CLASS CARD
=========================== */
const ClassCard = ({
  title,
  time,
  status,
  statusColor,
}) => {

  return (
    <div className="flex justify-between items-center p-5 rounded-3xl border border-gray-100 hover:shadow-lg transition-all">

      <div className="flex items-center gap-4">

        <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl">

          <FaBookOpen />

        </div>

        <div>

          <h3 className="font-bold text-lg">
            {title}
          </h3>

          <p className="text-sm text-gray-400 mt-1">
            {time}
          </p>

        </div>

      </div>

      <span
        className={`px-4 py-2 rounded-full text-sm font-bold ${statusColor}`}
      >

        {status}

      </span>

    </div>
  );
};

/* ===========================
   TASK CARD
=========================== */
const TaskCard = ({
  title,
  date,
}) => {

  return (
    <div className="flex justify-between items-center p-5 rounded-3xl border border-gray-100 hover:shadow-lg transition-all">

      <div>

        <h3 className="font-bold text-lg text-gray-800">
          {title}
        </h3>

        <p className="text-sm text-gray-400 mt-1">
          {date}
        </p>

      </div>

      <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center">

        <FaClock />

      </div>

    </div>
  );
};

export default FacultyDashboard;