import { motion } from "framer-motion";
import { BookOpen, TrendingUp, FileCheck } from "lucide-react";

const recommendations = [
  {
    icon: BookOpen,
    title: "Revise Module 2",
    description: "Retention dip detected in Neural Net Basics",
    priority: "high",
  },
  {
    icon: TrendingUp,
    title: "Increase Difficulty",
    description: "Performance exceeds threshold in Data Structures",
    priority: "medium",
  },
  {
    icon: FileCheck,
    title: "Take Retention Test",
    description: "Scheduled assessment for Machine Learning fundamentals",
    priority: "low",
  },
];

const AIRecommendations = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="glass-card p-6"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">AI Recommendations</h3>
      <p className="text-xs text-muted-foreground mb-5">Adaptive suggestions from the engine</p>

      <div className="space-y-3">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.title}
            whileHover={{ scale: 1.02 }}
            className="flex items-start gap-3 p-3 rounded-xl bg-input/30 border border-border/20 cursor-pointer transition-all hover:border-primary/30 group"
            style={{ transitionProperty: "border-color, box-shadow" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 15px rgba(255,155,81,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <div className="p-2 rounded-lg bg-primary/10 shrink-0 group-hover:bg-primary/20 transition-colors">
              <rec.icon className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{rec.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{rec.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AIRecommendations;
