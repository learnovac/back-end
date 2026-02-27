import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import {
  Sun, Moon, Bell, BellOff, BookOpen, Zap, Shield,
  Globe, Volume2, VolumeX, Gauge, Brain, Clock,
} from "lucide-react";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();

  // Learning preferences
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "advanced">("intermediate");
  const [sessionLength, setSessionLength] = useState(30);
  const [adaptiveMode, setAdaptiveMode] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [language, setLanguage] = useState("en");

  // Notification settings
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);

  const sectionClass = "glass-card p-6 space-y-5";
  const labelClass = "text-sm font-medium text-foreground";
  const descClass = "text-xs text-muted-foreground mt-0.5";

  const Toggle = ({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? "bg-primary" : "bg-input"}`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-foreground"
      />
    </button>
  );

  const DifficultyButton = ({ value, label, icon: Icon }: { value: typeof difficulty; label: string; icon: typeof Zap }) => (
    <button
      onClick={() => setDifficulty(value)}
      className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
        difficulty === value
          ? "border-primary bg-primary/10 text-primary"
          : "border-border/30 bg-input/20 text-muted-foreground hover:border-primary/30"
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-heading font-bold text-foreground mb-1">Settings</h2>
        <p className="text-sm text-muted-foreground">Configure your learning environment and preferences.</p>
      </motion.div>

      {/* Theme */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={sectionClass}>
        <div className="flex items-center gap-3 mb-2">
          {theme === "dark" ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
          <h3 className="font-heading font-semibold text-foreground">Appearance</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className={labelClass}>Theme</p>
            <p className={descClass}>Switch between dark and light modes.</p>
          </div>
          <div className="flex items-center gap-3">
            <Sun className={`w-4 h-4 ${theme === "light" ? "text-primary" : "text-muted-foreground"}`} />
            <Toggle enabled={theme === "dark"} onChange={toggleTheme} />
            <Moon className={`w-4 h-4 ${theme === "dark" ? "text-primary" : "text-muted-foreground"}`} />
          </div>
        </div>
      </motion.div>

      {/* Learning Preferences */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={sectionClass}>
        <div className="flex items-center gap-3 mb-2">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="font-heading font-semibold text-foreground">Learning Preferences</h3>
        </div>

        {/* Difficulty */}
        <div>
          <p className={labelClass}>Difficulty Level</p>
          <p className={descClass}>Set your preferred challenge level.</p>
          <div className="flex gap-3 mt-3">
            <DifficultyButton value="beginner" label="Beginner" icon={BookOpen} />
            <DifficultyButton value="intermediate" label="Intermediate" icon={Gauge} />
            <DifficultyButton value="advanced" label="Advanced" icon={Zap} />
          </div>
        </div>

        {/* Session Length */}
        <div>
          <div className="flex items-center justify-between">
            <div>
              <p className={labelClass}>Session Length</p>
              <p className={descClass}>Target duration for each study session.</p>
            </div>
            <span className="text-sm font-heading font-bold text-primary">{sessionLength} min</span>
          </div>
          <input
            type="range"
            min={10}
            max={120}
            step={5}
            value={sessionLength}
            onChange={(e) => setSessionLength(Number(e.target.value))}
            className="w-full mt-3 accent-primary h-1.5 bg-input rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
            <span>10 min</span>
            <span>120 min</span>
          </div>
        </div>

        {/* Adaptive Mode */}
        <div className="flex items-center justify-between">
          <div>
            <p className={labelClass}>Adaptive AI Mode</p>
            <p className={descClass}>Let the AI engine adjust content difficulty in real-time.</p>
          </div>
          <Toggle enabled={adaptiveMode} onChange={setAdaptiveMode} />
        </div>

        {/* Focus Mode */}
        <div className="flex items-center justify-between">
          <div>
            <p className={labelClass}>Focus Mode</p>
            <p className={descClass}>Minimize distractions during active learning sessions.</p>
          </div>
          <Toggle enabled={focusMode} onChange={setFocusMode} />
        </div>

        {/* Language */}
        <div className="flex items-center justify-between">
          <div>
            <p className={labelClass}>Content Language</p>
            <p className={descClass}>Primary language for learning materials.</p>
          </div>
          <div className="relative">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="pl-9 pr-4 py-2 bg-input/50 border border-border rounded-lg text-foreground text-sm focus:outline-none focus:border-primary appearance-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="ja">Japanese</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className={sectionClass}>
        <div className="flex items-center gap-3 mb-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-heading font-semibold text-foreground">Notifications</h3>
        </div>

        {[
          { label: "Email Notifications", desc: "Receive progress reports and recommendations via email.", enabled: emailNotifs, onChange: setEmailNotifs, iconOn: Bell, iconOff: BellOff },
          { label: "Push Notifications", desc: "Get real-time alerts for milestones and reminders.", enabled: pushNotifs, onChange: setPushNotifs, iconOn: Bell, iconOff: BellOff },
          { label: "Sound Effects", desc: "Play audio feedback during interactions.", enabled: soundEnabled, onChange: setSoundEnabled, iconOn: Volume2, iconOff: VolumeX },
          { label: "Daily Study Reminder", desc: "Receive a daily reminder to maintain your streak.", enabled: dailyReminder, onChange: setDailyReminder, iconOn: Clock, iconOff: Clock },
          { label: "Weekly Performance Report", desc: "Get a detailed weekly summary of your progress.", enabled: weeklyReport, onChange: setWeeklyReport, iconOn: Shield, iconOff: Shield },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div>
              <p className={labelClass}>{item.label}</p>
              <p className={descClass}>{item.desc}</p>
            </div>
            <Toggle enabled={item.enabled} onChange={item.onChange} />
          </div>
        ))}
      </motion.div>

      {/* Save hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-xs text-muted-foreground pb-6"
      >
        Settings are saved automatically.
      </motion.div>
    </div>
  );
};

export default SettingsPage;
