import { useState, useRef } from "react";
import { Upload, Route, Play, CheckCircle2, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

const LearningInputPanel = () => {
  const [file, setFile] = useState<File | null>(null);
  const [skillPath, setSkillPath] = useState("");
  const [isStarting, setIsStarting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      toast.success(`Identity file "${e.target.files[0].name}" ingested`);
    }
  };

  const handleStartEngine = async () => {
    if (!file) {
      toast.error("No material detected. Upload material first.");
      return;
    }
    if (!skillPath) {
      toast.error("Target skill path not defined.");
      return;
    }

    setIsStarting(true);
    toast.info("Initializing Neural Clusters...");

    await new Promise(r => setTimeout(r, 2000));

    setIsStarting(false);
    toast.success("Adaptive Engine Active", {
      description: `Processing "${file.name}" for ${skillPath} path.`,
      icon: <Play className="w-4 h-4 text-primary" />
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="glass-card accent-border-left p-6"
    >
      <h3 className="font-heading font-semibold text-foreground mb-1">Learning Input</h3>
      <p className="text-xs text-muted-foreground mb-5">Feed materials into the adaptive engine</p>

      <div className="space-y-3">
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />

        <button
          onClick={handleUploadClick}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all group ${file ? 'bg-primary/5 border-primary/20 text-foreground' : 'bg-input/40 border-border/30 text-muted-foreground hover:text-foreground hover:border-primary/30'
            }`}
        >
          <div className="flex items-center gap-3">
            {file ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Upload className="w-4 h-4 group-hover:text-primary transition-colors" />}
            <span className="text-sm truncate max-w-[150px]">{file ? file.name : "Upload Material"}</span>
          </div>
          {file && <span className="text-[10px] text-primary/60 font-bold uppercase">Ready</span>}
        </button>

        <div className="relative">
          <select
            value={skillPath}
            onChange={(e) => setSkillPath(e.target.value)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-input/40 border border-border/30 text-sm focus:outline-none focus:border-primary/30 appearance-none transition-all text-muted-foreground focus:text-foreground"
          >
            <option value="" disabled>Select Skill Path</option>
            <option value="machine-learning">Machine Learning Identity</option>
            <option value="neural-networks">Neural Architecture</option>
            <option value="ai-ethics">Autonomous Ethics</option>
            <option value="data-engineering">Data Refinement</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <ChevronRight className="w-4 h-4 text-muted-foreground rotate-90" />
          </div>
        </div>

        <motion.button
          onClick={handleStartEngine}
          disabled={isStarting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-heading font-semibold text-sm text-foreground transition-all disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, hsl(25,100%,66%), hsl(204,24%,25%))" }}
        >
          {isStarting ? (
            <div className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          {isStarting ? "Processing..." : "Start Adaptive Engine"}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default LearningInputPanel;
