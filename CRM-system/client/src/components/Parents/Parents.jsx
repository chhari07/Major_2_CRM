import { useState } from "react";

const Parents = () => {
  const [parents, setParents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    student: "",
  });

  const handleAdd = () => {
    if (!form.name) return;

    setParents([...parents, { ...form, id: Date.now() }]);
    setForm({ name: "", phone: "", student: "" });
  };

  const handleDelete = (id) => {
    setParents(parents.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6">

      <h2 className="text-xl font-bold">Parents</h2>

      {/* FORM */}
      <div className="grid md:grid-cols-3 gap-3">
        <input
          placeholder="Parent Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="p-2 border rounded"
        />

        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="p-2 border rounded"
        />

        <input
          placeholder="Student Name"
          value={form.student}
          onChange={(e) => setForm({ ...form, student: e.target.value })}
          className="p-2 border rounded"
        />

        <button
          onClick={handleAdd}
          className="bg-purple-600 text-white py-2 rounded"
        >
          Add Parent
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl p-4 shadow">
        {parents.map((p) => (
          <div key={p.id} className="flex justify-between border-b py-2">
            <span>{p.name} - {p.student}</span>
            <button
              onClick={() => handleDelete(p.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Parents;