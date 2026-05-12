import { useState } from "react";
import { FaUser, FaLock, FaBell, FaGlobe, FaCamera } from "react-icons/fa";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: <FaUser /> },
    { id: "security", label: "Security", icon: <FaLock /> },
    { id: "notifications", label: "Notifications", icon: <FaBell /> },
  ];

  return (
    <div className="animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-black text-gray-800">Settings</h2>
        <p className="text-sm text-gray-400 font-medium mt-1 uppercase tracking-wider">Manage your account preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* TAB NAVIGATION */}
        <div className="w-full lg:w-64 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "bg-white text-gray-500 hover:bg-gray-50 border border-transparent"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* SETTINGS CONTENT */}
        <div className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
          {activeTab === "profile" && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              {/* Profile Photo Section */}
              <div className="flex items-center gap-6 pb-8 border-b border-gray-50">
                <div className="relative group">
                  <img
                    src="https://ui-avatars.com/api/?name=User&background=6366f1&color=fff&bold=true"
                    className="w-24 h-24 rounded-3xl border-4 border-indigo-50 shadow-xl"
                    alt="profile"
                  />
                  <button className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2 rounded-xl shadow-lg hover:scale-110 transition-transform">
                    <FaCamera size={14} />
                  </button>
                </div>
                <div>
                  <h4 className="font-black text-gray-800 text-lg">Your Profile Picture</h4>
                  <p className="text-sm text-gray-400 font-medium">PNG or JPG no larger than 5MB</p>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Aman Kumar Chhari"
                    className="w-full bg-gray-50 border-none px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-gray-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    defaultValue="aman@acadexa.edu"
                    disabled
                    className="w-full bg-gray-100 border-none px-5 py-3.5 rounded-2xl font-bold text-gray-400 cursor-not-allowed"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Bio</label>
                  <textarea
                    rows="4"
                    placeholder="Tell us about yourself..."
                    className="w-full bg-gray-50 border-none px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none font-bold text-gray-700"
                  ></textarea>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
              <div className="pb-4 border-b border-gray-50">
                <h4 className="font-black text-gray-800 text-lg">Change Password</h4>
                <p className="text-sm text-gray-400 font-medium">Keep your account secure with a strong password</p>
              </div>
              <div className="space-y-6 max-w-md">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Current Password</label>
                  <input type="password" underline className="w-full bg-gray-50 border-none px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">New Password</label>
                  <input type="password" underline className="w-full bg-gray-50 border-none px-5 py-3.5 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
                <div className="bg-indigo-50 p-4 rounded-2xl flex gap-4">
                  <FaGlobe className="text-indigo-600 mt-1" />
                  <p className="text-xs text-indigo-700 font-bold leading-relaxed">
                    Note: Changing your password will log you out from all other devices for security.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SAVE BUTTONS */}
          <div className="mt-12 flex justify-end gap-4">
            <button className="px-8 py-3 text-sm font-black text-gray-400 hover:text-gray-600 transition">Cancel</button>
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl text-sm font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition transform hover:-translate-y-1">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;