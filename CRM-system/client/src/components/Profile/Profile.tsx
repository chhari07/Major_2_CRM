import { useEffect, useState } from "react";
import { supabase } from "/home/aman-kumar-chhari/Desktop/CRM-system/client/src/supabaseClient";
const Profile = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setProfile(data);
      setLoading(false);
    };

    load();
  }, []);

  const handleUpdate = async () => {
    await supabase.from("profiles").update(profile).eq("id", user.id);
    alert("Updated!");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      <div className="bg-white p-6 rounded shadow flex gap-4">
        <div className="w-16 h-16 bg-indigo-600 text-white flex items-center justify-center rounded-full text-2xl">
          {user.email[0]}
        </div>

        <div>
          <h2 className="text-xl font-bold">{profile.full_name}</h2>
          <p>{user.email}</p>
          <span className="text-sm text-indigo-500">{profile.role}</span>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow space-y-4">

        <input
          value={profile.full_name || ""}
          onChange={(e) =>
            setProfile({ ...profile, full_name: e.target.value })
          }
          className="w-full p-3 border rounded"
        />

        <input
          value={profile.phone || ""}
          onChange={(e) =>
            setProfile({ ...profile, phone: e.target.value })
          }
          className="w-full p-3 border rounded"
        />

        <button
          onClick={handleUpdate}
          className="bg-indigo-600 text-white px-6 py-3 rounded"
        >
          Save
        </button>
      </div>

    </div>
  );
};

export default Profile;