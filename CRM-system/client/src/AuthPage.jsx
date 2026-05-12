import React, { useState, useRef } from "react";
import { supabase } from "./supabaseClient";

import {
  FaEnvelope,
  FaArrowRight,
  FaShieldAlt,
  FaUserGraduate,
  FaCheckCircle,
} from "react-icons/fa";

const AuthPage = ({ onLogin }) => {
  // =========================
  // STATES
  // =========================

  const [isLogin, setIsLogin] =
    useState(true);

  const [showOtp, setShowOtp] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [cooldown, setCooldown] =
    useState(0);

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const otpRefs = useRef([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "student",
    accessCode: "",
  });

  // =========================
  // ACCESS CODES
  // =========================

  const ADMIN_CODE =
    import.meta.env.VITE_ADMIN_CODE;

  const FACULTY_CODE =
    import.meta.env.VITE_FACULTY_CODE;

  // =========================
  // GET ROLE
  // =========================

  const getRole = async (id) => {
    const { data } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", id)
      .maybeSingle();

    return data?.role;
  };

  // =========================
  // COOLDOWN
  // =========================

  const startCooldown = () => {
    setCooldown(30);

    const interval = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          return 0;
        }

        return prev - 1;
      });
    }, 1000);
  };

  // =========================
  // SEND OTP
  // =========================

  const sendOtp = async () => {
    try {
      setLoading(true);

      setMessage("");

      if (!form.email) {
        throw new Error(
          "Please enter email"
        );
      }

      // =========================
      // ROLE VALIDATION
      // =========================

      if (!isLogin) {
        if (
          form.role === "admin" &&
          form.accessCode !== ADMIN_CODE
        ) {
          throw new Error(
            "Invalid Admin Access Code"
          );
        }

        if (
          form.role === "faculty" &&
          form.accessCode !==
            FACULTY_CODE
        ) {
          throw new Error(
            "Invalid Faculty Access Code"
          );
        }
      }

      // MULTI USER SUPPORT
      localStorage.setItem(
        "activeUserEmail",
        form.email
      );

      const { error } =
        await supabase.auth.signInWithOtp({
          email: form.email,
          options: {
            shouldCreateUser:
              !isLogin,
          },
        });

      if (error) throw error;

      setShowOtp(true);

      setMessage(
        "OTP sent successfully ✅"
      );

      startCooldown();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // VERIFY OTP
  // =========================

  const verifyOtp = async () => {
    try {
      setLoading(true);

      setMessage("");

      const code = otp.join("");

      if (code.length !== 6) {
        throw new Error(
          "Enter complete OTP"
        );
      }

      const { data, error } =
        await supabase.auth.verifyOtp({
          email: form.email,
          token: code,
          type: "email",
        });

      if (error) throw error;

      // =========================
      // CREATE PROFILE
      // =========================

      if (!isLogin) {
        await supabase
          .from("profiles")
          .upsert({
            id: data.user.id,
            full_name: form.name,
            role: form.role,
          });
      }

      const role = await getRole(
        data.user.id
      );

      if (onLogin) {
        onLogin(role);
      }

      setMessage(
        "Authentication successful ✅"
      );
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // OTP INPUT
  // =========================

  const handleOtpChange = (
    value,
    index
  ) => {
    if (!/^[0-9]?$/.test(value))
      return;

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    if (value && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-[#030712] flex items-center justify-center overflow-hidden relative px-4">

      {/* BACKGROUND */}
      <div className="absolute top-[-250px] left-[-250px] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[180px]" />

      <div className="absolute bottom-[-250px] right-[-250px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[180px]" />

      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* CARD */}
      <div className="relative z-10 w-full max-w-6xl rounded-[40px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-3xl shadow-[0_20px_120px_rgba(0,0,0,0.6)] grid lg:grid-cols-2">

        {/* LEFT */}
        <div className="hidden lg:flex flex-col justify-between p-14 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-r border-white/10">

          <div>
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl">

              <FaShieldAlt className="text-white text-3xl" />

            </div>

            <h1 className="text-5xl font-black text-white mt-10 leading-tight">
              Secure CRM
              <br />
              Authentication
            </h1>

            <p className="text-gray-300 mt-6 text-lg leading-relaxed">
              Modern OTP-based authentication
              system for students, faculty,
              and admin management.
            </p>
          </div>

          {/* FEATURES */}
          <div className="space-y-5">

            <Feature text="OTP Passwordless Login" />

            <Feature text="Role Based Authentication" />

            <Feature text="Multi-user Support" />

          </div>
        </div>

        {/* RIGHT */}
        <div className="p-8 md:p-14 flex flex-col justify-center">

          {/* HEADER */}
          <div>

            <h2 className="text-4xl font-black text-white">
              {showOtp
                ? "Verify OTP"
                : isLogin
                ? "Welcome Back"
                : "Create Account"}
            </h2>

            <p className="text-gray-400 mt-3">
              {showOtp
                ? `OTP sent to ${form.email}`
                : "Secure authentication with email OTP"}
            </p>

          </div>

          {/* TOGGLE */}
          {!showOtp && (
            <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1 mt-8">

              <button
                onClick={() =>
                  setIsLogin(true)
                }
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  isLogin
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                    : "text-gray-400"
                }`}
              >
                Login
              </button>

              <button
                onClick={() =>
                  setIsLogin(false)
                }
                className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
                  !isLogin
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white"
                    : "text-gray-400"
                }`}
              >
                Register
              </button>

            </div>
          )}

          {/* MESSAGE */}
          {message && (
            <div className="mt-6 py-4 px-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium">
              {message}
            </div>
          )}

          {/* FORM */}
          <div className="space-y-5 mt-8">

            {/* REGISTER */}
            {!showOtp && !isLogin && (
              <>
                <InputField
                  icon={
                    <FaUserGraduate />
                  }
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name:
                        e.target.value,
                    })
                  }
                />

                {/* ROLE */}
                <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4">

                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        role:
                          e.target.value,
                      })
                    }
                    className="bg-transparent outline-none w-full text-white"
                  >
                    <option
                      value="student"
                      className="text-black"
                    >
                      Student
                    </option>

                    <option
                      value="faculty"
                      className="text-black"
                    >
                      Faculty
                    </option>

                    <option
                      value="admin"
                      className="text-black"
                    >
                      Admin
                    </option>

                  </select>

                </div>

                {/* ACCESS CODE */}
                {(form.role ===
                  "admin" ||
                  form.role ===
                    "faculty") && (
                  <InputField
                    icon={
                      <FaShieldAlt />
                    }
                    placeholder={`${form.role} access code`}
                    value={
                      form.accessCode
                    }
                    onChange={(e) =>
                      setForm({
                        ...form,
                        accessCode:
                          e.target
                            .value,
                      })
                    }
                  />
                )}
              </>
            )}

            {/* EMAIL */}
            {!showOtp && (
              <InputField
                icon={<FaEnvelope />}
                placeholder="Email Address"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email:
                      e.target.value,
                  })
                }
              />
            )}

            {/* OTP */}
            {showOtp && (
              <div className="flex justify-between gap-3">

                {otp.map(
                  (
                    digit,
                    index
                  ) => (
                    <input
                      key={index}
                      ref={(el) =>
                        (otpRefs.current[
                          index
                        ] = el)
                      }
                      type="text"
                      maxLength={1}
                      value={digit}
                      onChange={(e) =>
                        handleOtpChange(
                          e.target
                            .value,
                          index
                        )
                      }
                      className="w-14 h-16 rounded-2xl bg-white/5 border border-white/10 text-center text-white text-2xl font-black outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 transition-all"
                    />
                  )
                )}

              </div>
            )}

          </div>

          {/* BUTTON */}
          <button
            onClick={
              showOtp
                ? verifyOtp
                : sendOtp
            }
            disabled={
              loading || cooldown > 0
            }
            className="w-full mt-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-[0_10px_40px_rgba(79,70,229,0.4)] disabled:opacity-50"
          >

            {loading
              ? "Processing..."
              : cooldown > 0
              ? `Retry in ${cooldown}s`
              : showOtp
              ? "Verify OTP"
              : "Send OTP"}

            <FaArrowRight />

          </button>

          {/* SWITCH */}
          {!showOtp && (
            <div className="text-center mt-8 text-gray-400">

              {isLogin
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                onClick={() =>
                  setIsLogin(
                    !isLogin
                  )
                }
                className="ml-2 text-indigo-400 font-semibold hover:text-white transition-all"
              >
                {isLogin
                  ? "Register"
                  : "Login"}
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

/* =========================
FEATURE
========================= */

const Feature = ({ text }) => {
  return (
    <div className="flex items-center gap-4">

      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-green-400">
        <FaCheckCircle />
      </div>

      <p className="text-gray-300">
        {text}
      </p>

    </div>
  );
};

/* =========================
INPUT FIELD
========================= */

const InputField = ({
  icon,
  placeholder,
  type = "text",
  value,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">

      <div className="text-indigo-300 text-lg">
        {icon}
      </div>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="bg-transparent outline-none w-full text-white placeholder:text-gray-500"
      />

    </div>
  );
};

export default AuthPage;