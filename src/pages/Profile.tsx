import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { LogOut, Shield, Heart } from "lucide-react";
import { toast } from "sonner";
import BottomNav from "@/components/BottomNav";

const Profile = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out safely 💜");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        <h1 className="text-lg font-bold font-display text-foreground">Profile</h1>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-lavender-light flex items-center justify-center text-3xl mx-auto mb-3">
            💜
          </div>
          <p className="font-semibold text-foreground">{user?.user_metadata?.display_name || "User"}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{user?.email}</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-strong rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-teal-light/50">
            <Shield className="w-5 h-5 text-teal" />
            <div>
              <p className="text-sm font-medium text-foreground">Privacy Protected</p>
              <p className="text-xs text-muted-foreground">Your data is encrypted and private</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-lavender-light/50">
            <Heart className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">Health First</p>
              <p className="text-xs text-muted-foreground">Always consult a doctor for medical concerns</p>
            </div>
          </div>
        </motion.div>

        <motion.button
          onClick={handleSignOut}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/5 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </motion.button>
      </div>
      <BottomNav />
    </div>
  );
};

export default Profile;
