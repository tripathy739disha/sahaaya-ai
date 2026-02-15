import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import BottomNav from "@/components/BottomNav";
import { ArrowLeft, Droplets, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";

const bodyParts = [
  { id: "head", label: "Head", x: 50, y: 8 },
  { id: "chest", label: "Chest", x: 50, y: 25 },
  { id: "upper-abdomen", label: "Upper Abdomen", x: 50, y: 35 },
  { id: "lower-abdomen", label: "Lower Abdomen", x: 50, y: 45 },
  { id: "left-hip", label: "Left Hip", x: 35, y: 52 },
  { id: "right-hip", label: "Right Hip", x: 65, y: 52 },
  { id: "lower-back", label: "Lower Back", x: 50, y: 55 },
  { id: "left-thigh", label: "Left Thigh", x: 38, y: 65 },
  { id: "right-thigh", label: "Right Thigh", x: 62, y: 65 },
];

const dischargeTypes = ["Watery", "Creamy", "Sticky", "Egg-white", "Dry", "Spotting"];
const dischargeColors = ["Clear", "White", "Yellow", "Green", "Brown", "Pink"];
const moods = ["😊 Happy", "😌 Calm", "😢 Sad", "😤 Irritable", "😰 Anxious", "😴 Tired", "🥰 Loving", "😶 Numb"];

const CycleTracker = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [flowIntensity, setFlowIntensity] = useState(0);
  const [painLevel, setPainLevel] = useState(0);
  const [painLocations, setPainLocations] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState("");
  const [dischargeType, setDischargeType] = useState("");
  const [dischargeColor, setDischargeColor] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const togglePainLocation = (id: string) => {
    setPainLocations((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleSave = async () => {
    if (!user) {
      toast.error("Please sign in to save logs");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.from("cycle_logs").insert({
        user_id: user.id,
        flow_intensity: flowIntensity,
        pain_level: painLevel,
        pain_locations: painLocations,
        mood: selectedMood,
        discharge_type: dischargeType,
        discharge_color: dischargeColor,
        notes,
      });
      if (error) throw error;
      toast.success("Log saved successfully! 💜");
      // Reset
      setFlowIntensity(0);
      setPainLevel(0);
      setPainLocations([]);
      setSelectedMood("");
      setDischargeType("");
      setDischargeColor("");
      setNotes("");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="text-lg font-bold font-display text-foreground">Cycle & Symptom Tracker</h1>
        </div>

        <div className="px-4 space-y-5">
          {/* Flow Intensity */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <Droplets className="w-4 h-4 text-rose" /> Flow Intensity
            </h3>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  onClick={() => setFlowIntensity(level)}
                  className={`flex-1 py-3 rounded-xl text-xs font-medium transition-all ${
                    flowIntensity === level
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {level === 0 ? "None" : level}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Pain Heatmap */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-2">Pain Body Map</h3>
            <p className="text-xs text-muted-foreground mb-4">Tap areas where you feel pain</p>
            
            <div className="relative w-48 h-72 mx-auto mb-4">
              {/* Body silhouette */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Head */}
                <circle cx="50" cy="10" r="7" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />
                {/* Body */}
                <ellipse cx="50" cy="32" rx="14" ry="18" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />
                {/* Hips */}
                <ellipse cx="50" cy="52" rx="16" ry="8" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />
                {/* Legs */}
                <rect x="36" y="56" width="10" height="30" rx="5" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />
                <rect x="54" y="56" width="10" height="30" rx="5" fill="hsl(var(--muted))" stroke="hsl(var(--border))" strokeWidth="0.5" />
              </svg>
              
              {/* Clickable pain points */}
              {bodyParts.map((part) => (
                <button
                  key={part.id}
                  onClick={() => togglePainLocation(part.id)}
                  className={`absolute w-7 h-7 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all border-2 ${
                    painLocations.includes(part.id)
                      ? "bg-destructive/60 border-destructive shadow-lg scale-110"
                      : "bg-transparent border-primary/30 hover:border-primary/60 hover:bg-primary/10"
                  }`}
                  style={{ left: `${part.x}%`, top: `${part.y}%` }}
                  title={part.label}
                />
              ))}
            </div>

            {painLocations.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {painLocations.map((loc) => (
                  <span key={loc} className="px-2.5 py-1 rounded-full bg-destructive/10 text-destructive text-[11px] font-medium">
                    {bodyParts.find((b) => b.id === loc)?.label}
                  </span>
                ))}
              </div>
            )}

            {/* Pain Level */}
            <h4 className="text-xs font-medium text-muted-foreground mb-2">Pain Level</h4>
            <input
              type="range"
              min={0}
              max={10}
              value={painLevel}
              onChange={(e) => setPainLevel(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>None</span>
              <span className="font-semibold text-foreground">{painLevel}/10</span>
              <span>Severe</span>
            </div>
          </motion.div>

          {/* Mood */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Mood</h3>
            <div className="grid grid-cols-4 gap-2">
              {moods.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`py-2.5 px-2 rounded-xl text-[11px] font-medium transition-all ${
                    selectedMood === mood
                      ? "gradient-primary text-primary-foreground shadow-glow"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Discharge */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Discharge Logging</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-2">Type</p>
                <div className="flex flex-wrap gap-2">
                  {dischargeTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setDischargeType(type)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                        dischargeType === type
                          ? "bg-teal text-accent-foreground"
                          : "bg-teal-light text-teal hover:bg-teal-light/80"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-2">Color</p>
                <div className="flex flex-wrap gap-2">
                  {dischargeColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setDischargeColor(color)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                        dischargeColor === color
                          ? "bg-primary text-primary-foreground"
                          : "bg-lavender-light text-primary hover:bg-lavender-light/80"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Notes */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Notes</h3>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anything else you want to note..."
              className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-primary/30 resize-none h-20"
            />
          </motion.div>

          {/* Save */}
          <motion.button
            onClick={handleSave}
            disabled={saving}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-2xl gradient-primary text-primary-foreground font-semibold text-sm shadow-glow flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : "Save Today's Log"}
          </motion.button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default CycleTracker;
