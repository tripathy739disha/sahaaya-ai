import { motion } from "framer-motion";

const MedicalDisclaimer = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8 }}
    className="text-center py-6 px-4"
  >
    <p className="text-[11px] text-muted-foreground leading-relaxed max-w-md mx-auto">
      ⚕️ Sahaaya AI is not a diagnostic tool. Always consult a healthcare professional 
      for medical concerns. In an emergency, call your local emergency number immediately.
    </p>
    <div className="flex items-center justify-center gap-2 mt-3">
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-light/50 text-[10px] text-teal font-medium">
        🔒 We do NOT sell your data
      </div>
    </div>
  </motion.div>
);

export default MedicalDisclaimer;
