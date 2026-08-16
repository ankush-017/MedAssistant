import { motion } from "framer-motion";
import { Stethoscope } from "lucide-react";
import { useSelector } from "react-redux";

export default function TypingLoader() {

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  return (
    <div className="flex items-start gap-4 py-6">

      {/* AI Avatar */}

      <div
        className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0
        ${
          darkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-emerald-50 border-emerald-200"
        }`}
      >
        <Stethoscope
          size={20}
          className={
            darkMode
              ? "text-emerald-400"
              : "text-emerald-700"
          }
        />
      </div>

      {/* Bubble */}

      <div
        className={`rounded-3xl px-6 py-5 shadow-sm border transition-all duration-300
        ${
          darkMode
            ? "bg-slate-900 border-slate-700"
            : "bg-white border-slate-200"
        }`}
      >
        <p
          className={`text-sm mb-4
          ${
            darkMode
              ? "text-slate-400"
              : "text-slate-500"
          }`}
        >
          MedAssist AI is thinking...
        </p>

        <div className="flex gap-2">

          {[0, 1, 2].map((dot) => (
            <motion.div
              key={dot}
              animate={{
                y: [0, -6, 0],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: dot * 0.15,
              }}
              className="w-3 h-3 rounded-full bg-emerald-500"
            />
          ))}

        </div>

      </div>
    </div>
  );
}