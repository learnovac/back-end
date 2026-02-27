import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

const AIProcessingVisualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    let frame: number;
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    // Neural nodes
    const nodes = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Waveform
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 155, 81, 0.4)";
      ctx.lineWidth = 2;
      for (let x = 0; x < w; x++) {
        const y =
          h / 2 +
          Math.sin(x * 0.02 + t * 0.002) * 20 +
          Math.sin(x * 0.05 + t * 0.003) * 10 +
          Math.sin(x * 0.01 + t * 0.001) * 15;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second waveform
      ctx.beginPath();
      ctx.strokeStyle = "rgba(191, 201, 209, 0.2)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x++) {
        const y =
          h / 2 +
          Math.sin(x * 0.03 + t * 0.0025 + 1) * 15 +
          Math.sin(x * 0.06 + t * 0.004) * 8;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Nodes & connections
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(191, 201, 209, ${(1 - dist / 120) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        const glow = Math.sin(t * 0.002 + n.phase) * 0.5 + 0.5;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 6 + glow * 4);
        grad.addColorStop(0, `rgba(191, 201, 209, ${0.4 + glow * 0.4})`);
        grad.addColorStop(1, "rgba(191, 201, 209, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6 + glow * 4, 0, Math.PI * 2);
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Processing bars
  const bars = [
    { label: "Tokenization", value: 87 },
    { label: "Embedding", value: 72 },
    { label: "Inference", value: 94 },
    { label: "Retention Map", value: 65 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card-glow p-6 col-span-1 md:col-span-2 relative overflow-hidden"
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-heading font-semibold text-foreground">AI Processing Visualizer</h3>
          <p className="text-xs text-muted-foreground">Adaptive Intelligence Engine Active</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
          <Cpu className="w-3.5 h-3.5 text-primary" />
          <span className="text-xs font-medium text-primary">GPU Active</span>
        </div>
      </div>

      {/* Canvas */}
      <div className="relative h-40 mb-5 rounded-xl overflow-hidden bg-card/40 border border-border/20">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* Processing bars */}
      <div className="grid grid-cols-2 gap-3">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">{bar.label}</span>
              <span className="text-primary font-medium">{bar.value}%</span>
            </div>
            <div className="h-1.5 bg-input/50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${bar.value}%` }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, hsl(25,100%,66%), hsl(25,100%,50%))" }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AIProcessingVisualizer;
