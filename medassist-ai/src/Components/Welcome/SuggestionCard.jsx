import { motion } from "framer-motion";

export default function SuggestionCard({
  icon: Icon,
  title,
  description,
  onClick,
}) {
  return (
    <motion.button
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="
        w-full
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-4
        text-left
        shadow-sm
        transition-all
        duration-300
        hover:border-emerald-300
        hover:shadow-lg
      "
    >
      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-3">
        <Icon className="text-emerald-600" size={20} />
      </div>

      <h3 className="text-base font-semibold text-slate-800">
        {title}
      </h3>
      <p className="text-sm text-slate-500 mt-1 leading-6">
        {description}
      </p>
    </motion.button>
  );
}