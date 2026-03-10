import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Plus, X, Users, Trash2 } from "lucide-react";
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
  is_active: boolean;
  created_at: string;
}

interface Application {
  id: string;
  candidate_id: string;
  status: string;
  created_at: string;
  profiles?: { full_name: string; email: string } | null;
}

const emptyJob = { title: "", company: "", location: "", description: "", requirements: "", salary_range: "", job_type: "Full-time", priority: 1 };

const RecruiterDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyJob);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchJobs(); }, []);

  const fetchJobs = async () => {
    if (!user) return;
    const { data } = await supabase
      .from("jobs")
      .select("*")
      .eq("recruiter_id", user.id)
      .order("created_at", { ascending: false });
    if (data) setJobs(data);
    setLoading(false);
  };

  const fetchApplications = async (jobId: string) => {
    setSelectedJob(jobId);
    const { data } = await supabase
      .from("job_applications")
      .select("*")
      .eq("job_id", jobId)
      .order("created_at", { ascending: false });
    if (data) setApplications(data);
  };

  const createJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const { error } = await supabase.from("jobs").insert({
      ...form,
      salary_range: form.salary_range || null,
      recruiter_id: user.id,
    });
    if (error) {
      toast.error("Failed to create job");
    } else {
      toast.success("Job posted!");
      setForm(emptyJob);
      setShowForm(false);
      fetchJobs();
    }
  };

  const deleteJob = async (id: string) => {
    const { error } = await supabase.from("jobs").delete().eq("id", id);
    if (error) toast.error("Failed to delete");
    else { toast.success("Job deleted"); fetchJobs(); if (selectedJob === id) setSelectedJob(null); }
  };

  const updateApplicationStatus = async (appId: string, status: string) => {
    const { error } = await supabase.from("job_applications").update({ status }).eq("id", appId);
    if (error) toast.error("Failed to update");
    else {
      toast.success(`Application ${status}`);
      if (selectedJob) fetchApplications(selectedJob);
    }
  };

  const inputClass = "w-full rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">My Job Postings</h1>
          <p className="mt-1 text-muted-foreground">Manage your listings and review applicants</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          {showForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showForm ? "Cancel" : "Post Job"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={createJob} className="rounded-xl border border-border bg-card p-6 mb-8 space-y-4" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Job Title *</label>
              <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClass} placeholder="Senior Frontend Developer" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Company *</label>
              <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputClass} placeholder="Acme Corp" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Location</label>
              <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputClass} placeholder="Remote / New York" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Salary Range</label>
              <input value={form.salary_range} onChange={(e) => setForm({ ...form, salary_range: e.target.value })} className={inputClass} placeholder="$80k - $120k" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Job Type</label>
              <select value={form.job_type} onChange={(e) => setForm({ ...form, job_type: e.target.value })} className={inputClass}>
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Priority (1-5)</label>
              <input type="number" min={1} max={5} value={form.priority} onChange={(e) => setForm({ ...form, priority: parseInt(e.target.value) || 1 })} className={inputClass} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Description</label>
            <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputClass} placeholder="Describe the role..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Requirements</label>
            <textarea rows={3} value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} className={inputClass} placeholder="List key requirements..." />
          </div>
          <button type="submit" className="rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90" style={{ boxShadow: "var(--shadow-glow)" }}>
            Publish Job
          </button>
        </form>
      )}

      {loading ? (
        <div className="text-center text-muted-foreground py-12">Loading...</div>
      ) : jobs.length === 0 ? (
        <div className="text-center text-muted-foreground py-12">No jobs posted yet. Click "Post Job" to create one.</div>
      ) : (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <div key={job.id} className="rounded-xl border border-border bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">{job.company} · {job.location || "Remote"} · {job.job_type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => fetchApplications(job.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                  >
                    <Users className="h-3.5 w-3.5" /> Applicants
                  </button>
                  <button onClick={() => deleteJob(job.id)} className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-destructive hover:border-destructive transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {selectedJob === job.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Applications ({applications.length})</h4>
                  {applications.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No applications yet</p>
                  ) : (
                    <div className="space-y-2">
                      {applications.map((app) => (
                        <div key={app.id} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
                          <div>
                            <p className="text-sm text-foreground">Candidate ID: {app.candidate_id.slice(0, 8)}...</p>
                            <p className="text-xs text-muted-foreground">Applied {new Date(app.created_at).toLocaleDateString()}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
                              app.status === "accepted" ? "bg-green-500/10 text-green-400" :
                              app.status === "rejected" ? "bg-red-500/10 text-red-400" :
                              "bg-primary/10 text-primary"
                            }`}>
                              {app.status}
                            </span>
                            {app.status === "pending" && (
                              <>
                                <button onClick={() => updateApplicationStatus(app.id, "accepted")} className="rounded px-2 py-1 text-xs font-medium bg-green-500/10 text-green-400 hover:bg-green-500/20">Accept</button>
                                <button onClick={() => updateApplicationStatus(app.id, "rejected")} className="rounded px-2 py-1 text-xs font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20">Reject</button>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;
