import { motion } from "framer-motion";

interface CircularProgressProps {
  value: number;
  label: string;
  unit: string;
  color: string;
}

const CircularProgress = ({ value, label, unit, color }: CircularProgressProps) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r={radius} fill="none" stroke="hsl(207,14%,25%)" strokeWidth="4" />
          <motion.circle
            cx="40" cy="40" r={radius} fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 4px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm font-heading font-bold text-foreground">{value}</span>
          <span className="text-[10px] text-muted-foreground">{unit}</span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
};

const SystemHealthMonitor = () => {
  const metrics = [
    { label: "GPU Usage", value: 78, unit: "%", color: "hsl(142,71%,45%)" },
    { label: "Memory", value: 62, unit: "%", color: "hsl(142,71%,45%)" },
    { label: "Latency", value: 34, unit: "ms", color: "hsl(38,92%,50%)" },
    { label: "Stability", value: 96, unit: "%", color: "hsl(142,71%,45%)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-card p-6"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">System Health</h3>
      <p className="text-xs text-muted-foreground mb-5">Real-time compute monitoring</p>

      <div className="grid grid-cols-2 gap-4">
        {metrics.map((m) => (
          <CircularProgress key={m.label} {...m} />
        ))}
      </div>
    </motion.div>
  );
};

export default SystemHealthMonitor;
