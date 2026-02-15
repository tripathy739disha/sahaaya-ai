import { motion } from "framer-motion";
import { Shield, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between px-6 py-4"
    >
      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <span className="text-lg">🌸</span>
        </div>
        <div>
          <h1 className="text-lg font-bold font-display text-foreground tracking-tight">Sahaaya</h1>
          <p className="text-[10px] text-muted-foreground -mt-0.5">AI Health Companion</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-light text-teal text-[11px] font-medium"
        >
          <Shield className="w-3 h-3" />
          Private
        </motion.div>
        <button
          onClick={() => navigate("/profile")}
          className="w-8 h-8 rounded-full bg-lavender-light flex items-center justify-center text-sm cursor-pointer hover:shadow-soft transition-shadow"
        >
          👤
        </button>
      </div>
    </motion.header>
  );
};

export default Header;
