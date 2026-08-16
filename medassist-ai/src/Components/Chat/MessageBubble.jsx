import { useState } from "react";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import {
  User,
  Stethoscope,
  Copy,
  Check,
} from "lucide-react";

import MarkdownRenderer from "./MarkdownRenderer";

export default function MessageBubble({
  role,
  content,
}) {
  const [copied, setCopied] = useState(false);

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  const isUser = role === "user";

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(
        String(content)
      );

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`flex mb-8 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {/* ================= USER ================= */}

      {isUser ? (
        <div className="flex items-end gap-3 max-w-[75%]">

          <div
            className="
              bg-emerald-600
              text-white
              px-6
              py-3
              rounded-full
              shadow-sm
              break-words
              max-w-full
            "
          >
            <span className="whitespace-pre-wrap">
              {content}
            </span>
          </div>

          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              darkMode
                ? "bg-slate-700"
                : "bg-slate-900"
            }`}
          >
            <User
              size={18}
              className="text-white"
            />
          </div>

        </div>
      ) : (
        <div className="flex gap-4 w-full">

          {/* Avatar */}

          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border ${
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

          <div className="flex-1">

            <div className="flex justify-between items-center mb-2">

              <span
                className={`font-semibold text-sm ${
                  darkMode
                    ? "text-slate-300"
                    : "text-slate-700"
                }`}
              >
                MedAssist AI
              </span>

              <button
                onClick={handleCopy}
                className={`p-2 rounded-lg transition ${
                  darkMode
                    ? "hover:bg-slate-800"
                    : "hover:bg-slate-100"
                }`}
              >
                {copied ? (
                  <Check
                    size={17}
                    className="text-green-500"
                  />
                ) : (
                  <Copy
                    size={17}
                    className={
                      darkMode
                        ? "text-slate-400"
                        : "text-slate-500"
                    }
                  />
                )}
              </button>
            </div>

            <div
              className={`rounded-3xl border px-6 py-5 shadow-sm ${
                darkMode
                  ? "bg-slate-900 border-slate-700 text-slate-100"
                  : "bg-white border-slate-200 text-slate-700"
              }`}
            >
              <MarkdownRenderer
                content={String(content)}
              />
            </div>

          </div>

        </div>
      )}
    </motion.div>
  );
}