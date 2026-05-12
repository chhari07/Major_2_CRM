import {
  useState,
  useEffect,
} from "react";

import API from "./../../Api/API";

import {
  FaBook,
  FaTrash,
  FaSearch,
  FaLayerGroup,
} from "react-icons/fa";

const Courses = () => {

  // COURSES
  const [courses, setCourses] =
    useState([]);

  // FORM
  const [form, setForm] =
    useState({
      title: "",
      duration: "",
      fee: "",
    });

  // FILE
  const [file, setFile] =
    useState(null);

  // SEARCH
  const [search, setSearch] =
    useState("");

  // LOADING
  const [loading, setLoading] =
    useState(false);

  // FETCH COURSES
  const fetchCourses =
    async () => {

      try {

        const res =
          await API.get(
            "/courses"
          );

        setCourses(res.data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchCourses();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  // ADD COURSE
  const handleAdd =
    async () => {

      try {

        setLoading(true);

        const formData =
          new FormData();

        formData.append(
          "title",
          form.title
        );

        formData.append(
          "duration",
          form.duration
        );

        formData.append(
          "fee",
          form.fee
        );

        if (file) {

          formData.append(
            "image",
            file
          );
        }

        await API.post(
          "/courses",
          formData
        );

        fetchCourses();

        setForm({
          title: "",
          duration: "",
          fee: "",
        });

        setFile(null);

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
          `/courses/${id}`
        );

        fetchCourses();

      } catch (error) {

        console.log(error);
      }
    };

  // FILTER
  const filtered =
    courses.filter((c) =>
      c.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="p-6 bg-[#F4F7FB] min-h-screen">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between gap-5 mb-8">

        <div>

          <h1 className="text-3xl font-black">
            Course Management
          </h1>

          <p className="text-gray-500">
            Manage courses and fees
          </p>

        </div>

        {/* STATS */}
        <div className="bg-white shadow rounded-3xl p-5 flex items-center gap-4">

          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl">
            <FaLayerGroup />
          </div>

          <div>

            <p className="text-sm text-gray-500">
              Total Courses
            </p>

            <h2 className="text-3xl font-black">
              {courses.length}
            </h2>

          </div>

        </div>

      </div>

      {/* FORM */}
      <div className="bg-white shadow rounded-3xl p-6 mb-8">

        <div className="flex items-center gap-4 mb-6">

          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
            <FaBook />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Add Course
            </h2>

            <p className="text-gray-500 text-sm">
              Create new course
            </p>

          </div>

        </div>

        {/* INPUTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          <input
            name="title"
            value={form.title}
            onChange={
              handleChange
            }
            placeholder="Course Title"
            className="p-4 border rounded-2xl"
          />

          <input
            name="duration"
            value={form.duration}
            onChange={
              handleChange
            }
            placeholder="Duration"
            className="p-4 border rounded-2xl"
          />

          <input
            name="fee"
            value={form.fee}
            onChange={
              handleChange
            }
            placeholder="Fee"
            className="p-4 border rounded-2xl"
          />

          <input
            type="file"
            onChange={(e) =>
              setFile(
                e.target.files[0]
              )
            }
            className="p-4 border rounded-2xl bg-white"
          />

        </div>

        {/* BUTTON */}
        <div className="flex justify-end mt-6">

          <button
            onClick={handleAdd}
            disabled={loading}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-2xl font-bold"
          >

            {loading
              ? "Adding..."
              : "Add Course"}

          </button>

        </div>

      </div>

      {/* SEARCH */}
      <div className="bg-white shadow rounded-3xl p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Courses List
          </h2>

          <div className="relative">

            <FaSearch className="absolute left-4 top-4 text-gray-400" />

            <input
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search..."
              className="pl-12 p-3 border rounded-2xl"
            />

          </div>

        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="bg-gray-100">

                <th className="p-4 text-left">
                  Course
                </th>

                <th>
                  Duration
                </th>

                <th>
                  Fee
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.map(
                (c) => (

                  <tr
                    key={c._id}
                    className="border-b"
                  >

                    {/* COURSE */}
                    <td className="p-4">

                      <div className="flex items-center gap-4">

                        <img
                          src={
                            c.image
                              ? `http://localhost:5000/uploads/${c.image}`
                              : "https://ui-avatars.com/api/?name=Course"
                          }
                          alt=""
                          className="w-14 h-14 rounded-2xl object-cover"
                        />

                        <div>

                          <h3 className="font-bold">
                            {c.title}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Course
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* DURATION */}
                    <td>
                      {c.duration}
                    </td>

                    {/* FEE */}
                    <td>
                      ₹{c.fee}
                    </td>

                    {/* DELETE */}
                    <td>

                      <button
                        onClick={() =>
                          handleDelete(
                            c._id
                          )
                        }
                        className="w-10 h-10 bg-red-100 text-red-500 rounded-xl flex items-center justify-center"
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

      </div>

    </div>
  );
};

export default Courses;