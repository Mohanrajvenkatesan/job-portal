import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { MapPin, Building2, Clock, Search, Send } from "lucide-react";
import { toast } from "sonner";

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string;
  salary_range: string | null;
  job_type: string;
  priority: number;
  created_at: string;
}

const CandidateDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [appliedIds, setAppliedIds] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  const fetchJobs = async () => {
    const { data } = await supabase
      .from("jobs")
      .select("*")
      .eq("is_active", true)
      .order("priority", { ascending: false })
      .order("created_at", { ascending: false });
    if (data) setJobs(data);
    setLoading(false);
  };

  const fetchApplications = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("job_applications")
      .select("job_id")
      .eq("candidate_id", user.id);
    if (data) setAppliedIds(new Set(data.map((a) => a.job_id)));
  };

  const applyToJob = async (jobId: string) => {
    if (!user) return;
    const { error } = await supabase.from("job_applications").insert({
      job_id: jobId,
      candidate_id: user.id,
    });
    if (error) {
      toast.error("Failed to apply");
    } else {
      toast.success("Application submitted!");
      setAppliedIds((prev) => new Set(prev).add(jobId));
    }
  };

  const filtered = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase()) ||
      j.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Browse Jobs</h1>
        <p className="mt-1 text-muted-foreground">Priority-ranked opportunities matched for you</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title, company, or location..."
          className="w-full rounded-lg border border-border bg-secondary pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading jobs...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">No jobs found</div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-lg font-semibold text-foreground">{job.title}</h3>
                    {job.priority >= 3 && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        High Priority
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{job.company}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{job.location || "Remote"}</span>
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{job.job_type}</span>
                    {job.salary_range && <span className="text-primary font-medium">{job.salary_range}</span>}
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>
                </div>
                <button
                  onClick={() => applyToJob(job.id)}
                  disabled={appliedIds.has(job.id)}
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-3.5 w-3.5" />
                  {appliedIds.has(job.id) ? "Applied" : "Apply"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CandidateDashboard;
