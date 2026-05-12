import {
  useState,
  useEffect,
} from "react";

import {
  Link,
  useLocation,
  Outlet,
} from "react-router-dom";

import {
  FaHome,
  FaGraduationCap,
  FaUsers,
  FaCreditCard,
  FaUser,
  FaComments,
  FaBell,
  FaSearch,
  FaSignOutAlt,
  FaCog,
  FaChartBar,
  FaBook,
  FaBars,
} from "react-icons/fa";

// ROLE TITLES
const dashboardTitle = {
  admin: "Admin Dashboard",
  faculty: "Faculty Dashboard",
  student: "Student Dashboard",
};

// NAVIGATION
const navItemsByRole = {
  admin: [
    {
      to: "/",
      icon: <FaHome />,
      label: "Overview",
    },

    {
      to: "/students",
      icon: <FaGraduationCap />,
      label: "Students",
    },

    {
      to: "/faculty",
      icon: <FaUsers />,
      label: "Faculty",
    },

    {
      to: "/courses",
      icon: <FaBook />,
      label: "Courses",
    },

    {
      to: "/payment",
      icon: <FaCreditCard />,
      label: "Payments",
    },

    {
      to: "/appeals",
      icon: <FaComments />,
      label: "Appeals",
    },

    {
      to: "/reports",
      icon: <FaChartBar />,
      label: "Reports",
    },

    {
      to: "/settings",
      icon: <FaCog />,
      label: "Settings",
    },
  ],

  faculty: [
    {
      to: "/",
      icon: <FaHome />,
      label: "Overview",
    },

    {
      to: "/students",
      icon: <FaUsers />,
      label: "My Students",
    },

    {
      to: "/attendance",
      icon: <FaUser />,
      label: "Attendance",
    },

    {
      to: "/courses",
      icon: <FaBook />,
      label: "Courses",
    },

    {
      to: "/appeals",
      icon: <FaComments />,
      label: "Appeals",
    },

    {
      to: "/settings",
      icon: <FaCog />,
      label: "Settings",
    },
  ],

  student: [
    {
      to: "/",
      icon: <FaHome />,
      label: "Overview",
    },

    {
      to: "/courses",
      icon: <FaBook />,
      label: "My Courses",
    },

    {
      to: "/attendance",
      icon: <FaUser />,
      label: "Attendance",
    },

    {
      to: "/payment",
      icon: <FaCreditCard />,
      label: "Payments",
    },

    {
      to: "/profile",
      icon: <FaUser />,
      label: "Profile",
    },

    {
      to: "/settings",
      icon: <FaCog />,
      label: "Settings",
    },
  ],
};

function Home() {

  const { pathname } =
    useLocation();

  // GET ROLE FROM LOCAL STORAGE
  const [role] = useState(
    localStorage.getItem("role") ||
      "student"
  );

  // MOBILE SIDEBAR
  const [mobileOpen, setMobileOpen] =
    useState(false);

  // MOCK USER
  const [user] = useState({
    email:
      localStorage.getItem(
        "userEmail"
      ) || "demo@student.com",
  });

  // NAV ITEMS
  const navItems =
    navItemsByRole[role] || [];

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "isAuth"
    );

    localStorage.removeItem(
      "role"
    );

    localStorage.removeItem(
      "userEmail"
    );

    window.location.href =
      "/login";
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          onClick={() =>
            setMobileOpen(false)
          }
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:static z-40 top-0 left-0 h-full w-64 bg-white border-r transform transition-transform duration-300 ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >

        {/* LOGO */}
        <div className="p-6 flex items-center gap-3">

          <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-lg font-bold">
            A
          </div>

          <h1 className="font-black text-xl text-indigo-900">
            ACADEXA
          </h1>

        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 px-4 space-y-2">

          {navItems.map((item) => (

            <Link
              key={item.label}
              to={item.to}
              onClick={() =>
                setMobileOpen(false)
              }
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                pathname === item.to
                  ? "bg-indigo-600 text-white"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >

              {item.icon}

              <span>
                {item.label}
              </span>

            </Link>

          ))}

        </nav>

        {/* LOGOUT */}
        <div className="p-4 border-t">

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-red-500 font-bold"
          >

            <FaSignOutAlt />

            Logout

          </button>

        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1 p-4 md:p-8">

        {/* TOPBAR */}
        <div className="flex justify-between items-center mb-8">

          <div className="flex items-center gap-4 w-full max-w-md">

            {/* MOBILE MENU */}
            <button
              className="md:hidden"
              onClick={() =>
                setMobileOpen(true)
              }
            >

              <FaBars />

            </button>

            {/* SEARCH */}
            <div className="relative w-full">

              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                placeholder="Search..."
                className="w-full bg-white border px-12 py-3 rounded-xl shadow-sm"
              />

            </div>

          </div>

          {/* USER */}
          <div className="flex items-center gap-6">

            <FaBell />

            <div className="hidden sm:flex items-center gap-3">

              <div className="text-right">

                <p className="text-sm font-bold">
                  {user?.email}
                </p>

                <p className="text-xs text-indigo-500 uppercase">
                  {role}
                </p>

              </div>

              <img
                src={`https://ui-avatars.com/api/?name=${user?.email}`}
                alt="avatar"
                className="w-10 h-10 rounded-full"
              />

            </div>

          </div>

        </div>

        {/* HEADER */}
        <div className="mb-8">

          <span className="px-3 py-1 text-xs font-bold bg-purple-100 text-purple-600 rounded-full">

            {dashboardTitle[
              role
            ]?.toUpperCase()}

          </span>

          <h1 className="text-3xl font-black mt-3">

            {
              dashboardTitle[role]
            }

          </h1>

        </div>

        {/* CONTENT */}
        <div className="max-w-[1400px] mx-auto">

          <Outlet />

        </div>

      </main>

    </div>
  );
}

export default Home;