import { useEffect, useState } from "react";
import { supabase } from "/home/aman-kumar-chhari/Desktop/CRM-system/client/src/supabaseClient";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const getUserData = async () => {
      try {
        // 🔐 Get Auth User
        const { data: userData } = await supabase.auth.getUser();

        if (!userData.user) {
          navigate("/");
          return;
        }

        setUser(userData.user);

        // 🔥 Get Profile (role + name)
        const { data: profileData, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", userData.user.id)
          .single();

        if (error) throw error;

        setProfile(profileData);

      } catch (err) {
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    getUserData();
  }, [navigate]);

  // 🔐 Logout
  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Account...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white">

      {/* 🎨 LEFT SIDE */}
      <div className="hidden md:flex w-1/2 items-center justify-center
        bg-gradient-to-br from-purple-200 via-purple-100 to-white relative">

        <div className="absolute w-72 h-72 bg-purple-300 opacity-30 rounded-full blur-3xl"></div>

        <div className="text-left px-10">
          <h1 className="text-4xl font-bold text-black mb-2">Acadexa</h1>
          <p className="text-gray-600">
            Manage your academic journey with ease.
          </p>
        </div>
      </div>

      {/* 🧊 RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

          {/* 🔥 HEADER */}
          <h2 className="text-2xl font-bold mb-6 text-center">
            My Account
          </h2>

          {/* 👤 USER INFO */}
          <div className="space-y-4">

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-semibold">
                {profile?.full_name || "N/A"}
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-semibold">
                {user?.email}
              </p>
            </div>

            <div className="p-4 border rounded-lg">
              <p className="text-sm text-gray-500">Role</p>
              <p className="font-semibold capitalize">
                {profile?.role}
              </p>
            </div>

          </div>

          {/* 🚪 ACTIONS */}
          <div className="mt-6 space-y-3">

            <button
              onClick={() => navigate("/")}
              className="w-full border py-3 rounded-lg hover:bg-gray-100"
            >
              Back to Home
            </button>

            <button
              onClick={handleLogout}
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800"
            >
              Logout
            </button>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Account;