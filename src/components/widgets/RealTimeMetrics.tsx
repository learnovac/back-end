import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Zap, Brain, Timer } from "lucide-react";

interface MetricData {
  label: string;
  value: number;
  unit: string;
  icon: typeof Activity;
  history: number[];
}

const RealTimeMetrics = () => {
  const [metrics, setMetrics] = useState<MetricData[]>([
    { label: "Throughput", value: 1247, unit: "ops/s", icon: Zap, history: [] },
    { label: "Active Nodes", value: 42, unit: "nodes", icon: Brain, history: [] },
    { label: "Inference Time", value: 12, unit: "ms", icon: Timer, history: [] },
    { label: "Learning Rate", value: 0.87, unit: "η", icon: Activity, history: [] },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) =>
        prev.map((m) => {
          const jitter = m.label === "Learning Rate"
            ? (Math.random() - 0.5) * 0.04
            : (Math.random() - 0.5) * m.value * 0.1;
          const newVal = Math.max(0, +(m.value + jitter).toFixed(m.label === "Learning Rate" ? 2 : 0));
          const newHistory = [...m.history.slice(-19), newVal];
          return { ...m, value: newVal, history: newHistory };
        })
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const sparkline = (history: number[]) => {
    if (history.length < 2) return "";
    const min = Math.min(...history);
    const max = Math.max(...history) || 1;
    const range = max - min || 1;
    const h = 24;
    const w = 80;
    const step = w / (history.length - 1);
    return history
      .map((v, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)},${(h - ((v - min) / range) * h).toFixed(1)}`)
      .join(" ");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55 }}
      className="glass-card p-6"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">Real-Time Metrics</h3>
      <p className="text-xs text-muted-foreground mb-5">Live system telemetry</p>

      <div className="space-y-4">
        {metrics.map((m) => (
          <div key={m.label} className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 shrink-0">
              <m.icon className="w-4 h-4 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-xs text-muted-foreground">{m.label}</span>
                <motion.span
                  key={m.value}
                  initial={{ opacity: 0.5, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm font-heading font-bold text-foreground"
                >
                  {m.value} <span className="text-[10px] text-muted-foreground font-normal">{m.unit}</span>
                </motion.span>
              </div>
              {/* Sparkline */}
              <svg viewBox={`0 0 80 24`} className="w-full h-6">
                <path
                  d={sparkline(m.history)}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default RealTimeMetrics;
