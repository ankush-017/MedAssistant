import { motion } from "framer-motion";
import {
  HeartPulse,
  Pill,
  Brain,
  Apple,
  ShieldPlus,
  Syringe,
} from "lucide-react";

import SuggestionCard from "./SuggestionCard";

const suggestions = [
  {
    icon: Pill,
    title: "Symptom Checker",
    description: "Understand possible causes of your symptoms.",
    prompt: "I have a headache and fever. What could be the possible causes?",
  },
  {
    icon: HeartPulse,
    title: "Heart Health",
    description: "Learn about heart conditions and healthy habits.",
    prompt: "How can I keep my heart healthy?",
  },
  {
    icon: Apple,
    title: "Nutrition",
    description: "Healthy food and diet recommendations.",
    prompt: "Suggest a healthy diet for weight loss.",
  },
  {
    icon: ShieldPlus,
    title: "First Aid",
    description: "Quick help for common medical emergencies.",
    prompt: "What should I do if someone gets a burn?",
  },
  {
    icon: Brain,
    title: "Mental Health",
    description: "Stress, anxiety and wellbeing guidance.",
    prompt: "How can I manage stress naturally?",
  },
  {
    icon: Syringe,
    title: "Vaccinations",
    description: "General vaccine information and schedules.",
    prompt: "Tell me about recommended vaccines for adults.",
  },
];

export default function Welcome({ onSuggestionClick }) {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -25 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col justify-center min-h-[75vh] max-w-5xl mx-auto px-6"
    >
      {/* Hero */}

      <div className="text-center">

        <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-sm">

          <HeartPulse
            size={30}
            className="text-emerald-700"
          />
        </div>

        <h1 className="mt-5 text-4xl font-bold text-slate-800 tracking-tight">
          MedAssist AI
        </h1>

        <p className="mt-3 text-slate-500 max-w-2xl mx-auto leading-7">
          Your intelligent healthcare companion.
          Ask medical questions, understand symptoms,
          and receive reliable evidence-based health information.
        </p>

      </div>

      {/* Suggestions */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">

        {suggestions.map((item) => (
          <SuggestionCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            description={item.description}
            onClick={() =>
              onSuggestionClick?.(item.prompt)
            }
          />
        ))}

      </div>
    </motion.div>
  );
}