import { useState } from "react";
import { useSelector } from "react-redux";
import {
  SendHorizontal,
  Mic,
  Paperclip,
} from "lucide-react";
import { motion } from "framer-motion";

export default function InputBox({
  onSend,
  loading,
}) {
  const [message, setMessage] = useState("");

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  function handleSend() {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div
      className={`sticky bottom-0 border-t px-5 py-4 transition-all duration-300
      ${
        darkMode
          ? "bg-slate-950 border-slate-800"
          : "bg-white border-slate-200"
      }`}
    >
      <div className="max-w-5xl mx-auto">

        {/* Input Container */}

        <div
          className={`flex items-end gap-3 rounded-3xl border shadow-lg px-4 py-3 transition-all duration-300
          ${
            darkMode
              ? "bg-slate-900 border-slate-700"
              : "bg-white border-slate-300"
          }`}
        >

          {/* Attachment */}

          <button
            className={`transition ${
              darkMode
                ? "text-slate-400 hover:text-white"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Paperclip size={20} />
          </button>

          {/* Input */}

          <textarea
            rows={1}
            placeholder="Ask a medical question..."
            value={message}
            disabled={loading}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            onKeyDown={handleKeyDown}
            className={`flex-1 resize-none bg-transparent outline-none max-h-40 overflow-y-auto transition-all
            ${
              darkMode
                ? "text-white placeholder:text-slate-500"
                : "text-slate-700 placeholder:text-slate-400"
            }`}
          />

          {/* Voice */}

          <button
            className={`transition ${
              darkMode
                ? "text-slate-400 hover:text-white"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Mic size={20} />
          </button>

          {/* Send */}

          <motion.button
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.05 }}
            disabled={!message.trim() || loading}
            onClick={handleSend}
            className={`w-11 h-11 rounded-full flex items-center justify-center transition
            ${
              message.trim()
                ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                : darkMode
                ? "bg-slate-700 text-slate-500"
                : "bg-slate-200 text-slate-400"
            }`}
          >
            <SendHorizontal size={18} />
          </motion.button>

        </div>

        {/* Footer */}
        <p
          className={`text-center text-xs mt-3 ${
            darkMode
              ? "text-slate-500"
              : "text-slate-400"
          }`}
        >
          MedAssist AI provides general medical information and is not a substitute
          for professional medical advice.
        </p>

      </div>
    </div>
  );
}