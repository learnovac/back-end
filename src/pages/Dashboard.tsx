import { useState } from "react";
import { useLocation } from "react-router-dom";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import LearningInputPanel from "@/components/widgets/LearningInputPanel";
import AIProcessingVisualizer from "@/components/widgets/AIProcessingVisualizer";
import SystemHealthMonitor from "@/components/widgets/SystemHealthMonitor";
import PerformanceAnalytics from "@/components/widgets/PerformanceAnalytics";
import AIRecommendations from "@/components/widgets/AIRecommendations";
import LearningHeatmap from "@/components/widgets/LearningHeatmap";
import RealTimeMetrics from "@/components/widgets/RealTimeMetrics";
import SettingsPage from "@/pages/Settings";
import ProfilePage from "@/pages/Profile";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";

const Dashboard = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/dashboard/engine": return "Learning Engine";
      case "/dashboard/performance": return "Performance Analytics";
      case "/dashboard/assessments": return "Assessments & Testing";
      case "/dashboard/retention": return "Knowledge Retention";
      case "/dashboard/settings": return "Settings";
      case "/dashboard/profile": return "Profile";
      default: return "Dashboard Overview";
    }
  };

  const renderContent = () => {
    switch (location.pathname) {
      case "/dashboard/settings":
        return <SettingsPage />;
      case "/dashboard/profile":
        return <ProfilePage />;
      case "/dashboard/engine":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <LearningInputPanel />
              <AIProcessingVisualizer />
            </div>
            <RealTimeMetrics />
          </div>
        );
      case "/dashboard/performance":
        return (
          <div className="space-y-6">
            <PerformanceAnalytics />
            <LearningHeatmap />
          </div>
        );
      case "/dashboard/assessments":
        return (
          <div className="glass-card p-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <ClipboardCheck className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-xl font-heading font-bold mb-2">Assessments Module</h2>
            <p className="text-muted-foreground mx-auto max-w-md">
              The assessment engine is preparing your adaptive tests. Check back shortly for personalized skill validation.
            </p>
          </div>
        );
      case "/dashboard/retention":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2">
                <LearningHeatmap />
              </div>
              <AIRecommendations />
            </div>
          </div>
        );
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <LearningInputPanel />
            <AIProcessingVisualizer />
            <SystemHealthMonitor />
            <PerformanceAnalytics />
            <RealTimeMetrics />
            <LearningHeatmap />
            <AIRecommendations />
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Desktop sidebar */}
      {!isMobile && <DashboardSidebar />}

      {/* Mobile slide-out sidebar */}
      {isMobile && (
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="left" className="p-0 w-[280px] border-r border-border/30 bg-card">
            <DashboardSidebar mobile onNavigate={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <DashboardHeader onMenuToggle={isMobile ? () => setMobileOpen(true) : undefined} />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-6">
              <h1 className="text-2xl font-heading font-bold text-foreground">{getTitle()}</h1>
              <p className="text-sm text-muted-foreground">Manage and monitor your intelligence growth.</p>
            </div>
            {renderContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
