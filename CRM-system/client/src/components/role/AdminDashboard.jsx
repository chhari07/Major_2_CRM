import {
  useEffect,
  useState,
} from "react";

import API from "./../../Api/API";



import {
  FaUsers,
  FaUserTie,
  FaRupeeSign,
  FaBell,
  FaArrowUp,
  FaMoneyBillWave,
  FaBook,
  FaChartLine,
  FaCalendarAlt,
  FaUserGraduate,
  FaCheckCircle,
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

          <h2 className="text-4xl font-black text-gray-800 mt-3">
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
   ADMIN DASHBOARD
=========================== */
const AdminDashboard = () => {

  // STATES
  const [students, setStudents] =
    useState([]);

  const [faculty, setFaculty] =
    useState([]);

  const [payments, setPayments] =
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
          facultyRes,
          paymentRes,
          appealRes,
          courseRes,
        ] = await Promise.all([
          API.get("/students"),
          API.get("/faculty"),
          API.get("/payments"),
          API.get("/appeals"),
          API.get("/courses"),
        ]);

        setStudents(
          studentRes.data
        );

        setFaculty(
          facultyRes.data
        );

        setPayments(
          paymentRes.data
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

  // REVENUE
  const totalRevenue =
    payments.reduce(
      (acc, item) =>
        acc +
        Number(
          item.amount || 0
        ),
      0
    );

  // RESOLVED APPEALS
  const resolvedAppeals =
    appeals.filter(
      (a) =>
        a.status ===
        "Resolved"
    ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">

 

        {/* DATE */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-xl px-8 py-5 flex items-center gap-4 h-fit">

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-2xl shadow-lg">

            <FaCalendarAlt />

          </div>

          <div>

            <p className="text-sm text-gray-400 font-bold">
              Today
            </p>

            <h2 className="font-black text-lg">
              {new Date().toDateString()}
            </h2>

          </div>

        </div>

      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* STUDENTS */}
        <StatCard
          title="Total Students"
          value={students.length}
          trend="+12% this month"
          icon={<FaUsers />}
          gradient="from-blue-500 to-indigo-600"
        />

        {/* FACULTY */}
        <StatCard
          title="Total Faculty"
          value={faculty.length}
          trend="+8% this month"
          icon={<FaUserTie />}
          gradient="from-orange-500 to-red-500"
        />

        {/* REVENUE */}
        <StatCard
          title="Revenue"
          value={`₹${totalRevenue}`}
          trend="+18% this month"
          icon={<FaMoneyBillWave />}
          gradient="from-green-500 to-emerald-600"
        />

        {/* APPEALS */}
        <StatCard
          title="Appeals"
          value={appeals.length}
          trend="+3 today"
          icon={<FaBell />}
          gradient="from-purple-500 to-pink-600"
        />

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* RECENT ACTIVITY */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Recent Activity
              </h2>

              <p className="text-gray-500 mt-2">
                Latest CRM activities
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaChartLine />

            </div>

          </div>

          <div className="space-y-5">

            {/* ACTIVITY */}
            <ActivityCard
              title="New Student Registered"
              time="2 mins ago"
              icon={
                <FaUserGraduate />
              }
              color="bg-blue-100 text-blue-600"
            />

            <ActivityCard
              title="Payment Received"
              time="15 mins ago"
              icon={
                <FaRupeeSign />
              }
              color="bg-green-100 text-green-600"
            />

            <ActivityCard
              title="New Appeal Submitted"
              time="1 hour ago"
              icon={<FaBell />}
              color="bg-red-100 text-red-600"
            />

            <ActivityCard
              title="Faculty Meeting Added"
              time="2 hours ago"
              icon={
                <FaUserTie />
              }
              color="bg-purple-100 text-purple-600"
            />

          </div>

          <button className="mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:scale-[1.02] transition-all">

            View All Logs

          </button>

        </div>

        {/* QUICK ANALYTICS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8 text-center">

          <div className="flex justify-between items-center mb-8">

            <div className="text-left">

              <h2 className="text-3xl font-black">
                Analytics
              </h2>

              <p className="text-gray-500 mt-2">
                System performance
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaChartLine />

            </div>

          </div>

          {/* CIRCLE */}
          <div className="relative w-52 h-52 mx-auto mt-5">

            <div className="absolute inset-0 rounded-full border-[18px] border-indigo-500"></div>

            <div className="absolute inset-5 rounded-full bg-white flex flex-col items-center justify-center shadow-inner">

              <h2 className="text-5xl font-black text-indigo-600">
                86%
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Performance
              </p>

            </div>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-green-50 border border-green-100 rounded-3xl p-5">

              <h3 className="text-3xl font-black text-green-600">
                {resolvedAppeals}
              </h3>

              <p className="text-sm text-green-700 font-bold mt-1">
                Resolved Appeals
              </p>

            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">

              <h3 className="text-3xl font-black text-blue-600">
                {courses.length}
              </h3>

              <p className="text-sm text-blue-700 font-bold mt-1">
                Courses
              </p>

            </div>

          </div>

        </div>

        {/* UPCOMING EVENTS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Upcoming Events
              </h2>

              <p className="text-gray-500 mt-2">
                Scheduled CRM activities
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-pink-500 to-rose-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaCalendarAlt />

            </div>

          </div>

          <div className="space-y-5">

            <EventCard
              title="Staff Meeting"
              date="09 May, 10:00 AM"
            />

            <EventCard
              title="Parent Meeting"
              date="11 May, 02:00 PM"
            />

            <EventCard
              title="Annual Celebration"
              date="20 May, 11:00 AM"
            />

            <EventCard
              title="Examination Week"
              date="25 May, 09:00 AM"
            />

          </div>

          <button className="mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-600 text-white font-bold hover:scale-[1.02] transition-all">

            View Calendar

          </button>

        </div>

      </div>

    </div>
  );
};

/* ===========================
   ACTIVITY CARD
=========================== */
const ActivityCard = ({
  title,
  time,
  icon,
  color,
}) => {

  return (
    <div className="flex items-center gap-4 p-4 rounded-3xl border border-gray-100 hover:shadow-lg transition-all">

      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${color}`}
      >

        {icon}

      </div>

      <div>

        <h3 className="font-bold text-gray-800">
          {title}
        </h3>

        <p className="text-sm text-gray-400 mt-1">
          {time}
        </p>

      </div>

    </div>
  );
};

/* ===========================
   EVENT CARD
=========================== */
const EventCard = ({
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

      <div className="w-12 h-12 rounded-2xl bg-pink-100 text-pink-600 flex items-center justify-center">

        <FaCheckCircle />

      </div>

    </div>
  );
};

export default AdminDashboard;