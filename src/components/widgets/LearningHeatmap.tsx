import { motion } from "framer-motion";
import { useMemo } from "react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 12 }, (_, i) => `${(i * 2).toString().padStart(2, "0")}:00`);

const LearningHeatmap = () => {
  const data = useMemo(() => {
    return days.map(() =>
      Array.from({ length: 12 }, () => Math.random())
    );
  }, []);

  const getColor = (value: number) => {
    if (value < 0.2) return "bg-primary/5";
    if (value < 0.4) return "bg-primary/15";
    if (value < 0.6) return "bg-primary/30";
    if (value < 0.8) return "bg-primary/50";
    return "bg-primary/80";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="glass-card p-6 col-span-1 md:col-span-2"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">Learning Heatmap</h3>
      <p className="text-xs text-muted-foreground mb-5">Activity intensity across time slots</p>

      <div className="overflow-x-auto">
        <div className="min-w-[500px]">
          {/* Hour labels */}
          <div className="flex ml-10 mb-1">
            {hours.map((h, i) => (
              i % 2 === 0 && <span key={h} className="text-[10px] text-muted-foreground" style={{ width: `${100/12 * 2}%` }}>{h}</span>
            ))}
          </div>

          {/* Grid */}
          {data.map((row, dayIdx) => (
            <div key={days[dayIdx]} className="flex items-center gap-1 mb-1">
              <span className="text-[10px] text-muted-foreground w-8 shrink-0">{days[dayIdx]}</span>
              <div className="flex-1 flex gap-0.5">
                {row.map((val, hourIdx) => (
                  <motion.div
                    key={hourIdx}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 + dayIdx * 0.03 + hourIdx * 0.02 }}
                    className={`flex-1 h-5 rounded-sm ${getColor(val)} border border-border/10 cursor-pointer hover:ring-1 hover:ring-primary/40 transition-all`}
                    title={`${days[dayIdx]} ${hours[hourIdx]} — ${Math.round(val * 100)}% activity`}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 ml-10">
            <span className="text-[10px] text-muted-foreground">Less</span>
            {[5, 15, 30, 50, 80].map((opacity) => (
              <div key={opacity} className={`w-4 h-4 rounded-sm bg-primary/${opacity} border border-border/10`} />
            ))}
            <span className="text-[10px] text-muted-foreground">More</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LearningHeatmap;
