import { useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";

import Welcome from "../Welcome/Welcome";
import MessageBubble from "./MessageBubble";
import TypingLoader from "./TypingLoader";

export default function ChatWindow({
  messages,
  loading,
}) {
  const bottomRef = useRef(null);

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );
  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  return (
    <div
      className={`flex-1 overflow-y-auto transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950"
          : "bg-slate-50"
      }`}
    >
      <div className="max-w-4xl mx-auto px-6 py-8 min-h-full">

        <AnimatePresence mode="wait">
          {messages.length === 0 && (
            <Welcome />
          )}
        </AnimatePresence>

        {messages.map((message, index) => (
          <MessageBubble
            key={index}
            role={message.role}
            content={message.content}
          />
        ))}

        {loading && <TypingLoader />}

        <div ref={bottomRef} />

      </div>
    </div>
  );
}