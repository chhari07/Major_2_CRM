import {
  useEffect,
  useState,
} from "react";

import API from "../../Api/API";

import {
  FaGooglePay,
  FaUniversity,
  FaMoneyBillWave,
  FaQrcode,
  FaCreditCard,
  FaTrash,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";

function Payment() {

  /* =========================
     STATES
  ========================= */
  const [payments,
    setPayments] =
    useState([]);

  const [showPayment,
    setShowPayment] =
    useState(false);

  const [selectedMethod,
    setSelectedMethod] =
    useState("UPI");

  const [loading,
    setLoading] =
    useState(false);

  const [form,
    setForm] =
    useState({
      name: "",
      course: "",
      phone: "",
      amount: "2500",
      paymentMethod: "UPI",
      date: "",
    });

  /* =========================
     STRIPE PAYMENT LINK
  ========================= */

  // REPLACE WITH YOUR REAL STRIPE LINK
  const stripePaymentLink =
    "https://buy.stripe.com/test_14k5mQ8Rr5M78Le6oo";

  /* =========================
     FETCH PAYMENTS
  ========================= */
  const fetchPayments =
    async () => {

      try {

        const res =
          await API.get(
            "/payments"
          );

        setPayments(
          res.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchPayments();
  }, []);

  /* =========================
     HANDLE CHANGE
  ========================= */
  const handleChange =
    (e) => {

      setForm({
        ...form,
        [e.target.name]:
          e.target.value,
      });
    };

  /* =========================
     PAYMENT SUBMIT
  ========================= */
  const handlePayment =
    async () => {

      try {

        setLoading(true);

        // SAVE PAYMENT
        await API.post(
          "/payments",
          {
            ...form,
            paymentMethod:
              selectedMethod,
          }
        );

        fetchPayments();

        setLoading(false);

        // REDIRECT STRIPE
        window.open(
          stripePaymentLink,
          "_blank"
        );

        setShowPayment(false);

        alert(
          "Redirecting to Stripe Payment..."
        );

      } catch (error) {

        console.log(error);

        setLoading(false);
      }
    };

  /* =========================
     DELETE
  ========================= */
  const handleDelete =
    async (id) => {

      try {

        await API.delete(
          `/payments/${id}`
        );

        fetchPayments();

      } catch (error) {

        console.log(error);
      }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#ECFDF5] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">

        <div>

          <p className="uppercase tracking-[5px] text-indigo-600 font-black text-sm">
            Student Payment Portal
          </p>

          <h1 className="text-5xl font-black text-gray-800 mt-2">
            Payment Management
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Secure payments using Stripe UPI, QR,
            Google Pay, PhonePe & Cards
          </p>

        </div>

        {/* DUE CARD */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[30px] p-8 text-white shadow-2xl">

          <p className="uppercase text-sm opacity-80 font-bold">
            Total Due
          </p>

          <h2 className="text-6xl font-black mt-3">
            ₹2500
          </h2>

        </div>

      </div>

      {/* PAYMENT FORM */}
      <div className="bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <input
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={
              handleChange
            }
            className="border border-gray-200 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={
              handleChange
            }
            className="border border-gray-200 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={
              handleChange
            }
            className="border border-gray-200 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={
              handleChange
            }
            className="border border-gray-200 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={
              handleChange
            }
            className="border border-gray-200 rounded-2xl p-5 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={() =>
              setShowPayment(true)
            }
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 font-black text-lg shadow-xl hover:scale-[1.02] transition-all"
          >

            Proceed Payment

          </button>

        </div>

      </div>

      {/* PAYMENT TABLE */}
      <div className="mt-10 bg-white/80 backdrop-blur-xl border border-white rounded-[35px] shadow-2xl p-8 overflow-x-auto">

        <h2 className="text-3xl font-black text-gray-800 mb-8">
          Payment Records
        </h2>

        <table className="w-full min-w-[900px]">

          <thead>

            <tr className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">

              <th className="p-5 text-left rounded-l-2xl">
                Student
              </th>

              <th>
                Course
              </th>

              <th>
                Phone
              </th>

              <th>
                Amount
              </th>

              <th>
                Method
              </th>

              <th>
                Date
              </th>

              <th className="rounded-r-2xl">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {payments.map(
              (item) => (

                <tr
                  key={item._id}
                  className="border-b hover:bg-indigo-50/50 transition-all"
                >

                  <td className="p-5 font-bold">
                    {item.name}
                  </td>

                  <td>
                    {item.course}
                  </td>

                  <td>
                    {item.phone}
                  </td>

                  <td className="font-black text-green-600">
                    ₹
                    {item.amount}
                  </td>

                  <td>

                    <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-bold">

                      {
                        item.paymentMethod
                      }

                    </span>

                  </td>

                  <td>
                    {item.date}
                  </td>

                  <td>

                    <button
                      onClick={() =>
                        handleDelete(
                          item._id
                        )
                      }
                      className="w-12 h-12 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center hover:scale-110 transition-all"
                    >

                      <FaTrash />

                    </button>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

      {/* PAYMENT MODAL */}
      {showPayment && (

        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">

          <div className="w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden">

            {/* HEADER */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white relative">

              <button
                onClick={() =>
                  setShowPayment(false)
                }
                className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/20 flex items-center justify-center"
              >

                <FaTimes />

              </button>

              <h2 className="text-4xl font-black">
                Stripe Payment
              </h2>

              <p className="mt-3 opacity-80">
                Pay securely using UPI, QR or Cards
              </p>

            </div>

            {/* BODY */}
            <div className="p-8">

              {/* METHODS */}
              <div className="grid grid-cols-2 gap-5">

                <MethodCard
                  active={
                    selectedMethod ===
                    "UPI"
                  }
                  onClick={() =>
                    setSelectedMethod(
                      "UPI"
                    )
                  }
                  icon={<FaGooglePay />}
                  title="UPI"
                />

                <MethodCard
                  active={
                    selectedMethod ===
                    "QR"
                  }
                  onClick={() =>
                    setSelectedMethod(
                      "QR"
                    )
                  }
                  icon={<FaQrcode />}
                  title="QR Code"
                />

                <MethodCard
                  active={
                    selectedMethod ===
                    "Card"
                  }
                  onClick={() =>
                    setSelectedMethod(
                      "Card"
                    )
                  }
                  icon={
                    <FaCreditCard />
                  }
                  title="Cards"
                />

                <MethodCard
                  active={
                    selectedMethod ===
                    "Bank"
                  }
                  onClick={() =>
                    setSelectedMethod(
                      "Bank"
                    )
                  }
                  icon={
                    <FaUniversity />
                  }
                  title="Bank"
                />

              </div>

              {/* STRIPE QR */}
              {(selectedMethod ===
                "UPI" ||
                selectedMethod ===
                  "QR") && (

                <div className="mt-10 text-center">

                  <div className="bg-gray-100 rounded-[30px] p-8 inline-block">

                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
                        stripePaymentLink
                      )}`}
                      alt="Stripe QR"
                      className="rounded-2xl"
                    />

                  </div>

                  <p className="mt-5 text-gray-500 font-bold">
                    Scan QR using Google Pay,
                    PhonePe, Paytm or any UPI app
                  </p>

                </div>
              )}

              {/* CARD */}
              {selectedMethod ===
                "Card" && (

                <div className="mt-10 space-y-5">

                  <input
                    placeholder="Card Number"
                    className="w-full border border-gray-200 rounded-2xl p-5"
                  />

                  <div className="grid grid-cols-2 gap-5">

                    <input
                      placeholder="MM/YY"
                      className="border border-gray-200 rounded-2xl p-5"
                    />

                    <input
                      placeholder="CVV"
                      className="border border-gray-200 rounded-2xl p-5"
                    />

                  </div>

                </div>
              )}

              {/* BANK */}
              {selectedMethod ===
                "Bank" && (

                <div className="mt-10 bg-indigo-50 rounded-[30px] p-6">

                  <p className="font-bold text-gray-700">
                    Account Name: CRM System
                  </p>

                  <p className="mt-3">
                    Account No: 1234567890
                  </p>

                  <p className="mt-3">
                    IFSC: SBIN0004587
                  </p>

                </div>
              )}

              {/* PAY BUTTON */}
              <button
                onClick={
                  handlePayment
                }
                disabled={loading}
                className="w-full mt-10 py-5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-black text-lg shadow-xl hover:scale-[1.02] transition-all"
              >

                {loading ? (
                  "Processing..."
                ) : (
                  <>
                    <FaCheckCircle className="inline mr-3" />

                    Pay ₹
                    {form.amount}
                  </>
                )}

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

/* =========================
   METHOD CARD
========================= */
const MethodCard = ({
  icon,
  title,
  active,
  onClick,
}) => {

  return (
    <button
      onClick={onClick}
      className={`p-6 rounded-3xl border-2 transition-all ${
        active
          ? "border-indigo-600 bg-indigo-50"
          : "border-gray-200"
      }`}
    >

      <div className="text-4xl text-indigo-600 flex justify-center">

        {icon}

      </div>

      <p className="mt-4 font-black text-gray-700">
        {title}
      </p>

    </button>
  );
};

export default Payment;