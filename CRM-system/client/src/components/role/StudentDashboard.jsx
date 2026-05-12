import {
  useEffect,
  useState,
} from "react";

import API from "./../../Api/API";

import {
  FaBook,
  FaCheckCircle,
  FaChartLine,
  FaMoneyBillWave,
  FaCalendarAlt,
  FaArrowUp,
  FaClock,
  FaPlayCircle,
  FaWallet,
  FaGooglePay,
  FaUniversity,
  FaTimes,
  FaQrcode,
  FaMobileAlt,
} from "react-icons/fa";

/* =========================
   STAT CARD
========================= */
const StatCard = ({
  title,
  value,
  trend,
  icon,
  gradient,
}) => {

  return (
    <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[30px] shadow-xl p-6 hover:scale-[1.02] transition-all">

      <div className="flex justify-between items-start">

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

        <div
          className={`w-16 h-16 rounded-3xl bg-gradient-to-r ${gradient} text-white flex items-center justify-center text-3xl shadow-lg`}
        >

          {icon}

        </div>

      </div>

    </div>
  );
};

/* =========================
   STUDENT DASHBOARD
========================= */
const StudentDashboard = () => {

  // PAYMENT POPUP
  const [showPayment,
    setShowPayment] =
    useState(false);

  // DATA
  const [courses, setCourses] =
    useState([]);

  // FETCH
  const fetchData =
    async () => {

      try {

        const res =
          await API.get(
            "/courses"
          );

        setCourses(
          res.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col xl:flex-row justify-between gap-6 mb-10">

        {/* LEFT */}
        <div>

          <p className="uppercase tracking-[5px] text-indigo-600 font-black text-sm">
            Student Dashboard
          </p>

          <h1 className="text-5xl font-black text-gray-800 mt-2">
            Welcome Aman 👋
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Monitor courses, attendance and payments
          </p>

        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 flex-wrap h-fit">

          <button className="px-6 py-4 rounded-2xl bg-white border border-gray-200 shadow-lg font-bold flex items-center gap-3">

            <FaCalendarAlt />

            Calendar

          </button>

          <button className="px-6 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg font-bold flex items-center gap-3">

            <FaBook />

            Resources

          </button>

        </div>

      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

        <StatCard
          title="My Courses"
          value={courses.length}
          trend="Active Courses"
          icon={<FaBook />}
          gradient="from-blue-500 to-indigo-600"
        />

        <StatCard
          title="Attendance"
          value="85%"
          trend="Overall"
          icon={<FaCheckCircle />}
          gradient="from-green-500 to-emerald-600"
        />

        <StatCard
          title="Progress"
          value="73%"
          trend="Average"
          icon={<FaChartLine />}
          gradient="from-cyan-500 to-blue-600"
        />

        <StatCard
          title="Due Fees"
          value="₹2500"
          trend="Due on 15 May"
          icon={<FaWallet />}
          gradient="from-orange-500 to-red-500"
        />

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* COURSE PROGRESS */}
        <div className="xl:col-span-2 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-10">

            <div>

              <h2 className="text-3xl font-black">
                Course Progress
              </h2>

              <p className="text-gray-500 mt-2">
                Academic performance overview
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaChartLine />

            </div>

          </div>

          {/* CIRCLE */}
          <div className="flex flex-col lg:flex-row items-center justify-around gap-10">

            <div className="relative w-64 h-64">

              <div className="absolute inset-0 rounded-full border-[20px] border-indigo-600 border-r-indigo-100"></div>

              <div className="absolute inset-6 rounded-full bg-white shadow-inner flex flex-col items-center justify-center">

                <h2 className="text-6xl font-black text-indigo-600">
                  73%
                </h2>

                <p className="text-gray-500 mt-2">
                  Completed
                </p>

              </div>

            </div>

            {/* LEGEND */}
            <div className="space-y-5">

              <Legend
                color="bg-indigo-600"
                title="Completed (73%)"
              />

              <Legend
                color="bg-green-500"
                title="In Progress (15%)"
              />

              <Legend
                color="bg-orange-400"
                title="Not Started (12%)"
              />

            </div>

          </div>

        </div>

        {/* UPCOMING */}
        <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

          {/* TOP */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-3xl font-black">
                Classes
              </h2>

              <p className="text-gray-500 mt-2">
                Upcoming lectures
              </p>

            </div>

            <div className="w-16 h-16 rounded-3xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center text-3xl shadow-xl">

              <FaPlayCircle />

            </div>

          </div>

          {/* CLASSES */}
          <div className="space-y-5">

            <ClassCard
              name="Mathematics"
              time="09:00 AM - 10:30 AM"
            />

            <ClassCard
              name="Physics"
              time="11:00 AM - 12:30 PM"
            />

            <ClassCard
              name="English"
              time="02:00 PM - 03:00 PM"
            />

          </div>

        </div>

      </div>

      {/* PAYMENT SECTION */}
      <div className="mt-10 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

        {/* TOP */}
        <div className="flex flex-col lg:flex-row justify-between gap-6">

          <div>

            <p className="uppercase tracking-[4px] text-green-600 font-black text-sm">
              Student Payments
            </p>

            <h2 className="text-4xl font-black text-gray-800 mt-2">
              Pay Fees Online
            </h2>

            <p className="text-gray-500 mt-3">
              Secure payment through UPI & Stripe
            </p>

          </div>

          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-3xl px-8 py-6 shadow-xl">

            <p className="text-sm uppercase font-bold opacity-80">
              Due Amount
            </p>

            <h2 className="text-5xl font-black mt-2">
              ₹2500
            </h2>

          </div>

        </div>

        {/* PAYMENT OPTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

          {/* STRIPE */}
          <PaymentCard
            title="Stripe UPI"
            subtitle="Google Pay, PhonePe, Paytm"
            icon={<FaMoneyBillWave />}
            gradient="from-indigo-600 to-purple-600"
            onClick={() =>
              setShowPayment(true)
            }
          />

          {/* G PAY */}
          <PaymentCard
            title="Google Pay"
            subtitle="Fast UPI Payment"
            icon={<FaGooglePay />}
            gradient="from-green-500 to-emerald-600"
            onClick={() =>
              setShowPayment(true)
            }
          />

          {/* BANK */}
          <PaymentCard
            title="Bank Transfer"
            subtitle="Direct Bank Transfer"
            icon={<FaUniversity />}
            gradient="from-orange-500 to-red-500"
            onClick={() =>
              setShowPayment(true)
            }
          />

        </div>

      </div>

      {/* PAYMENT MODAL */}
      {showPayment && (

        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">

          <div className="w-full max-w-md bg-white rounded-[35px] shadow-2xl overflow-hidden animate-[fadeIn_.3s_ease]">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white relative">

              <button
                onClick={() =>
                  setShowPayment(false)
                }
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center"
              >

                <FaTimes />

              </button>

              <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center text-4xl">

                <FaQrcode />

              </div>

              <h2 className="text-4xl font-black mt-6">
                Stripe UPI
              </h2>

              <p className="mt-2 opacity-80">
                Scan QR to complete payment
              </p>

            </div>

            {/* BODY */}
            <div className="p-8">

              {/* QR */}
              <div className="bg-gray-100 rounded-[30px] p-8 flex justify-center">

                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=amankumar@upi&pn=CRMSystem&am=2500"
                  alt="QR"
                  className="rounded-2xl"
                />

              </div>

              {/* INFO */}
              <div className="mt-8 space-y-5">

                <div className="flex justify-between items-center">

                  <p className="text-gray-500 font-bold">
                    Amount
                  </p>

                  <h3 className="text-2xl font-black">
                    ₹2500
                  </h3>

                </div>

                <div className="flex justify-between items-center">

                  <p className="text-gray-500 font-bold">
                    UPI ID
                  </p>

                  <h3 className="font-black">
                    amankumar@upi
                  </h3>

                </div>

              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-4 mt-10">

                <button className="py-4 rounded-2xl bg-green-100 text-green-600 font-bold flex items-center justify-center gap-3">

                  <FaGooglePay />

                  GPay

                </button>

                <button className="py-4 rounded-2xl bg-indigo-100 text-indigo-600 font-bold flex items-center justify-center gap-3">

                  <FaMobileAlt />

                  PhonePe

                </button>

              </div>

              {/* PAY */}
              <button className="w-full mt-6 py-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-lg shadow-xl hover:scale-[1.02] transition-all">

                Proceed Payment

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

/* =========================
   LEGEND
========================= */
const Legend = ({
  color,
  title,
}) => {

  return (
    <div className="flex items-center gap-4">

      <div
        className={`w-5 h-5 rounded-full ${color}`}
      ></div>

      <p className="font-bold text-gray-600">
        {title}
      </p>

    </div>
  );
};

/* =========================
   CLASS CARD
========================= */
const ClassCard = ({
  name,
  time,
}) => {

  return (
    <div className="p-5 rounded-3xl border border-gray-100 hover:shadow-lg transition-all">

      <div className="flex justify-between items-center">

        <div>

          <h3 className="text-xl font-black text-gray-800">
            {name}
          </h3>

          <div className="flex items-center gap-2 mt-2 text-gray-400 text-sm">

            <FaClock />

            {time}

          </div>

        </div>

        <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-2xl">

          <FaBook />

        </div>

      </div>

    </div>
  );
};

/* =========================
   PAYMENT CARD
========================= */
const PaymentCard = ({
  title,
  subtitle,
  icon,
  gradient,
  onClick,
}) => {

  return (
    <button
      onClick={onClick}
      className="p-8 rounded-[35px] bg-white border border-gray-100 shadow-xl hover:scale-[1.02] transition-all text-left"
    >

      <div
        className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${gradient} text-white flex items-center justify-center text-4xl shadow-xl`}
      >

        {icon}

      </div>

      <h2 className="text-3xl font-black text-gray-800 mt-6">
        {title}
      </h2>

      <p className="text-gray-500 mt-3 leading-relaxed">
        {subtitle}
      </p>

      <div
        className={`mt-8 w-full py-4 rounded-2xl bg-gradient-to-r ${gradient} text-white font-bold shadow-lg text-center`}
      >

        Continue

      </div>

    </button>
  );
};

export default StudentDashboard;