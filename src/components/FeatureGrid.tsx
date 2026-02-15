import { motion } from "framer-motion";
import { Shield, Lock, Globe, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data never leaves your device. We don't sell or share anything.",
    gradient: "from-primary/10 to-lavender-light",
  },
  {
    icon: Sparkles,
    title: "AI Intelligence",
    description: "Hormone-aware insights that learn your unique cycle patterns.",
    gradient: "from-peach/30 to-secondary",
  },
  {
    icon: Lock,
    title: "Secure & Safe",
    description: "PIN lock, incognito mode, and encrypted local storage.",
    gradient: "from-teal-light to-accent/10",
  },
  {
    icon: Globe,
    title: "Multilingual",
    description: "Speak in Hindi, Odia, Bengali, Tamil, Telugu, or English.",
    gradient: "from-blush to-muted",
  },
];

const FeatureGrid = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
    >
      <h3 className="text-sm font-semibold text-foreground mb-4">Why Sahaaya</h3>
      <div className="grid grid-cols-2 gap-3">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08 }}
              whileHover={{ y: -2 }}
              className={`rounded-2xl p-4 bg-gradient-to-br ${f.gradient} border border-border/50 cursor-pointer transition-shadow hover:shadow-soft`}
            >
              <Icon className="w-5 h-5 text-primary mb-2" />
              <p className="text-sm font-semibold text-foreground">{f.title}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{f.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FeatureGrid;
