import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaGraduationCap,
  FaUsers,
  FaBook,
  FaCreditCard,
  FaComments,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = ({ role }) => {
  const { pathname } = useLocation();

  const navConfigs = {
    admin: [
      { to: "/", icon: <FaHome />, label: "Overview" },
      { to: "/students", icon: <FaGraduationCap />, label: "Students" },
      { to: "/faculty", icon: <FaUsers />, label: "Faculty" },
      { to: "/courses", icon: <FaBook />, label: "Courses" },
      { to: "/payments", icon: <FaCreditCard />, label: "Payments" },
      { to: "/appeals", icon: <FaComments />, label: "Appeals" },
      { to: "/reports", icon: <FaChartBar />, label: "Reports" },
      { to: "/settings", icon: <FaCog />, label: "Settings" },
    ],
    faculty: [
      { to: "/", icon: <FaHome />, label: "Overview" },
      { to: "/students", icon: <FaUsers />, label: "My Students" },
      { to: "/attendance", icon: <FaChartBar />, label: "Attendance" },
      { to: "/courses", icon: <FaBook />, label: "Courses" },
      { to: "/appeals", icon: <FaComments />, label: "Appeals" },
      { to: "/reports", icon: <FaChartBar />, label: "Reports" },
      { to: "/settings", icon: <FaCog />, label: "Settings" },
    ],
    student: [
      { to: "/", icon: <FaHome />, label: "Overview" },
      { to: "/my-courses", icon: <FaBook />, label: "My Courses" },
      { to: "/attendance", icon: <FaChartBar />, label: "Attendance" },
      { to: "/payments", icon: <FaCreditCard />, label: "Payments" },
      { to: "/appeals", icon: <FaComments />, label: "Appeals" },
      { to: "/profile", icon: <FaUsers />, label: "Profile" },
      { to: "/settings", icon: <FaCog />, label: "Settings" },
    ],
  };

  const navItems = navConfigs[role] || [];

  return (
    <aside className="w-64 bg-white border-r flex flex-col h-screen sticky top-0">

      {/* LOGO */}
      <div className="p-6">

        <div className="flex items-center gap-1 animate-logoEntrance">

          <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ACA
          </span>

          <span className="text-xl font-black text-gray-900">
            DEX
          </span>

          <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            A
          </span>

          <span className="ml-1 text-lg animate-starSparkle">
            ✦
          </span>
        </div>

        <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
          Education CRM
        </p>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.to}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-medium ${
              pathname === item.to
                ? "bg-indigo-600 text-white shadow-md"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* LOGOUT */}
      <div className="p-6 border-t">
        <button className="flex items-center gap-4 text-gray-500 hover:text-red-600 transition font-medium px-4">
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes logoEntrance {
          0% {
            transform: scale(0.7);
            opacity: 0;
            filter: blur(10px);
          }
          100% {
            transform: scale(1);
            opacity: 1;
            filter: blur(0);
          }
        }

        @keyframes starSparkle {
          0%,100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.3) rotate(20deg);
          }
        }

        .animate-logoEntrance {
          animation: logoEntrance 0.8s ease forwards;
        }

        .animate-starSparkle {
          animation: starSparkle 2s infinite;
        }
      `}</style>

    </aside>
  );
};

export default Sidebar;