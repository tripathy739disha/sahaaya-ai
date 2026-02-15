import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import BottomNav from "@/components/BottomNav";
import { ArrowLeft, Star, Trophy, BookOpen, CheckCircle, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ageGroups = ["9–13", "14–18", "18+", "25+", "35+"];

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Module {
  id: string;
  title: string;
  emoji: string;
  description: string;
  ageGroup: string;
  quiz: QuizQuestion[];
  badge: string;
}

const modules: Module[] = [
  {
    id: "basics",
    title: "Period Basics",
    emoji: "🌸",
    description: "What is menstruation and why does it happen?",
    ageGroup: "9–13",
    badge: "🌱 Beginner",
    quiz: [
      {
        question: "What is a menstrual cycle?",
        options: ["A type of exercise", "The monthly process your body goes through to prepare for pregnancy", "A diet plan", "A sleeping pattern"],
        correct: 1,
        explanation: "The menstrual cycle is your body's monthly process of preparing for a potential pregnancy. It involves hormonal changes that affect the uterus."
      },
      {
        question: "What is the average length of a menstrual cycle?",
        options: ["14 days", "21 days", "28 days", "35 days"],
        correct: 2,
        explanation: "The average cycle is about 28 days, but normal cycles can range from 21 to 35 days."
      },
      {
        question: "Is it normal for periods to be irregular at first?",
        options: ["No, see a doctor immediately", "Yes, it's very common in the first 1-2 years", "Only if you exercise", "It depends on diet"],
        correct: 1,
        explanation: "It's completely normal! Your body is still adjusting. Periods can take 1-2 years to become regular after they first start."
      },
    ],
  },
  {
    id: "hormones",
    title: "Hormone Heroes",
    emoji: "🧬",
    description: "Meet estrogen & progesterone — your body's messengers",
    ageGroup: "14–18",
    badge: "🔬 Scientist",
    quiz: [
      {
        question: "Which hormone rises before ovulation?",
        options: ["Testosterone", "Estrogen", "Insulin", "Cortisol"],
        correct: 1,
        explanation: "Estrogen rises steadily during the follicular phase and peaks just before ovulation."
      },
      {
        question: "What does progesterone do after ovulation?",
        options: ["Makes you hungry", "Prepares the uterus for a potential pregnancy", "Makes you taller", "Nothing"],
        correct: 1,
        explanation: "Progesterone thickens the uterine lining to prepare for a possible pregnancy after ovulation."
      },
    ],
  },
  {
    id: "hygiene",
    title: "Hygiene & Care",
    emoji: "🧼",
    description: "Best practices for menstrual hygiene and self-care",
    ageGroup: "9–13",
    badge: "✨ Clean Champion",
    quiz: [
      {
        question: "How often should you change a pad?",
        options: ["Once a day", "Every 4-6 hours", "Every 12 hours", "Only when full"],
        correct: 1,
        explanation: "Pads should be changed every 4-6 hours to maintain hygiene and prevent infections, even if they aren't full."
      },
      {
        question: "Which is a reusable menstrual product?",
        options: ["Disposable pad", "Menstrual cup", "Tissue paper", "Band-aid"],
        correct: 1,
        explanation: "Menstrual cups are reusable, eco-friendly, and can be used for up to 10 years with proper care!"
      },
    ],
  },
  {
    id: "myths",
    title: "Myth Busters",
    emoji: "💥",
    description: "Separating facts from fiction about periods",
    ageGroup: "14–18",
    badge: "🛡️ Truth Seeker",
    quiz: [
      {
        question: "Can you exercise during your period?",
        options: ["No, never", "Yes! Exercise can actually help with cramps", "Only yoga", "Only walking"],
        correct: 1,
        explanation: "Exercise releases endorphins which can help reduce cramps and improve mood. Listen to your body and adjust intensity."
      },
      {
        question: "Is period blood dirty?",
        options: ["Yes", "No — it's a normal mix of blood and uterine tissue", "Sometimes", "Only if you're sick"],
        correct: 1,
        explanation: "Period blood is completely natural. It's a mix of blood, uterine lining tissue, and mucus — not waste or impurity."
      },
    ],
  },
  {
    id: "pcos-edu",
    title: "Understanding PCOS",
    emoji: "🔍",
    description: "What is PCOS and how to manage it",
    ageGroup: "18+",
    badge: "📚 Health Scholar",
    quiz: [
      {
        question: "What does PCOS stand for?",
        options: ["Period Control Over System", "Polycystic Ovary Syndrome", "Primary Care Options System", "Post-Cycle Observation Study"],
        correct: 1,
        explanation: "PCOS stands for Polycystic Ovary Syndrome. It's a hormonal disorder common among women of reproductive age."
      },
    ],
  },
  {
    id: "perimenopause",
    title: "Perimenopause Guide",
    emoji: "🦋",
    description: "Navigating hormonal changes after 35",
    ageGroup: "35+",
    badge: "🌟 Wisdom Badge",
    quiz: [
      {
        question: "At what age does perimenopause typically begin?",
        options: ["20s", "30s", "Late 30s to mid 40s", "50s"],
        correct: 2,
        explanation: "Perimenopause typically begins in the late 30s to mid 40s, though it can vary. It's the transition toward menopause."
      },
    ],
  },
];

const Education = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedAge, setSelectedAge] = useState("9–13");
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const filteredModules = modules.filter((m) => m.ageGroup === selectedAge);

  const startModule = (mod: Module) => {
    setActiveModule(mod);
    setCurrentQ(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizCompleted(false);
  };

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const isCorrect = idx === activeModule!.quiz[currentQ].correct;
    if (isCorrect) setScore((s) => s + 1);
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (currentQ < activeModule!.quiz.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
      const badge = activeModule!.badge;
      if (!earnedBadges.includes(badge)) {
        setEarnedBadges((prev) => [...prev, badge]);
        toast.success(`Badge earned: ${badge} 🎉`);
      }
      // Save progress
      if (user) {
        supabase.from("quiz_progress").insert({
          user_id: user.id,
          module_id: activeModule!.id,
          quiz_id: activeModule!.id,
          score,
          completed: true,
          badges: [badge],
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            onClick={() => (activeModule ? setActiveModule(null) : navigate("/"))}
            className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </button>
          <h1 className="text-lg font-bold font-display text-foreground">
            {activeModule ? activeModule.title : "Learn & Grow"}
          </h1>
        </div>

        <div className="px-4 space-y-5">
          {!activeModule ? (
            <>
              {/* Age Group Selector */}
              <div className="flex gap-2 overflow-x-auto pb-2">
                {ageGroups.map((age) => (
                  <button
                    key={age}
                    onClick={() => setSelectedAge(age)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                      selectedAge === age
                        ? "gradient-primary text-primary-foreground shadow-glow"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>

              {/* Badges */}
              {earnedBadges.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-strong rounded-2xl p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-peach-deep" /> Your Badges
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {earnedBadges.map((badge) => (
                      <span key={badge} className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                        {badge}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Modules Grid */}
              <div className="space-y-3">
                {filteredModules.map((mod, i) => (
                  <motion.button
                    key={mod.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    onClick={() => startModule(mod)}
                    className="w-full glass-strong rounded-2xl p-5 text-left hover:shadow-soft transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-lavender-light flex items-center justify-center text-2xl">
                        {mod.emoji}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-foreground">{mod.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{mod.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <BookOpen className="w-3 h-3 text-primary" />
                          <span className="text-[10px] text-primary font-medium">{mod.quiz.length} questions</span>
                          <Star className="w-3 h-3 text-peach-deep ml-2" />
                          <span className="text-[10px] text-peach-deep font-medium">{mod.badge}</span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
                {filteredModules.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground text-sm">
                    More modules coming soon for this age group! 🌸
                  </div>
                )}
              </div>
            </>
          ) : quizCompleted ? (
            /* Quiz Complete */
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-strong rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">🎉</div>
              <h2 className="text-xl font-bold text-foreground">Quiz Complete!</h2>
              <p className="text-muted-foreground mt-2">
                You scored {score}/{activeModule.quiz.length}
              </p>
              <div className="mt-4 inline-block px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                Badge: {activeModule.badge}
              </div>
              <button
                onClick={() => setActiveModule(null)}
                className="mt-6 w-full py-3 rounded-xl gradient-primary text-primary-foreground font-medium text-sm shadow-glow"
              >
                Back to Modules
              </button>
            </motion.div>
          ) : (
            /* Quiz */
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass-strong rounded-2xl p-5"
              >
                {/* Progress */}
                <div className="flex items-center gap-2 mb-4">
                  {activeModule.quiz.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full transition-all ${
                        i <= currentQ ? "gradient-primary" : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Question {currentQ + 1} of {activeModule.quiz.length}
                </p>
                <h3 className="text-base font-semibold text-foreground mb-4">
                  {activeModule.quiz[currentQ].question}
                </h3>

                <div className="space-y-2">
                  {activeModule.quiz[currentQ].options.map((opt, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrect = idx === activeModule.quiz[currentQ].correct;
                    let style = "bg-muted/50 border-transparent hover:bg-muted";
                    if (showResult && isCorrect) style = "bg-teal-light border-teal text-foreground";
                    else if (showResult && isSelected && !isCorrect) style = "bg-destructive/10 border-destructive/30";
                    else if (isSelected) style = "bg-primary/10 border-primary/30";

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className={`w-full p-3.5 rounded-xl text-sm text-left border transition-all flex items-center gap-3 ${style}`}
                      >
                        <span className="flex-1">{opt}</span>
                        {showResult && isCorrect && <CheckCircle className="w-4 h-4 text-teal" />}
                        {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-destructive" />}
                      </button>
                    );
                  })}
                </div>

                {showResult && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
                    <div className="p-3 rounded-xl bg-lavender-light/50 border border-primary/10">
                      <p className="text-xs text-foreground leading-relaxed">
                        💡 {activeModule.quiz[currentQ].explanation}
                      </p>
                    </div>
                    <button
                      onClick={nextQuestion}
                      className="mt-3 w-full py-3 rounded-xl gradient-primary text-primary-foreground font-medium text-sm"
                    >
                      {currentQ < activeModule.quiz.length - 1 ? "Next Question →" : "See Results 🎉"}
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Education;
