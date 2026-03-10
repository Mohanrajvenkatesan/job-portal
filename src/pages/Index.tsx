import { Briefcase, Brain, Target, Users, Zap, BarChart3, Shield, ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Brain,
    title: "Intelligent Matching",
    description: "AI-powered algorithms analyze skills, experience, and preferences to deliver precise job-candidate matches.",
  },
  {
    icon: Target,
    title: "Priority-Aware Ranking",
    description: "Dynamic priority weighting ensures the most relevant opportunities surface first based on your criteria.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Real-time insights into application trends, market demand, and recruitment pipeline health.",
  },
  {
    icon: Zap,
    title: "Instant Recommendations",
    description: "Get personalized job or candidate suggestions within seconds of profile creation.",
  },
  {
    icon: Shield,
    title: "Bias-Free Screening",
    description: "Fair evaluation frameworks minimize unconscious bias throughout the recruitment process.",
  },
  {
    icon: Users,
    title: "Collaborative Hiring",
    description: "Streamlined workflows for hiring teams with shared evaluations and feedback loops.",
  },
];

const stats = [
  { value: "94%", label: "Match Accuracy" },
  { value: "3.2x", label: "Faster Hiring" },
  { value: "10K+", label: "Active Users" },
  { value: "500+", label: "Partner Companies" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold text-foreground tracking-tight">PAIRS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#stats" className="hover:text-foreground transition-colors">Results</a>
          </div>
          <Link to="/auth" className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90" style={{ boxShadow: "var(--shadow-glow)" }}>
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-slide-up inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-xs font-medium text-muted-foreground mb-8">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            AI-Powered Recruitment Platform
          </div>
          <h1 className="animate-slide-up-delay font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight tracking-tight max-w-4xl mx-auto">
            <span className="text-foreground">Priority-Aware </span>
            <span className="text-primary">Intelligent</span>
            <br />
            <span className="text-foreground">Job Recommendation</span>
          </h1>
          <p className="animate-slide-up-delay-2 mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
            A smart recruitment system that uses priority-weighted algorithms to connect the right candidates with the right opportunities — faster and fairer.
          </p>
          <div className="animate-slide-up-delay-2 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth" className="group flex items-center gap-2 rounded-lg px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
              Start Matching
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button className="flex items-center gap-2 rounded-lg border border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-secondary transition-colors">
              View Demo
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 border-y border-border/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl lg:text-4xl font-bold text-primary">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">Core Capabilities</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Engineered for precision, fairness, and speed across every stage of the hiring pipeline.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-24 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Create Profile", desc: "Input your skills, priorities, and preferences — or upload a job listing." },
              { step: "02", title: "AI Analysis", desc: "Our engine evaluates and ranks matches using weighted priority algorithms." },
              { step: "03", title: "Get Matched", desc: "Receive curated recommendations sorted by relevance and priority score." },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="font-display text-5xl font-bold text-primary/15">{item.step}</div>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="rounded-2xl border border-border p-12 text-center relative overflow-hidden" style={{ background: "var(--gradient-card)" }}>
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground">Ready to Transform Hiring?</h2>
              <p className="mt-4 text-muted-foreground max-w-lg mx-auto">Join thousands of companies and candidates using priority-aware intelligence to find the perfect match.</p>
              <Link to="/auth" className="mt-8 group inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90" style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
                Get Started Free
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Briefcase className="h-4 w-4 text-primary" />
            <span className="font-display font-semibold text-foreground">PAIRS</span>
            <span className="ml-2">© 2026</span>
          </div>
          <p className="text-xs text-muted-foreground">Priority-Aware Intelligent Recruitment System</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
