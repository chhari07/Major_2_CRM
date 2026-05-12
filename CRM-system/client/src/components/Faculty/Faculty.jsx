import {
  useState,
  useEffect,
} from "react";

import API from "./../../Api/API";


import {
  FaChalkboardTeacher,
  FaTrash,
  FaSearch,
  FaUsers,
} from "react-icons/fa";

const Faculty = () => {

  // FACULTY
  const [faculty, setFaculty] =
    useState([]);

  // FORM
  const [form, setForm] =
    useState({
      name: "",
      subject: "",
      email: "",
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

  // FETCH
  const fetchFaculty =
    async () => {

      try {

        const res =
          await API.get(
            "/faculty"
          );

        setFaculty(res.data);

      } catch (error) {

        console.log(error);
      }
    };

  useEffect(() => {
    fetchFaculty();
  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  // ADD FACULTY
  const handleAdd =
    async () => {

      try {

        setLoading(true);

        const formData =
          new FormData();

        formData.append(
          "name",
          form.name
        );

        formData.append(
          "subject",
          form.subject
        );

        formData.append(
          "email",
          form.email
        );

        if (file) {

          formData.append(
            "image",
            file
          );
        }

        await API.post(
          "/faculty",
          formData
        );

        fetchFaculty();

        setForm({
          name: "",
          subject: "",
          email: "",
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
          `/faculty/${id}`
        );

        fetchFaculty();

      } catch (error) {

        console.log(error);
      }
    };

  // FILTER
  const filtered =
    faculty.filter((f) =>
      f.name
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
            Faculty Management
          </h1>

          <p className="text-gray-500">
            Manage faculty records
          </p>

        </div>

        {/* STATS */}
        <div className="bg-white shadow rounded-3xl p-5 flex items-center gap-4">

          <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-2xl">
            <FaUsers />
          </div>

          <div>

            <p className="text-sm text-gray-500">
              Total Faculty
            </p>

            <h2 className="text-3xl font-black">
              {faculty.length}
            </h2>

          </div>

        </div>

      </div>

      {/* FORM */}
      <div className="bg-white shadow rounded-3xl p-6 mb-8">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

          <input
            name="name"
            value={form.name}
            onChange={
              handleChange
            }
            placeholder="Faculty Name"
            className="p-4 border rounded-2xl"
          />

          <input
            name="subject"
            value={form.subject}
            onChange={
              handleChange
            }
            placeholder="Subject"
            className="p-4 border rounded-2xl"
          />

          <input
            name="email"
            value={form.email}
            onChange={
              handleChange
            }
            placeholder="Email"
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
            className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-2xl font-bold"
          >

            {loading
              ? "Adding..."
              : "Add Faculty"}

          </button>

        </div>

      </div>

      {/* SEARCH */}
      <div className="bg-white shadow rounded-3xl p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Faculty Members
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
                  Faculty
                </th>

                <th>
                  Subject
                </th>

                <th>
                  Email
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.map(
                (f) => (

                  <tr
                    key={f._id}
                    className="border-b"
                  >

                    {/* FACULTY */}
                    <td className="p-4">

                      <div className="flex items-center gap-4">

                        <img
                          src={
                            f.image
                              ? `http://localhost:5000/uploads/${f.image}`
                              : "https://ui-avatars.com/api/?name=Faculty"
                          }
                          alt=""
                          className="w-14 h-14 rounded-2xl object-cover"
                        />

                        <div>

                          <h3 className="font-bold">
                            {f.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Faculty
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* SUBJECT */}
                    <td>
                      {f.subject}
                    </td>

                    {/* EMAIL */}
                    <td>
                      {f.email}
                    </td>

                    {/* DELETE */}
                    <td>

                      <button
                        onClick={() =>
                          handleDelete(
                            f._id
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

export default Faculty;