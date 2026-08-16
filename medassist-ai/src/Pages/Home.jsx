import { useState } from "react";
import { useSelector } from "react-redux";

import api from "../services/api";

import Navbar from "../components/Navbar/Navbar";
import ChatWindow from "../components/Chat/ChatWindow";
import InputBox from "../components/Chat/InputBox";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const darkMode = useSelector(
    (state) => state.theme.darkMode
  );

  async function sendMessage(text) {
    if (!text.trim()) return;

    const userMessage = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await api.post("/chat", {
        message: text,
      });

      const botMessage = {
        role: "assistant",
        content: response.data.reply,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to the backend server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-slate-50 text-slate-900"
      }`}
    >
      <Navbar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <ChatWindow
          messages={messages}
          loading={loading}
        />
      </main>

      <InputBox
        onSend={sendMessage}
        loading={loading}
      />
    </div>
  );
}