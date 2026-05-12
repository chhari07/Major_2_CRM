import { useEffect, useState } from "react";
import PropTypes from "prop-types";

const SplashScreen = ({ onFinish }) => {
  const [fade, setFade] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 100 : prev + 2));
    }, 40);

    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(() => onFinish(), 800);
    }, 3200);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-all duration-1000 ${
        fade ? "opacity-0 scale-110" : "opacity-100 scale-100"
      }`}
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-100 rounded-full blur-[120px] animate-pulse"></div>

      {/* LOGO */}
      <div className="relative flex flex-col items-center">

        <div className="text-5xl md:text-7xl font-black tracking-tight flex items-center animate-logoEntrance">

          {/* ACA (gradient) */}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ACA
          </span>

          {/* DEX (black) */}
          <span className="text-black">
            DEX
          </span>

          {/* A (gradient) */}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            A
          </span>

          {/* STAR */}
          <span className="ml-2 text-black animate-starSparkle">
            ✦
          </span>
        </div>

        {/* TAGLINE */}
        <p className="mt-4 text-gray-400 text-sm font-bold tracking-widest uppercase animate-revealUp">
          Academic Management System
        </p>

        {/* PROGRESS BAR */}
        <div className="mt-10 w-52">
          <div className="h-[4px] bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>{progress < 100 ? "Loading..." : "Ready"}</span>
            <span>{progress}%</span>
          </div>
        </div>

      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes logoEntrance {
          0% {
            transform: scale(0.6);
            opacity: 0;
            filter: blur(20px);
          }
          100% {
            transform: scale(1);
            opacity: 1;
            filter: blur(0);
          }
        }

        @keyframes revealUp {
          from {
            transform: translateY(40px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes starSparkle {
          0%, 100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: scale(1.4) rotate(20deg);
            opacity: 0.6;
          }
        }

        .animate-logoEntrance {
          animation: logoEntrance 1.4s ease forwards;
        }

        .animate-revealUp {
          animation: revealUp 1.2s ease forwards;
        }

        .animate-starSparkle {
          animation: starSparkle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

SplashScreen.propTypes = {
  onFinish: PropTypes.func.isRequired,
};

export default SplashScreen;