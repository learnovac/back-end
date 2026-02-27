import { Search, Bell, User, Sun, Moon, Menu, LogOut } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { toast } from "sonner";

interface DashboardHeaderProps {
  onMenuToggle?: () => void;
}

const DashboardHeader = ({ onMenuToggle }: DashboardHeaderProps) => {
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Adaptive engine update", description: "Optimization complete for your current learning path.", time: "2 mins ago" },
    { id: 2, title: "Achievement Unlocked", description: "Deep Learning Mastery Level 1 reached.", time: "1 hour ago" }
  ]);

  useEffect(() => {
    setAvatarError(false);
  }, [user]);

  const handleDismiss = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    if (notifications.length === 1) {
      toast.info("All neural alerts cleared");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Identity session terminated");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-border/20 bg-card/60 backdrop-blur-md sticky top-0 z-10">
      {/* Mobile menu button */}
      {onMenuToggle && (
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 rounded-xl hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground mr-2"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search modules, skills, data..."
          className="w-full pl-10 pr-4 py-2 bg-input/40 border border-border/30 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all"
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </motion.div>
        </button>

        {/* System status */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success/10 border border-success/20">
          <div className="w-2 h-2 rounded-full bg-success pulse-glow" />
          <span className="text-xs font-medium text-success">Systems Online</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-xl transition-colors ${showNotifications ? 'bg-primary/10 text-primary' : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'}`}
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && (
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-0"
                  onClick={() => setShowNotifications(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-80 glass-card p-4 z-50 border border-border/30 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-heading font-bold text-foreground">Neural Alerts</h3>
                    {notifications.length > 0 && (
                      <button
                        onClick={() => setNotifications([])}
                        className="text-[10px] text-primary hover:underline font-bold uppercase tracking-wider"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {notifications.length > 0 ? (
                        notifications.map(notification => (
                          <motion.div
                            key={notification.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 10 }}
                            className="p-3 rounded-xl bg-muted/30 border border-border/20 hover:bg-muted/50 transition-colors cursor-pointer group relative"
                            onClick={() => handleDismiss(notification.id)}
                          >
                            <p className="text-xs font-medium text-foreground group-hover:text-primary transition-colors">{notification.title}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">{notification.description}</p>
                            <p className="text-[9px] text-primary/60 mt-2 font-bold uppercase tracking-wider">{notification.time}</p>
                          </motion.div>
                        ))
                      ) : (
                        <div className="py-8 text-center">
                          <p className="text-xs text-muted-foreground">No active alerts in the network.</p>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>

                  <button className="w-full mt-4 py-2 text-[10px] text-muted-foreground hover:text-primary font-bold uppercase tracking-widest transition-colors border-t border-border/20 pt-4">
                    View Network logs
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* User Info / Avatar */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all"
          >
            {user?.photoURL && !avatarError ? (
              <img
                src={user.photoURL}
                alt={user.displayName || "User"}
                className="w-full h-full object-cover"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-bold text-xs uppercase">
                {user?.displayName ? user.displayName.charAt(0) : <User className="w-4 h-4" />}
              </div>
            )}
          </button>

          <AnimatePresence>
            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-0"
                  onClick={() => setShowUserMenu(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-56 glass-card p-2 z-50 border border-border/30 shadow-2xl"
                >
                  <div className="px-3 py-2 border-b border-border/20 mb-2">
                    <p className="text-sm font-heading font-bold text-foreground truncate">
                      {user?.displayName || "Agent"}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate uppercase tracking-widest">
                      {user?.email}
                    </p>
                  </div>
                  <Link
                    to="/dashboard/profile"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <User className="w-4 h-4" />
                    Neural Identity
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all mt-1"
                  >
                    <LogOut className="w-4 h-4" />
                    Terminate Session
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
