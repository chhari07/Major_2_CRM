import { useEffect } from "react";
import { supabase } from "/home/aman-kumar-chhari/Desktop/CRM-system/client/supabaseClient";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data } = await supabase.auth.getUser();

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profile.role !== "admin") {
        navigate("/");
      }
    };

    checkAdmin();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-500 text-white p-4 rounded-xl">
          Users
        </div>
        <div className="bg-green-500 text-white p-4 rounded-xl">
          Revenue
        </div>
        <div className="bg-purple-500 text-white p-4 rounded-xl">
          System Status
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;