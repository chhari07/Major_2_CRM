import {
  useState,
  useEffect,
} from "react";
import API from "./../../Api/API";
import {
  FaUserGraduate,
  FaTrash,
  FaSearch,
  FaUsers,
} from "react-icons/fa";

const Students = () => {

  // FORM
  const [form, setForm] =
    useState({
      name: "",
      phone: "",
      course: "",
      parentName: "",
      parentPhone: "",
    });

  // FILE
  const [file, setFile] =
    useState(null);

  // STUDENTS
  const [students, setStudents] =
    useState([]);

  // SEARCH
  const [search, setSearch] =
    useState("");

  // LOADING
  const [loading, setLoading] =
    useState(false);

  // FETCH STUDENTS
  const fetchStudents =
    async () => {

      try {

        const res =
          await API.get(
            "/students"
          );

        setStudents(res.data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchStudents();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  // ADD STUDENT
  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const formData =
          new FormData();

        formData.append(
          "name",
          form.name
        );

        formData.append(
          "phone",
          form.phone
        );

        formData.append(
          "course",
          form.course
        );

        formData.append(
          "parentName",
          form.parentName
        );

        formData.append(
          "parentPhone",
          form.parentPhone
        );

        if (file) {

          formData.append(
            "image",
            file
          );
        }

        await API.post(
          "/students",
          formData
        );

        fetchStudents();

        setForm({
          name: "",
          phone: "",
          course: "",
          parentName: "",
          parentPhone: "",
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
          `/students/${id}`
        );

        fetchStudents();

      } catch (error) {

        console.log(error);
      }
    };

  // FILTER
  const filtered =
    students.filter((s) =>
      s.name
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
            Student Management
          </h1>

          <p className="text-gray-500">
            Manage all students
          </p>

        </div>

        {/* STATS */}
        <div className="bg-white shadow rounded-3xl p-5 flex items-center gap-4">

          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
            <FaUsers />
          </div>

          <div>

            <p className="text-sm text-gray-500">
              Total Students
            </p>

            <h2 className="text-3xl font-black">
              {students.length}
            </h2>

          </div>

        </div>

      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded-3xl p-6 mb-8"
      >

        <div className="flex items-center gap-3 mb-6">

          <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
            <FaUserGraduate />
          </div>

          <div>

            <h2 className="text-2xl font-bold">
              Add Student
            </h2>

            <p className="text-gray-500 text-sm">
              Create student profile
            </p>

          </div>

        </div>

        {/* INPUTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          <input
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            placeholder="Student Name"
            className="p-4 border rounded-2xl"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={
              handleChange
            }
            placeholder="Phone"
            className="p-4 border rounded-2xl"
          />

          <input
            name="course"
            value={form.course}
            onChange={
              handleChange
            }
            placeholder="Course"
            className="p-4 border rounded-2xl"
          />

          <input
            name="parentName"
            value={
              form.parentName
            }
            onChange={
              handleChange
            }
            placeholder="Parent Name"
            className="p-4 border rounded-2xl"
          />

          <input
            name="parentPhone"
            value={
              form.parentPhone
            }
            onChange={
              handleChange
            }
            placeholder="Parent Phone"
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
            disabled={loading}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-2xl font-bold"
          >

            {loading
              ? "Adding..."
              : "Add Student"}

          </button>

        </div>

      </form>

      {/* SEARCH */}
      <div className="bg-white shadow rounded-3xl p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Students List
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
                  Student
                </th>

                <th>
                  Course
                </th>

                <th>
                  Phone
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.map(
                (s) => (

                  <tr
                    key={s._id}
                    className="border-b"
                  >

                    {/* STUDENT */}
                    <td className="p-4">

                      <div className="flex items-center gap-4">

                        <img
                          src={
                            s.image
                              ? `http://localhost:5000/uploads/${s.image}`
                              : "https://ui-avatars.com/api/?name=Student"
                          }
                          alt=""
                          className="w-14 h-14 rounded-2xl object-cover"
                        />

                        <div>

                          <h3 className="font-bold">
                            {s.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            {
                              s.parentName
                            }
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* COURSE */}
                    <td>
                      {s.course}
                    </td>

                    {/* PHONE */}
                    <td>
                      {s.phone}
                    </td>

                    {/* DELETE */}
                    <td>

                      <button
                        onClick={() =>
                          handleDelete(
                            s._id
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

export default Students;