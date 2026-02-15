import { motion } from "framer-motion";
import { Droplets, Flame, Brain, Eye, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const logItems = [
  { icon: Droplets, label: "Flow", color: "bg-rose/10 text-rose", hoverBg: "hover:bg-rose/20", path: "/tracker" },
  { icon: Flame, label: "Pain", color: "bg-peach/30 text-peach-deep", hoverBg: "hover:bg-peach/40", path: "/tracker" },
  { icon: Brain, label: "Mood", color: "bg-lavender-light text-primary", hoverBg: "hover:bg-lavender-light/80", path: "/tracker" },
  { icon: Eye, label: "Discharge", color: "bg-teal-light text-teal", hoverBg: "hover:bg-teal-light/80", path: "/tracker" },
  { icon: MessageCircle, label: "Ask AI", color: "gradient-primary text-primary-foreground", hoverBg: "", path: "" },
];

const QuickLog = () => {
  const navigate = useNavigate();

  const handleClick = (item: typeof logItems[0]) => {
    if (item.path) {
      navigate(item.path);
    }
    // Ask AI handled by AICompanion FAB
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="glass-strong rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">Quick Log</h3>
      <div className="grid grid-cols-5 gap-3">
        {logItems.map((item, i) => {
          const Icon = item.icon;
          const isAI = item.label === "Ask AI";
          return (
            <motion.button
              key={item.label}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              onClick={() => handleClick(item)}
              className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all cursor-pointer ${
                isAI ? "gradient-primary shadow-glow" : `${item.color} ${item.hoverBg}`
              }`}
            >
              <Icon className={`w-5 h-5 ${isAI ? "text-primary-foreground" : ""}`} />
              <span className={`text-[11px] font-medium ${isAI ? "text-primary-foreground" : ""}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default QuickLog;
