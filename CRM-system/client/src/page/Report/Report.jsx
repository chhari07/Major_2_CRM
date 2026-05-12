import {
  useEffect,
  useState,
} from "react";

import API from "./../../Api/API";


import {
  FaChartBar,
  FaUsers,
  FaMoneyBillWave,
  FaBook,
  FaUserTie,
  FaCommentDots,
  FaArrowUp,
  FaArrowDown,
  FaCheckCircle,
  FaClock,
  FaUniversity,
  FaDownload,
} from "react-icons/fa";

function Report() {

  // STATES
  const [students, setStudents] =
    useState([]);

  const [faculty, setFaculty] =
    useState([]);

  const [payments, setPayments] =
    useState([]);

  const [courses, setCourses] =
    useState([]);

  const [appeals, setAppeals] =
    useState([]);

  // FETCH ALL DATA
  const fetchData =
    async () => {

      try {

        const [
          studentRes,
          facultyRes,
          paymentRes,
          courseRes,
          appealRes,
        ] = await Promise.all([
          API.get("/students"),
          API.get("/faculty"),
          API.get("/payments"),
          API.get("/courses"),
          API.get("/appeals"),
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

        setCourses(
          courseRes.data
        );

        setAppeals(
          appealRes.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchData();
  }, []);

  // TOTAL REVENUE
  const revenue =
    payments.reduce(
      (acc, item) =>
        acc +
        Number(
          item.amount || 0
        ),
      0
    );

  // RESOLVED APPEALS
  const resolved =
    appeals.filter(
      (a) =>
        a.status ===
        "Resolved"
    ).length;

  // PENDING APPEALS
  const pending =
    appeals.filter(
      (a) =>
        a.status ===
        "Pending"
    ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col xl:flex-row justify-between gap-6 mb-10">

        <div>

          <p className="uppercase tracking-[5px] text-indigo-600 font-black text-sm">
            CRM Analytics
          </p>

          <h1 className="text-5xl font-black text-gray-800 mt-2">
            Reports Dashboard
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Complete analytics and performance insights
          </p>

        </div>

        {/* EXPORT BUTTON */}
        <button className="h-fit px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-xl flex items-center gap-3 hover:scale-105 transition-all">

          <FaDownload />

          Export Report

        </button>

      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        {/* STUDENTS */}
        <StatCard
          title="Students"
          value={students.length}
          icon={<FaUsers />}
          color="from-blue-500 to-indigo-600"
          increase="+12%"
        />

        {/* FACULTY */}
        <StatCard
          title="Faculty"
          value={faculty.length}
          icon={<FaUserTie />}
          color="from-purple-500 to-pink-600"
          increase="+4%"
        />

        {/* COURSES */}
        <StatCard
          title="Courses"
          value={courses.length}
          icon={<FaBook />}
          color="from-orange-500 to-red-500"
          increase="+7%"
        />

        {/* REVENUE */}
        <StatCard
          title="Revenue"
          value={`₹${revenue}`}
          icon={<FaMoneyBillWave />}
          color="from-green-500 to-emerald-600"
          increase="+18%"
        />

      </div>

      {/* SECOND GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">

        {/* APPEALS ANALYTICS */}
        <div className="xl:col-span-1 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Appeals Analytics
              </h2>

              <p className="text-gray-500 mt-2">
                Complaint resolution status
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-red-500 to-pink-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaCommentDots />

            </div>

          </div>

          {/* RESOLVED */}
          <div className="bg-green-50 border border-green-100 rounded-3xl p-5 mb-5">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-green-600 font-bold">
                  Resolved
                </p>

                <h2 className="text-4xl font-black mt-2 text-green-700">
                  {resolved}
                </h2>

              </div>

              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl">

                <FaCheckCircle />

              </div>

            </div>

          </div>

          {/* PENDING */}
          <div className="bg-yellow-50 border border-yellow-100 rounded-3xl p-5">

            <div className="flex justify-between items-center">

              <div>

                <p className="text-yellow-600 font-bold">
                  Pending
                </p>

                <h2 className="text-4xl font-black mt-2 text-yellow-700">
                  {pending}
                </h2>

              </div>

              <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center text-2xl">

                <FaClock />

              </div>

            </div>

          </div>

        </div>

        {/* RECENT PAYMENTS */}
        <div className="xl:col-span-2 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Recent Payments
              </h2>

              <p className="text-gray-500 mt-2">
                Latest fee collection transactions
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaUniversity />

            </div>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[700px]">

              <thead>

                <tr className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">

                  <th className="p-5 text-left rounded-l-2xl">
                    Student
                  </th>

                  <th>
                    Course
                  </th>

                  <th>
                    Amount
                  </th>

                  <th>
                    Method
                  </th>

                  <th className="rounded-r-2xl">
                    Date
                  </th>

                </tr>

              </thead>

              <tbody>

                {payments
                  .slice(0, 6)
                  .map((p) => (

                    <tr
                      key={p._id}
                      className="border-b hover:bg-green-50/50 transition-all"
                    >

                      {/* STUDENT */}
                      <td className="p-5">

                        <div className="flex items-center gap-4">

                          <img
                            src={`https://ui-avatars.com/api/?name=${p.name}`}
                            alt=""
                            className="w-14 h-14 rounded-2xl shadow"
                          />

                          <div>

                            <h3 className="font-bold text-lg">
                              {p.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                              {p.phone}
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* COURSE */}
                      <td>

                        <span className="bg-indigo-100 text-indigo-600 px-4 py-2 rounded-full text-sm font-bold">
                          {p.course}
                        </span>

                      </td>

                      {/* AMOUNT */}
                      <td className="font-black text-green-600 text-lg">
                        ₹{p.amount}
                      </td>

                      {/* METHOD */}
                      <td>
                        {p.paymentMethod}
                      </td>

                      {/* DATE */}
                      <td>
                        {p.date}
                      </td>

                    </tr>
                  ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* STUDENT & FACULTY TABLES */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">

        {/* STUDENTS */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Top Students
              </h2>

              <p className="text-gray-500 mt-2">
                Recently added students
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaUsers />

            </div>

          </div>

          <div className="space-y-5">

            {students
              .slice(0, 5)
              .map((s) => (

                <div
                  key={s._id}
                  className="flex justify-between items-center bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-lg transition-all"
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        s.image
                          ? `http://localhost:5000/uploads/${s.image}`
                          : `https://ui-avatars.com/api/?name=${s.name}`
                      }
                      alt=""
                      className="w-14 h-14 rounded-2xl object-cover"
                    />

                    <div>

                      <h3 className="font-bold text-lg">
                        {s.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {s.course}
                      </p>

                    </div>

                  </div>

                  <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-bold">

                    Active

                  </span>

                </div>
              ))}

          </div>

        </div>

        {/* FACULTY */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Faculty Members
              </h2>

              <p className="text-gray-500 mt-2">
                Recently added faculty
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-purple-500 to-pink-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaUserTie />

            </div>

          </div>

          <div className="space-y-5">

            {faculty
              .slice(0, 5)
              .map((f) => (

                <div
                  key={f._id}
                  className="flex justify-between items-center bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-lg transition-all"
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        f.image
                          ? `http://localhost:5000/uploads/${f.image}`
                          : `https://ui-avatars.com/api/?name=${f.name}`
                      }
                      alt=""
                      className="w-14 h-14 rounded-2xl object-cover"
                    />

                    <div>

                      <h3 className="font-bold text-lg">
                        {f.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {f.subject}
                      </p>

                    </div>

                  </div>

                  <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-bold">

                    Faculty

                  </span>

                </div>
              ))}

          </div>

        </div>

      </div>

    </div>
  );
}

// CARD
function StatCard({
  title,
  value,
  icon,
  color,
  increase,
}) {

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-6 hover:scale-[1.02] transition-all duration-300">

      <div className="flex justify-between items-center">

        <div
          className={`w-16 h-16 rounded-3xl bg-gradient-to-r ${color} text-white flex items-center justify-center text-3xl shadow-xl`}
        >

          {icon}

        </div>

        <div className="flex items-center gap-2 text-green-600 font-bold">

          <FaArrowUp />

          {increase}

        </div>

      </div>

      <h2 className="text-5xl font-black mt-6 text-gray-800">
        {value}
      </h2>

      <p className="text-gray-500 mt-2 text-lg">
        {title}
      </p>

    </div>
  );
}

export default Report;