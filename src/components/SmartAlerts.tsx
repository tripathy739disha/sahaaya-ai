import { motion } from "framer-motion";
import { AlertTriangle, Stethoscope, Heart } from "lucide-react";

const alerts = [
  {
    icon: AlertTriangle,
    title: "Cycle Irregularity Detected",
    description: "Your last 3 cycles varied by 8+ days. Consider tracking more closely.",
    type: "warning" as const,
  },
  {
    icon: Stethoscope,
    title: "Doctor Check-in Suggested",
    description: "It's been 6 months since your last gynecologist visit.",
    type: "info" as const,
  },
  {
    icon: Heart,
    title: "Mental Health Reminder",
    description: "PMS window approaching. Your breathing exercises are ready.",
    type: "care" as const,
  },
];

const typeStyles = {
  warning: "border-l-peach-deep bg-peach/20",
  info: "border-l-primary bg-lavender-light/50",
  care: "border-l-teal bg-teal-light/50",
};

const SmartAlerts = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-strong rounded-2xl p-6"
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">Smart Alerts</h3>
      <div className="space-y-3">
        {alerts.map((alert, i) => {
          const Icon = alert.icon;
          return (
            <motion.div
              key={alert.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`flex items-start gap-3 p-3.5 rounded-xl border-l-4 ${typeStyles[alert.type]} cursor-pointer transition-all hover:shadow-soft`}
            >
              <Icon className="w-4 h-4 mt-0.5 shrink-0 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">{alert.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{alert.description}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SmartAlerts;
