import {
  useState,
  useEffect,
} from "react";

import API from "./../../Api/API";


import {
  FaCommentDots,
  FaTrash,
  FaSearch,
  FaUsers,
  FaPhone,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

function Appeals() {

  // APPEALS
  const [appeals, setAppeals] =
    useState([]);

  // FORM
  const [form, setForm] =
    useState({
      name: "",
      phone: "",
      comment: "",
      status: "Pending",
    });

  // SEARCH
  const [search, setSearch] =
    useState("");

  // LOADING
  const [loading, setLoading] =
    useState(false);

  // FETCH APPEALS
  const fetchAppeals =
    async () => {

      try {

        const res =
          await API.get(
            "/appeals"
          );

        setAppeals(res.data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchAppeals();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  // ADD APPEAL
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (
        !form.name ||
        !form.phone ||
        !form.comment
      ) {
        return alert(
          "Please fill all fields"
        );
      }

      try {

        setLoading(true);

        await API.post(
          "/appeals",
          form
        );

        fetchAppeals();

        setForm({
          name: "",
          phone: "",
          comment: "",
          status:
            "Pending",
        });

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  // DELETE
  const handleDelete =
    async (id) => {

      try {

        await API.delete(
          `/appeals/${id}`
        );

        fetchAppeals();

      } catch (error) {

        console.log(error);
      }
    };

  // FILTER
  const filtered =
    appeals.filter((a) =>
      a.name
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // TODAY COUNT
  const todayCount =
    appeals.filter((a) => {

      const today =
        new Date()
          .toISOString()
          .split("T")[0];

      const appealDate =
        new Date(
          a.createdAt
        )
          .toISOString()
          .split("T")[0];

      return (
        today === appealDate
      );
    }).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF2FF] via-[#F8FAFC] to-[#FFF1F2] p-4 md:p-8">

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-8">

        <div>

          <p className="uppercase tracking-[4px] text-red-600 font-bold text-sm">
            Support Dashboard
          </p>

          <h1 className="text-4xl md:text-5xl font-black text-gray-800 mt-2">
            Appeals Management
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Manage student complaints and support requests
          </p>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          {/* TOTAL */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-xl p-5">

            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center text-2xl">
              <FaCommentDots />
            </div>

            <h2 className="text-3xl font-black mt-4">
              {appeals.length}
            </h2>

            <p className="text-gray-500 mt-1">
              Total Appeals
            </p>

          </div>

          {/* TODAY */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-xl p-5">

            <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
              <FaCalendarAlt />
            </div>

            <h2 className="text-3xl font-black mt-4">
              {todayCount}
            </h2>

            <p className="text-gray-500 mt-1">
              Today's Appeals
            </p>

          </div>

          {/* STUDENTS */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-xl p-5">

            <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl">
              <FaUsers />
            </div>

            <h2 className="text-3xl font-black mt-4">
              {
                new Set(
                  appeals.map(
                    (a) => a.name
                  )
                ).size
              }
            </h2>

            <p className="text-gray-500 mt-1">
              Students
            </p>

          </div>

          {/* RESOLVED */}
          <div className="bg-white/80 backdrop-blur-xl border border-white rounded-3xl shadow-xl p-5">

            <div className="w-14 h-14 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center text-2xl">
              <FaCheckCircle />
            </div>

            <h2 className="text-3xl font-black mt-4">
              {
                appeals.filter(
                  (a) =>
                    a.status ===
                    "Resolved"
                ).length
              }
            </h2>

            <p className="text-gray-500 mt-1">
              Resolved
            </p>

          </div>

        </div>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-[35px] p-6 md:p-8 mb-10"
      >

        <div className="flex items-center gap-5 mb-8">

          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 text-white rounded-3xl flex items-center justify-center text-3xl shadow-lg">
            <FaCommentDots />
          </div>

          <div>

            <h2 className="text-3xl font-black">
              Add Appeal
            </h2>

            <p className="text-gray-500 mt-1">
              Create new support request
            </p>

          </div>

        </div>

        {/* INPUTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {/* NAME */}
          <input
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            placeholder="Student Name"
            className="p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-red-500 bg-white"
          />

          {/* PHONE */}
          <div className="relative">

            <FaPhone className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              name="phone"
              value={form.phone}
              onChange={
                handleChange
              }
              placeholder="Phone Number"
              className="w-full pl-14 p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-red-500 bg-white"
            />

          </div>

          {/* STATUS */}
          <select
            name="status"
            value={form.status}
            onChange={
              handleChange
            }
            className="p-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-red-500 bg-white"
          >

            <option>
              Pending
            </option>

            <option>
              In Progress
            </option>

            <option>
              Resolved
            </option>

          </select>

        </div>

        {/* COMMENT */}
        <textarea
          name="comment"
          value={form.comment}
          onChange={
            handleChange
          }
          placeholder="Write appeal or complaint..."
          rows="5"
          className="w-full mt-5 p-5 rounded-3xl border border-gray-200 outline-none focus:ring-2 focus:ring-red-500 bg-white resize-none"
        />

        {/* BUTTON */}
        <div className="flex justify-end mt-8">

          <button
            disabled={loading}
            className="px-10 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold text-lg shadow-lg hover:scale-105 transition-all duration-300"
          >

            {loading
              ? "Submitting..."
              : "Add Appeal"}

          </button>

        </div>

      </form>

      {/* TABLE */}
      <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-[35px] p-6 md:p-8">

        {/* TOP */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">

          <div>

            <h2 className="text-3xl font-black">
              Appeals Records
            </h2>

            <p className="text-gray-500 mt-1">
              View all student complaints and requests
            </p>

          </div>

          {/* SEARCH */}
          <div className="relative w-full md:w-[320px]">

            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search student..."
              className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-red-500 bg-white"
            />

          </div>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead>

              <tr className="bg-gradient-to-r from-red-600 to-pink-600 text-white">

                <th className="p-5 text-left rounded-l-2xl">
                  Student
                </th>

                <th>
                  Phone
                </th>

                <th>
                  Comment
                </th>

                <th>
                  Status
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

              {filtered.length ===
              0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-20 text-gray-400"
                  >

                    No Appeals Found

                  </td>

                </tr>

              ) : (

                filtered.map(
                  (a) => (

                    <tr
                      key={a._id}
                      className="border-b hover:bg-red-50/50 transition-all"
                    >

                      {/* STUDENT */}
                      <td className="p-5">

                        <div className="flex items-center gap-4">

                          <img
                            src={`https://ui-avatars.com/api/?name=${a.name}`}
                            alt=""
                            className="w-14 h-14 rounded-2xl shadow"
                          />

                          <div>

                            <h3 className="font-bold text-lg">
                              {a.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                              Student
                            </p>

                          </div>

                        </div>

                      </td>

                      {/* PHONE */}
                      <td>
                        {a.phone}
                      </td>

                      {/* COMMENT */}
                      <td className="max-w-[350px] truncate">
                        {a.comment}
                      </td>

                      {/* STATUS */}
                      <td>

                        <span
                          className={`px-4 py-2 rounded-full text-sm font-bold ${
                            a.status ===
                            "Resolved"
                              ? "bg-green-100 text-green-600"
                              : a.status ===
                                "In Progress"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-red-100 text-red-600"
                          }`}
                        >

                          {a.status}

                        </span>

                      </td>

                      {/* DATE */}
                      <td>
                        {new Date(
                          a.createdAt
                        ).toLocaleDateString()}
                      </td>

                      {/* DELETE */}
                      <td>

                        <button
                          onClick={() =>
                            handleDelete(
                              a._id
                            )
                          }
                          className="w-12 h-12 bg-red-100 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all"
                        >

                          <FaTrash />

                        </button>

                      </td>

                    </tr>
                  )
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Appeals;