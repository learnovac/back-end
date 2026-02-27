import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";
import {
  LayoutDashboard,
  BrainCircuit,
  BarChart3,
  ClipboardCheck,
  RefreshCw,
  Settings,
  ChevronLeft,
  ChevronRight,
  Cpu,
  LogOut,
  User,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
  { icon: BrainCircuit, label: "Learning Engine", path: "/dashboard/engine" },
  { icon: BarChart3, label: "Performance", path: "/dashboard/performance" },
  { icon: ClipboardCheck, label: "Assessments", path: "/dashboard/assessments" },
  { icon: RefreshCw, label: "Retention", path: "/dashboard/retention" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  { icon: User, label: "Profile", path: "/dashboard/profile" },
];

interface DashboardSidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

const DashboardSidebar = ({ mobile, onNavigate }: DashboardSidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Identity session terminated");
      navigate("/");
    } catch (error: any) {
      toast.error("Logout failed");
    }
  };

  const effectiveCollapsed = mobile ? false : collapsed;
  const width = mobile ? "100%" : effectiveCollapsed ? 72 : 260;

  return (
    <motion.aside
      animate={{ width: mobile ? "100%" : width }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`${mobile ? "h-full" : "h-screen sticky top-0"} flex flex-col glass-card border-r border-border/30 z-20 overflow-hidden`}
      style={{ borderRadius: 0 }}
    >
      <div className="flex items-center justify-center p-5 border-b border-border/20 min-h-[72px]">
        <img
          src={effectiveCollapsed ? "/favicon.ico" : "/logo.png"}
          alt="Learnovac Logo"
          className={`object-contain transition-all duration-300 ${effectiveCollapsed ? 'w-6 h-6' : 'h-8 w-auto'}`}
        />
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative ${active
                ? "text-primary bg-primary/10"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
            >
              {active && (
                <motion.div
                  layoutId={mobile ? "sidebar-active-mobile" : "sidebar-active"}
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r"
                  style={{ boxShadow: "0 0 8px hsl(25,100%,66%)" }}
                />
              )}
              <item.icon className={`w-5 h-5 shrink-0 transition-colors ${active ? "text-primary" : "group-hover:text-primary/70"}`} />
              {!effectiveCollapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-border/20 space-y-1">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all w-full text-left"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!effectiveCollapsed && <span>Logout</span>}
        </button>
        {!mobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all w-full"
          >
            {collapsed ? <ChevronRight className="w-5 h-5 shrink-0" /> : <ChevronLeft className="w-5 h-5 shrink-0" />}
            {!collapsed && <span>Collapse</span>}
          </button>
        )}
      </div>
    </motion.aside>
  );
};

export default DashboardSidebar;
