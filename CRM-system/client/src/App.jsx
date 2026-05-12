import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import { useState } from "react";

// PAGES
import Home from "./page/Home/Home";

// AUTH
import AuthPage from "./AuthPage";
import SplashScreen from "./Splashscreen";

// ADMIN COMPONENTS
import Appeals from "./components/Appeals/Appeals";
import Payment from "./components/Payment/Payment";
import Attendance from "./components/Attendance/Attendance";
import Students from "./components/Students/Students";
import Groups from "./components/Groups/Groups";
import Account from "./components/Account/Account";
import AttendanceGroup from "./components/Attendance/AttendenceGroup";

import Faculty from "./components/Faculty/Faculty";
import Parents from "./components/Parents/Parents";
import Courses from "./components/Courses/Courses";

import Profile from "./components/Profile/Profile";
import Settings from "./components/Settings/Settings";

// REPORT PAGE
import Report from "./page/Report/Report";

// ROLE DASHBOARDS
import AdminDashboard from "./components/role/AdminDashboard";
import StudentDashboard from "./components/role/StudentDashboard";
import FacultyDashboard from "./components/role/FacultyDashboard";

function App() {

  const [loading, setLoading] =
    useState(true);

  // AUTH STATE
  const [isAuth, setIsAuth] =
    useState(
      localStorage.getItem(
        "isAuth"
      ) === "true"
    );

  // ROLE
  const [role, setRole] =
    useState(
      localStorage.getItem(
        "role"
      ) || null
    );

  // SPLASH SCREEN
  if (loading) {

    return (
      <SplashScreen
        onFinish={() =>
          setLoading(false)
        }
      />
    );
  }

  // LOGIN HANDLER
  const handleLogin = (
    userRole
  ) => {

    localStorage.setItem(
      "isAuth",
      "true"
    );

    localStorage.setItem(
      "role",
      userRole
    );

    setIsAuth(true);

    setRole(userRole);
  };

  // LOGOUT HANDLER
  const handleLogout = () => {

    localStorage.removeItem(
      "isAuth"
    );

    localStorage.removeItem(
      "role"
    );

    setIsAuth(false);

    setRole(null);
  };

  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            !isAuth ? (
              <AuthPage
                onLogin={
                  handleLogin
                }
              />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* PROTECTED ROUTES */}
        <Route
          path="/"
          element={
            isAuth ? (
              <Home
                role={role}
                onLogout={
                  handleLogout
                }
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        >

          {/* DEFAULT DASHBOARD */}
          <Route
            index
            element={
              role === "admin" ? (
                <AdminDashboard />
              ) : role ===
                "faculty" ? (
                <FacultyDashboard />
              ) : role ===
                "student" ? (
                <StudentDashboard />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          {/* ================= ADMIN ROUTES ================= */}
          {role === "admin" && (
            <>

              {/* APPEALS */}
              <Route
                path="appeals"
                element={<Appeals />}
              />

              {/* PAYMENTS */}
              <Route
                path="payment"
                element={<Payment />}
              />

              {/* ATTENDANCE */}
              <Route
                path="attendance"
                element={
                  <Attendance />
                }
              />

              {/* ATTENDANCE GROUP */}
              <Route
                path="attendance-group"
                element={
                  <AttendanceGroup />
                }
              />

              {/* STUDENTS */}
              <Route
                path="students"
                element={<Students />}
              />

              {/* GROUPS */}
              <Route
                path="groups"
                element={<Groups />}
              />

              {/* FACULTY */}
              <Route
                path="faculty"
                element={<Faculty />}
              />

              {/* PARENTS */}
              <Route
                path="parents"
                element={<Parents />}
              />

              {/* COURSES */}
              <Route
                path="courses"
                element={<Courses />}
              />

              {/* REPORTS */}
              <Route
                path="reports"
                element={<Report />}
              />

            </>
          )}

          {/* ================= FACULTY ROUTES ================= */}
          {role === "faculty" && (
            <>

              <Route
                path="faculty-dashboard"
                element={
                  <FacultyDashboard />
                }
              />

              <Route
                path="students"
                element={<Students />}
              />

              <Route
                path="attendance"
                element={
                  <Attendance />
                }
              />

              <Route
                path="courses"
                element={<Courses />}
              />

              <Route
                path="appeals"
                element={<Appeals />}
              />

            </>
          )}

          {/* ================= STUDENT ROUTES ================= */}
          {role === "student" && (
            <>

              <Route
                path="student-dashboard"
                element={
                  <StudentDashboard />
                }
              />

              <Route
                path="courses"
                element={<Courses />}
              />

              <Route
                path="payment"
                element={<Payment />}
              />

              <Route
                path="attendance"
                element={
                  <Attendance />
                }
              />

            </>
          )}

          {/* ================= COMMON ROUTES ================= */}

          {/* SETTINGS */}
          <Route
            path="settings"
            element={<Settings />}
          />

          {/* ACCOUNT */}
          <Route
            path="account"
            element={<Account />}
          />

          {/* PROFILE */}
          <Route
            path="profile"
            element={<Profile />}
          />

          {/* FALLBACK */}
          <Route
            path="*"
            element={<Navigate to="/" />}
          />

        </Route>

        {/* GLOBAL FALLBACK */}
        <Route
          path="*"
          element={
            <Navigate to="/login" />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;