import {
  Stethoscope,
  Moon,
  Sun,
  Settings,
  UserCircle2,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../store/ThemeSlice.js";

export default function Navbar() {
  const dispatch = useDispatch();

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  return (
    <header
      className={`relative top-0 z-[9999] w-full border-b transition-all duration-300
      ${
        darkMode
          ? "bg-slate-900 border-slate-700"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-4 cursor-pointer">

          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm
            ${
              darkMode
                ? "bg-slate-800 border border-slate-700"
                : "bg-emerald-50 border border-emerald-200"
            }`}
          >
            <Stethoscope
              size={22}
              className={
                darkMode
                  ? "text-emerald-400"
                  : "text-emerald-700"
              }
            />
          </div>

          <div>
            <h1
              className={`text-xl font-bold tracking-tight
              ${
                darkMode
                  ? "text-white"
                  : "text-slate-800"
              }`}
            >
              MedAssist AI
            </h1>

            <p
              className={
                darkMode
                  ? "text-xs text-slate-400"
                  : "text-xs text-slate-500"
              }
            >
              Your Intelligent Healthcare Companion
            </p>
          </div>
        </div>

        {/* Right Side */}

        <div className="flex items-center gap-2">

          {/* Theme Button */}

          <button
            onClick={() => {
              console.log("Clicked")
              dispatch(toggleTheme())
            }}
            className={`w-10 h-10 rounded-xl transition flex items-center justify-center
            ${
              darkMode
                ? "hover:bg-slate-800"
                : "hover:bg-slate-100"
            }`}
          >
            {darkMode ? (
              <Sun
                size={20}
                className="text-yellow-400"
              />
            ) : (
              <Moon
                size={20}
                className="text-slate-600"
              />
            )}
          </button>

          {/* Settings */}

          {/* <button
            className={`w-10 h-10 rounded-xl transition flex items-center justify-center
            ${
              darkMode
                ? "hover:bg-slate-800"
                : "hover:bg-slate-100"
            }`}
          >
            <Settings
              size={20}
              className={
                darkMode
                  ? "text-slate-300"
                  : "text-slate-600"
              }
            />
          </button> */}

          {/* Profile */}

          <button className="ml-2">
            <UserCircle2
              size={38}
              className={
                darkMode
                  ? "text-slate-300 hover:text-white transition"
                  : "text-slate-600 hover:text-slate-800 transition"
              }
            />
          </button>

        </div>

      </div>
    </header>
  );
}