import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import BottomNav from "@/components/BottomNav";
import { ArrowLeft, AlertTriangle, TrendingUp, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  RadialBarChart, RadialBar, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar,
} from "recharts";

const riskFactors = [
  { id: "irregular", label: "Irregular cycles (>35 or <21 days)", weight: 25 },
  { id: "heavy", label: "Unusually heavy bleeding", weight: 15 },
  { id: "acne", label: "Persistent acne", weight: 10 },
  { id: "weight", label: "Unexplained weight gain", weight: 15 },
  { id: "hair", label: "Excess hair growth", weight: 10 },
  { id: "fatigue", label: "Chronic fatigue", weight: 10 },
  { id: "mood", label: "Severe mood swings", weight: 8 },
  { id: "cramps", label: "Severe cramping", weight: 7 },
];

const PCOSEngine = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState<string[]>([]);
  const [logs, setLogs] = useState<any[]>([]);

  const riskScore = selected.reduce((acc, id) => acc + (riskFactors.find((r) => r.id === id)?.weight || 0), 0);
  const riskLevel = riskScore < 20 ? "Low" : riskScore < 50 ? "Moderate" : "High";
  const riskColor = riskScore < 20 ? "hsl(150,60%,45%)" : riskScore < 50 ? "hsl(40,90%,50%)" : "hsl(0,70%,55%)";

  const gaugeData = [{ name: "Risk", value: riskScore, fill: riskColor }];

  useEffect(() => {
    if (user) {
      supabase
        .from("cycle_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("log_date", { ascending: true })
        .limit(30)
        .then(({ data }) => {
          if (data) setLogs(data);
        });
    }
  }, [user]);

  const painTrend = logs.map((l, i) => ({
    day: `Day ${i + 1}`,
    pain: l.pain_level || 0,
    flow: l.flow_intensity || 0,
  }));

  const moodDist = logs.reduce((acc: Record<string, number>, l) => {
    if (l.mood) acc[l.mood] = (acc[l.mood] || 0) + 1;
    return acc;
  }, {});
  const moodData = Object.entries(moodDist).map(([mood, count]) => ({ mood: mood.slice(0, 6), count }));

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => navigate("/")} className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="text-lg font-bold font-display text-foreground">PCOS & Risk Engine</h1>
        </div>

        <div className="px-4 space-y-5">
          {/* Risk Score Gauge */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-strong rounded-2xl p-5 text-center">
            <h3 className="text-sm font-semibold text-foreground mb-2">Risk Assessment Score</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={gaugeData} startAngle={180} endAngle={0}>
                  <RadialBar dataKey="value" cornerRadius={12} background={{ fill: "hsl(var(--muted))" }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="-mt-16">
              <p className="text-3xl font-bold" style={{ color: riskColor }}>{riskScore}%</p>
              <p className="text-sm font-medium text-muted-foreground">{riskLevel} Risk</p>
            </div>
          </motion.div>

          {/* Risk Factors Checklist */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-strong rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-foreground mb-1 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-peach-deep" /> Risk Factors
            </h3>
            <p className="text-xs text-muted-foreground mb-4">Select symptoms you've experienced</p>
            <div className="space-y-2">
              {riskFactors.map((factor) => (
                <button
                  key={factor.id}
                  onClick={() =>
                    setSelected((prev) =>
                      prev.includes(factor.id) ? prev.filter((s) => s !== factor.id) : [...prev, factor.id]
                    )
                  }
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                    selected.includes(factor.id)
                      ? "bg-destructive/10 border border-destructive/30"
                      : "bg-muted/50 border border-transparent hover:bg-muted"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                      selected.includes(factor.id) ? "bg-destructive border-destructive" : "border-border"
                    }`}
                  >
                    {selected.includes(factor.id) && <span className="text-primary-foreground text-xs">✓</span>}
                  </div>
                  <span className="text-sm text-foreground">{factor.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Analytics Dashboard */}
          {logs.length > 0 && (
            <>
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-strong rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" /> Pain & Flow Trends
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={painTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="pain" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="flow" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {moodData.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-strong rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-teal" /> Mood Distribution
                  </h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={moodData}>
                      <XAxis dataKey="mood" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip />
                      <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </motion.div>
              )}
            </>
          )}

          {/* Medical Disclaimer */}
          <div className="p-4 rounded-xl bg-peach/20 border border-peach-deep/20">
            <p className="text-xs text-foreground font-medium">⚕️ Medical Disclaimer</p>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
              This risk assessment is for informational purposes only. It is NOT a diagnostic tool.
              Always consult a qualified healthcare provider for medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default PCOSEngine;
