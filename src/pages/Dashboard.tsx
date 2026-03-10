import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import CandidateDashboard from "@/components/CandidateDashboard";
import RecruiterDashboard from "@/components/RecruiterDashboard";
import { Briefcase, LogOut } from "lucide-react";

const Dashboard = () => {
  const { user, role, loading, signOut } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold text-foreground tracking-tight">PAIRS</span>
            <span className="ml-2 rounded-full bg-primary/10 px-3 py-0.5 text-xs font-medium text-primary capitalize">
              {role}
            </span>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8">
        {role === "candidate" ? <CandidateDashboard /> : <RecruiterDashboard />}
      </main>
    </div>
  );
};

export default Dashboard;
