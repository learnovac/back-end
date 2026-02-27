import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip,
  LineChart, Line, BarChart, Bar, CartesianGrid,
} from "recharts";
import { X, TrendingUp, Clock, Target, ChevronRight, Activity } from "lucide-react";

const retentionData = [
  { day: "Mon", value: 72 },
  { day: "Tue", value: 68 },
  { day: "Wed", value: 78 },
  { day: "Thu", value: 82 },
  { day: "Fri", value: 76 },
  { day: "Sat", value: 88 },
  { day: "Sun", value: 91 },
];

const skillProgress = [
  { skill: "Data Structures", progress: 85 },
  { skill: "Machine Learning", progress: 62 },
  { skill: "System Design", progress: 78 },
  { skill: "Neural Networks", progress: 45 },
];

type SkillHistory = {
  weekly: { week: string; score: number; hours: number }[];
  milestones: { label: string; date: string; done: boolean }[];
  stats: { avgScore: number; totalHours: number; streak: number };
};

const skillHistoryData: Record<string, SkillHistory> = {
  "Data Structures": {
    weekly: [
      { week: "W1", score: 42, hours: 3 }, { week: "W2", score: 51, hours: 4 },
      { week: "W3", score: 58, hours: 5 }, { week: "W4", score: 64, hours: 4 },
      { week: "W5", score: 70, hours: 6 }, { week: "W6", score: 78, hours: 5 },
      { week: "W7", score: 82, hours: 7 }, { week: "W8", score: 85, hours: 6 },
    ],
    milestones: [
      { label: "Arrays & Strings", date: "Jan 5", done: true },
      { label: "Trees & Graphs", date: "Jan 19", done: true },
      { label: "Dynamic Programming", date: "Feb 2", done: true },
      { label: "Advanced Graphs", date: "Feb 16", done: false },
    ],
    stats: { avgScore: 66, totalHours: 40, streak: 12 },
  },
  "Machine Learning": {
    weekly: [
      { week: "W1", score: 20, hours: 2 }, { week: "W2", score: 28, hours: 3 },
      { week: "W3", score: 35, hours: 4 }, { week: "W4", score: 40, hours: 3 },
      { week: "W5", score: 48, hours: 5 }, { week: "W6", score: 55, hours: 4 },
      { week: "W7", score: 58, hours: 6 }, { week: "W8", score: 62, hours: 5 },
    ],
    milestones: [
      { label: "Linear Regression", date: "Jan 8", done: true },
      { label: "Classification", date: "Jan 22", done: true },
      { label: "Neural Nets Intro", date: "Feb 5", done: false },
      { label: "Deep Learning", date: "Feb 19", done: false },
    ],
    stats: { avgScore: 43, totalHours: 32, streak: 7 },
  },
  "System Design": {
    weekly: [
      { week: "W1", score: 30, hours: 2 }, { week: "W2", score: 40, hours: 3 },
      { week: "W3", score: 50, hours: 4 }, { week: "W4", score: 55, hours: 5 },
      { week: "W5", score: 62, hours: 4 }, { week: "W6", score: 68, hours: 6 },
      { week: "W7", score: 74, hours: 5 }, { week: "W8", score: 78, hours: 7 },
    ],
    milestones: [
      { label: "Load Balancing", date: "Jan 10", done: true },
      { label: "Database Sharding", date: "Jan 24", done: true },
      { label: "Microservices", date: "Feb 7", done: true },
      { label: "Event-Driven Arch", date: "Feb 21", done: false },
    ],
    stats: { avgScore: 57, totalHours: 36, streak: 9 },
  },
  "Neural Networks": {
    weekly: [
      { week: "W1", score: 10, hours: 1 }, { week: "W2", score: 15, hours: 2 },
      { week: "W3", score: 22, hours: 3 }, { week: "W4", score: 28, hours: 2 },
      { week: "W5", score: 33, hours: 4 }, { week: "W6", score: 38, hours: 3 },
      { week: "W7", score: 42, hours: 5 }, { week: "W8", score: 45, hours: 4 },
    ],
    milestones: [
      { label: "Perceptrons", date: "Jan 12", done: true },
      { label: "Backpropagation", date: "Jan 26", done: true },
      { label: "CNNs", date: "Feb 9", done: false },
      { label: "Transformers", date: "Feb 23", done: false },
    ],
    stats: { avgScore: 29, totalHours: 24, streak: 4 },
  },
};

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "12px",
  fontSize: "12px",
  color: "hsl(var(--foreground))",
};

const PerformanceAnalytics = () => {
  const [selected, setSelected] = useState<string | null>(null);

  // Real-time data simulation
  const getJitter = useCallback((base: number, range: number) => {
    return Math.max(0, Math.min(100, base + Math.round((Math.random() - 0.5) * range)));
  }, []);

  const [liveData, setLiveData] = useState<{ week: string; score: number; hours: number }[] | null>(null);
  const [liveStats, setLiveStats] = useState<{ avgScore: number; totalHours: number; streak: number } | null>(null);

  useEffect(() => {
    if (!selected) {
      setLiveData(null);
      setLiveStats(null);
      return;
    }
    const base = skillHistoryData[selected];
    if (!base) return;

    // Initialize with base data
    setLiveData(base.weekly.map((w) => ({ ...w })));
    setLiveStats({ ...base.stats });

    const interval = setInterval(() => {
      setLiveData((prev) =>
        prev
          ? prev.map((w, i) => ({
              ...w,
              score: getJitter(base.weekly[i].score, 8),
              hours: Math.max(1, base.weekly[i].hours + Math.round((Math.random() - 0.5) * 2)),
            }))
          : prev
      );
      setLiveStats((prev) =>
        prev
          ? {
              avgScore: getJitter(base.stats.avgScore, 6),
              totalHours: base.stats.totalHours + Math.round((Math.random() - 0.5) * 4),
              streak: base.stats.streak + (Math.random() > 0.7 ? 1 : 0),
            }
          : prev
      );
    }, 2500);

    return () => clearInterval(interval);
  }, [selected, getJitter]);

  const history = selected ? skillHistoryData[selected] : null;
  const displayData = liveData || history?.weekly || [];
  const displayStats = liveStats || history?.stats || { avgScore: 0, totalHours: 0, streak: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card p-6 col-span-1 md:col-span-2"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">Performance Analytics</h3>
      <p className="text-xs text-muted-foreground mb-5">Click a skill to drill down into historical data</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Retention Chart */}
        <div>
          <p className="text-xs text-muted-foreground mb-3 font-medium">Retention Curve</p>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={retentionData}>
                <defs>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(25,100%,66%)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="hsl(25,100%,66%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "hsl(207,14%,78%)", fontSize: 11 }} />
                <YAxis hide domain={[50, 100]} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" stroke="hsl(25,100%,66%)" strokeWidth={2} fill="url(#retGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Progress - Clickable */}
        <div>
          <p className="text-xs text-muted-foreground mb-3 font-medium">Skill Growth <span className="text-primary">(click to explore)</span></p>
          <div className="space-y-3">
            {skillProgress.map((s, i) => (
              <motion.div
                key={s.skill}
                onClick={() => setSelected(s.skill)}
                className="cursor-pointer group rounded-lg p-2 -mx-2 hover:bg-primary/5 transition-colors"
                whileHover={{ x: 4 }}
              >
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors flex items-center gap-1">
                    {s.skill}
                    <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-primary transition-opacity" />
                  </span>
                  <span className="text-primary font-medium">{s.progress}%</span>
                </div>
                <div className="h-2 bg-input/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-xl bg-input/30 border border-border/20">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Adaptive Difficulty Index</span>
              <span className="text-sm font-heading font-bold text-primary">7.4 / 10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Drill-down Modal */}
      <AnimatePresence>
        {selected && history && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/60 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-card-glow p-6 md:p-8 w-full max-w-2xl max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
                    {selected}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/10 border border-success/20 text-[10px] font-medium text-success">
                      <Activity className="w-3 h-3 animate-pulse" />
                      LIVE
                    </span>
                  </h3>
                  <p className="text-xs text-muted-foreground">Real-time performance simulation</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="p-2 rounded-lg hover:bg-input/50 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { icon: TrendingUp, label: "Avg Score", value: `${displayStats.avgScore}%` },
                  { icon: Clock, label: "Total Hours", value: `${displayStats.totalHours}h` },
                  { icon: Target, label: "Day Streak", value: `${displayStats.streak}d` },
                ].map((stat) => (
                  <div key={stat.label} className="p-3 rounded-xl bg-input/30 border border-border/20 text-center">
                    <stat.icon className="w-4 h-4 text-primary mx-auto mb-1" />
                    <p className="text-lg font-heading font-bold text-foreground">{stat.value}</p>
                    <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Score Trend */}
              <div className="mb-6">
                <p className="text-xs text-muted-foreground mb-3 font-medium">Score Progression</p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={displayData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(207,14%,25%)" />
                      <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "hsl(207,14%,78%)", fontSize: 11 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "hsl(207,14%,78%)", fontSize: 11 }} domain={[0, 100]} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Line type="monotone" dataKey="score" stroke="hsl(25,100%,66%)" strokeWidth={2.5} dot={{ fill: "hsl(25,100%,66%)", r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Hours Bar Chart */}
              <div className="mb-6">
                <p className="text-xs text-muted-foreground mb-3 font-medium">Weekly Study Hours</p>
                <div className="h-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={displayData}>
                      <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "hsl(207,14%,78%)", fontSize: 11 }} />
                      <YAxis hide />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="hours" fill="hsl(25,100%,66%)" radius={[6, 6, 0, 0]} opacity={0.8} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Milestones */}
              <div>
                <p className="text-xs text-muted-foreground mb-3 font-medium">Milestones</p>
                <div className="space-y-2">
                  {history.milestones.map((m) => (
                    <div key={m.label} className="flex items-center gap-3 p-2.5 rounded-lg bg-input/20 border border-border/10">
                      <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${m.done ? "bg-success" : "bg-muted-foreground/30"}`} />
                      <span className={`text-sm flex-1 ${m.done ? "text-foreground" : "text-muted-foreground"}`}>{m.label}</span>
                      <span className="text-[10px] text-muted-foreground">{m.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PerformanceAnalytics;
