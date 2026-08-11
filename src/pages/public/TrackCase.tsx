import { useState, type FormEvent } from "react";
import { Loader2, Search, CheckCircle2, Circle, Truck, Package, Wrench, ShieldCheck, Inbox } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Stage = { key: string; label: string; state: "done" | "current" | "pending" };
type TrackResult = {
  case_number: string;
  tracking_code: string | null;
  patient_name: string | null;
  work_type: string | null;
  shade: string | null;
  selected_teeth: string | null;
  received_date: string | null;
  due_date: string | null;
  started_date: string | null;
  completed_date: string | null;
  delivered_date: string | null;
  qc_passed_at: string | null;
  tracking_number: string | null;
  courier_name: string | null;
  current_stage: string;
  current_label: string;
  timeline: Stage[];
};

const STAGE_ICONS: Record<string, any> = {
  received: Inbox,
  in_progress: Wrench,
  qc: ShieldCheck,
  ready: Package,
  dispatched: Truck,
};

export default function TrackCase() {
  const [caseNumber, setCaseNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackResult | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const q = caseNumber.trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data, error } = await supabase.functions.invoke("track-case", {
        body: { tracking_code: q, case_number: q },
      });
      if (error) throw new Error(error.message);
      if (!data?.success) throw new Error(data?.error || "Case not found");
      setResult(data.case as TrackResult);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-10 md:py-14">
      <div className="mb-8">
        <div className="text-[11px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))] mb-2">
          Client Portal
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Track Your Case</h1>
        <p className="mt-2 text-[hsl(var(--idls-slate))]">
          Enter your tracking number or case number to see the current production stage.
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row gap-3 p-4 md:p-5 rounded-2xl bg-white border border-[hsl(var(--idls-line))] shadow-sm"
      >
        <input
          type="text"
          value={caseNumber}
          onChange={(e) => setCaseNumber(e.target.value)}
          placeholder="e.g. TRK7K3PQMX2 or 1042"
          className="flex-1 h-12 px-4 rounded-xl border border-[hsl(var(--idls-line))] bg-[hsl(var(--idls-bone))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--idls-saffron))]"
          autoFocus
        />
        <button
          type="submit"
          disabled={loading || !caseNumber.trim()}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-[hsl(var(--idls-charcoal))] text-white font-medium hover:bg-black transition disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          Track
        </button>
      </form>

      {error && (
        <div className="mt-6 p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
          {error}
        </div>
      )}

      {result && (
        <div className="mt-8 space-y-6">
          <div className="p-5 md:p-6 rounded-2xl bg-white border border-[hsl(var(--idls-line))] shadow-sm">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="text-[11px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">
                  {result.tracking_code ? `${result.tracking_code} · ` : ""}Case #{result.case_number}
                </div>
                <div className="mt-1 text-xl font-semibold">
                  {result.patient_name || "—"}
                </div>
                <div className="text-sm text-[hsl(var(--idls-slate))]">
                  {result.work_type || "—"}
                  {result.selected_teeth ? ` · #${result.selected_teeth}` : ""}
                  {result.shade ? ` · Shade ${result.shade}` : ""}
                </div>
              </div>
              <div className="inline-flex items-center gap-2 h-9 px-3 rounded-full bg-[hsl(var(--idls-saffron-soft))] text-[hsl(var(--idls-charcoal))] text-sm font-medium">
                <span className="h-2 w-2 rounded-full bg-[hsl(var(--idls-green))]" />
                {result.current_label}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <Meta label="Received" value={fmt(result.received_date)} />
              <Meta label="Due" value={fmt(result.due_date)} />
              <Meta label="Completed" value={fmt(result.completed_date)} />
              <Meta label="Dispatched" value={fmt(result.delivered_date)} />
            </div>

            {result.tracking_number && (
              <div className="mt-4 text-xs text-[hsl(var(--idls-slate))]">
                Courier: <span className="text-[hsl(var(--idls-charcoal))] font-medium">{result.courier_name || "—"}</span>
                {" · "}Tracking: <span className="text-[hsl(var(--idls-charcoal))] font-medium">{result.tracking_number}</span>
              </div>
            )}
          </div>

          <ol className="relative pl-4 md:pl-6">
            <div className="absolute left-[13px] md:left-[19px] top-2 bottom-2 w-px bg-[hsl(var(--idls-line))]" />
            {result.timeline.map((s) => {
              const Icon = STAGE_ICONS[s.key] || Circle;
              const done = s.state === "done";
              const current = s.state === "current";
              return (
                <li key={s.key} className="relative pl-8 md:pl-10 py-3">
                  <div
                    className={`absolute left-0 top-3 h-7 w-7 md:h-9 md:w-9 rounded-full grid place-items-center border-2 ${
                      done
                        ? "bg-[hsl(var(--idls-green))] border-[hsl(var(--idls-green))] text-white"
                        : current
                        ? "bg-white border-[hsl(var(--idls-saffron))] text-[hsl(var(--idls-charcoal))] ring-4 ring-[hsl(var(--idls-saffron-soft))]"
                        : "bg-white border-[hsl(var(--idls-line))] text-[hsl(var(--idls-slate))]"
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-4 w-4 md:h-5 md:w-5" /> : <Icon className="h-4 w-4 md:h-5 md:w-5" />}
                  </div>
                  <div className={`text-sm md:text-base font-medium ${current ? "text-[hsl(var(--idls-charcoal))]" : done ? "text-[hsl(var(--idls-charcoal))]" : "text-[hsl(var(--idls-slate))]"}`}>
                    {s.label}
                  </div>
                  <div className="text-xs text-[hsl(var(--idls-slate))]">
                    {s.state === "done" ? "Completed" : s.state === "current" ? "In progress" : "Pending"}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 rounded-xl bg-[hsl(var(--idls-bone))]">
      <div className="text-[10px] uppercase tracking-[0.2em] text-[hsl(var(--idls-slate))]">{label}</div>
      <div className="mt-0.5 text-sm font-medium text-[hsl(var(--idls-charcoal))]">{value}</div>
    </div>
  );
}

function fmt(d: string | null) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return d;
  }
}