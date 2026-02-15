import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const hormoneData = [
  { day: "1", estrogen: 20, progesterone: 5 },
  { day: "4", estrogen: 30, progesterone: 4 },
  { day: "7", estrogen: 55, progesterone: 5 },
  { day: "10", estrogen: 75, progesterone: 6 },
  { day: "13", estrogen: 95, progesterone: 8 },
  { day: "14", estrogen: 85, progesterone: 15 },
  { day: "17", estrogen: 60, progesterone: 45 },
  { day: "20", estrogen: 55, progesterone: 70 },
  { day: "23", estrogen: 50, progesterone: 80 },
  { day: "26", estrogen: 35, progesterone: 55 },
  { day: "28", estrogen: 25, progesterone: 20 },
];

const PhaseCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass-strong rounded-2xl p-6 overflow-hidden relative"
    >
      {/* Gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-primary" />

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left: Phase info */}
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse-soft" />
            <span className="text-sm font-medium text-muted-foreground">
              Day 18 of 28
            </span>
          </div>

          <div>
            <h2 className="text-2xl font-bold font-display text-foreground">
              Luteal Phase
            </h2>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Progesterone is rising. You may feel more reflective and crave comfort foods. Take it easy today. 💛
            </p>
          </div>

          {/* Forecasts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {[
              { label: "Energy", value: "Moderate", emoji: "⚡", color: "bg-secondary" },
              { label: "Mood", value: "Reflective", emoji: "🌙", color: "bg-lavender-light" },
              { label: "Pain Risk", value: "Low", emoji: "💚", color: "bg-teal-light" },
              { label: "Focus", value: "Steady", emoji: "🎯", color: "bg-blush" },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.03 }}
                className={`${item.color} rounded-xl p-3 text-center`}
              >
                <span className="text-lg">{item.emoji}</span>
                <p className="text-xs font-semibold text-foreground mt-1">{item.value}</p>
                <p className="text-[10px] text-muted-foreground">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Hormone curve */}
        <div className="flex-1 min-h-[180px]">
          <p className="text-xs font-medium text-muted-foreground mb-2">Hormone Trends</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={hormoneData}>
              <defs>
                <linearGradient id="estrogenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(270 50% 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(270 50% 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="progGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(20 90% 70%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(20 90% 70%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(260 10% 45%)" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                contentStyle={{
                  background: "rgba(255,255,255,0.9)",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="estrogen"
                stroke="hsl(270 50% 60%)"
                fill="url(#estrogenGrad)"
                strokeWidth={2}
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="progesterone"
                stroke="hsl(20 80% 65%)"
                fill="url(#progGrad)"
                strokeWidth={2}
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-1">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="text-[10px] text-muted-foreground">Estrogen</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-peach-deep" />
              <span className="text-[10px] text-muted-foreground">Progesterone</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily insight */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-5 p-4 rounded-xl bg-lavender-light/50 border border-primary/10"
      >
        <p className="text-xs font-semibold text-primary mb-1">✨ Insight of the Day</p>
        <p className="text-sm text-foreground leading-relaxed">
          Your progesterone peaks today — great for deep work and introspection. 
          Avoid high-intensity workouts; opt for yoga or walking instead.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PhaseCard;
