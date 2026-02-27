import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  User, Camera, Edit3, BookOpen, Clock, Trophy, Flame,
  Target, TrendingUp, Calendar, Award, Zap, X,
} from "lucide-react";

const statsData = [
  { label: "Courses Completed", value: 12, icon: BookOpen, color: "text-primary" },
  { label: "Total Study Hours", value: 186, icon: Clock, color: "text-success" },
  { label: "Current Streak", value: 23, icon: Flame, color: "text-warning" },
  { label: "Achievements", value: 8, icon: Trophy, color: "text-primary" },
];

const recentAchievements = [
  { title: "Speed Learner", desc: "Completed 5 modules in one day", icon: Zap, date: "2 days ago" },
  { title: "Perfect Score", desc: "100% on Neural Networks quiz", icon: Award, date: "5 days ago" },
  { title: "Week Warrior", desc: "7-day study streak reached", icon: Flame, date: "1 week ago" },
  { title: "Deep Diver", desc: "Spent 10+ hours on a single topic", icon: Target, date: "2 weeks ago" },
];

const skillBreakdown = [
  { skill: "Machine Learning", level: 82 },
  { skill: "Data Structures", level: 91 },
  { skill: "Neural Networks", level: 68 },
  { skill: "Algorithms", level: 75 },
  { skill: "Statistics", level: 88 },
];

const ProfilePage = () => {
  const [name, setName] = useState("Alex Chen");
  const [bio, setBio] = useState("AI & machine learning enthusiast. Building intelligent systems one model at a time.");
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editBio, setEditBio] = useState(bio);
  const [avatar, setAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setName(editName);
    setBio(editBio);
    setEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAvatar(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const sectionClass = "glass-card p-6";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-2xl font-heading font-bold text-foreground mb-1">Profile</h2>
        <p className="text-sm text-muted-foreground">Your learning identity and progress summary.</p>
      </motion.div>

      {/* Avatar + Bio Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={sectionClass}
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-24 h-24 rounded-2xl bg-primary/20 border-2 border-primary/30 flex items-center justify-center overflow-hidden">
              {avatar ? (
                <img src={avatar} alt="Profile avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-primary" />
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-card border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 transition-all shadow-lg"
            >
              <Camera className="w-4 h-4" />
            </button>
            {avatar && (
              <button
                onClick={() => setAvatar(null)}
                className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/80 transition-all shadow-lg"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            {editing ? (
              <div className="space-y-3">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-input/50 border border-border/50 rounded-xl px-4 py-2 text-lg font-heading font-bold text-foreground focus:outline-none focus:border-primary/50"
                />
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full bg-input/50 border border-border/50 rounded-xl px-4 py-2 text-sm text-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => { setEditing(false); setEditName(name); setEditBio(bio); }}
                    className="px-4 py-2 rounded-xl bg-muted text-muted-foreground text-sm font-medium hover:text-foreground transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 justify-center sm:justify-start">
                  <h3 className="text-xl font-heading font-bold text-foreground">{name}</h3>
                  <button
                    onClick={() => setEditing(true)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground mt-1 max-w-md">{bio}</p>
                <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    Joined Jan 2025
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-success">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Top 15% learner
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {statsData.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.05 }}
            className="glass-card p-5 text-center"
          >
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="text-2xl font-heading font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skill Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={sectionClass}
        >
          <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Skill Breakdown
          </h3>
          <div className="space-y-4">
            {skillBreakdown.map((s, i) => (
              <motion.div
                key={s.skill}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.05 }}
              >
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-foreground font-medium">{s.skill}</span>
                  <span className="text-primary font-heading font-bold">{s.level}%</span>
                </div>
                <div className="h-2 bg-input/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.level}%` }}
                    transition={{ duration: 1, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className={sectionClass}
        >
          <h3 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-primary" />
            Recent Achievements
          </h3>
          <div className="space-y-3">
            {recentAchievements.map((a, i) => (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-input/20 border border-border/20 hover:border-primary/20 transition-colors"
              >
                <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                  <a.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.desc}</p>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{a.date}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
