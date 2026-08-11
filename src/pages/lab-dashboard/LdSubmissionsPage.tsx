import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { formatDistanceToNow } from "date-fns";
import { Inbox, Search, Filter, Clock, CheckCircle2, XCircle, ChevronRight, ImageIcon } from "lucide-react";
import { toast } from "sonner";

type Submission = {
  id: string;
  clinic_name: string;
  contact_person: string;
  phone: string;
  email: string | null;
  patient_name: string;
  work_type: string;
  shade: string | null;
  tooth_number: string | null;
  due_date: string | null;
  status: string;
  image_urls: string[] | null;
  created_at: string;
};

const STATUS = ["all", "pending", "reviewed", "converted", "rejected"] as const;

export default function LdSubmissionsPage() {
  const [rows, setRows] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<(typeof STATUS)[number]>("all");

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("public_case_submissions")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setRows((data as Submission[]) || []);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  const filtered = rows.filter((r) => {
    if (status !== "all" && r.status !== status) return false;
    if (!q) return true;
    const t = q.toLowerCase();
    return [r.clinic_name, r.contact_person, r.patient_name, r.work_type, r.phone]
      .some((v) => v?.toLowerCase().includes(t));
  });

  const counts = STATUS.reduce((acc, s) => {
    acc[s] = s === "all" ? rows.length : rows.filter((r) => r.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Inbox className="h-4 w-4" />
            Portal submissions
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold mt-1">Case Submissions</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Cases submitted by clinicians through the public website.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
        {STATUS.map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`text-left p-4 rounded-xl border transition ${
              status === s ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
            }`}
          >
            <div className="text-2xl font-semibold">{counts[s] ?? 0}</div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground mt-1">
              {s === "all" ? "Total" : s}
            </div>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search clinic, contact, patient…"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <button onClick={load} className="h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
          Refresh
        </button>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-muted-foreground">Loading submissions…</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            <Inbox className="h-10 w-10 mx-auto mb-3 opacity-40" />
            No submissions match your filters.
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {filtered.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/lab-dashboard/submissions/${r.id}`}
                  className="flex items-center gap-4 p-4 hover:bg-muted/50 transition"
                >
                  <StatusPill status={r.status} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium truncate">{r.clinic_name}</span>
                      <span className="text-muted-foreground text-sm">· {r.contact_person}</span>
                    </div>
                    <div className="text-sm text-muted-foreground truncate mt-0.5">
                      {r.patient_name} · {r.work_type}
                      {r.shade && ` · shade ${r.shade}`}
                      {r.tooth_number && ` · #${r.tooth_number}`}
                    </div>
                  </div>
                  {r.image_urls && r.image_urls.length > 0 && (
                    <div className="hidden sm:flex items-center gap-1 text-xs text-muted-foreground">
                      <ImageIcon className="h-3.5 w-3.5" />
                      {r.image_urls.length}
                    </div>
                  )}
                  <div className="hidden md:block text-xs text-muted-foreground text-right w-32">
                    <Clock className="inline h-3 w-3 mr-1" />
                    {formatDistanceToNow(new Date(r.created_at), { addSuffix: true })}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, { bg: string; text: string; icon: any }> = {
    pending: { bg: "bg-amber-100 dark:bg-amber-950/40", text: "text-amber-700 dark:text-amber-400", icon: Clock },
    reviewed: { bg: "bg-blue-100 dark:bg-blue-950/40", text: "text-blue-700 dark:text-blue-400", icon: Filter },
    converted: { bg: "bg-emerald-100 dark:bg-emerald-950/40", text: "text-emerald-700 dark:text-emerald-400", icon: CheckCircle2 },
    rejected: { bg: "bg-rose-100 dark:bg-rose-950/40", text: "text-rose-700 dark:text-rose-400", icon: XCircle },
  };
  const cfg = map[status] || map.pending;
  const Icon = cfg.icon;
  return (
    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${cfg.bg} ${cfg.text} shrink-0`}>
      <Icon className="h-4 w-4" />
    </div>
  );
}
