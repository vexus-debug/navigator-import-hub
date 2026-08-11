import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

type Stage = { id: string; name: string; stage_order: number };
type Staff = { id: string; full_name: string; seniority_level: string | null };
type Case = { id: string; case_number: string; patient_name: string; work_type_name: string | null };
type Row = {
  id: string;
  case_id: string;
  stage_id: string;
  technician_id: string | null;
  technician_grade: string | null;
  status: string;
  amount_earned: number;
  completed_at: string | null;
};

const fmt = (v: number) => `₦${Number(v || 0).toLocaleString()}`;

export default function LdProductionPage() {
  const [stages, setStages] = useState<Stage[]>([]);
  const [staff, setStaff] = useState<Staff[]>([]);
  const [cases, setCases] = useState<Case[]>([]);
  const [rows, setRows] = useState<Row[]>([]);
  const [selectedCase, setSelectedCase] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [s, st, c, p] = await Promise.all([
      supabase.from("ld_production_stages").select("*").order("stage_order"),
      supabase.from("ld_staff").select("id,full_name,seniority_level").eq("status", "active"),
      supabase.from("ld_cases").select("id,case_number,patient_name,work_type_name").order("created_at", { ascending: false }).limit(200),
      supabase.from("ld_case_production").select("*"),
    ]);
    setStages((s.data as any) || []);
    setStaff((st.data as any) || []);
    setCases((c.data as any) || []);
    setRows((p.data as any) || []);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const caseRows = useMemo(
    () => rows.filter((r) => r.case_id === selectedCase),
    [rows, selectedCase]
  );

  const ensureRow = async (stageId: string): Promise<Row | null> => {
    const existing = caseRows.find((r) => r.stage_id === stageId);
    if (existing) return existing;
    const { data, error } = await supabase
      .from("ld_case_production")
      .insert({ case_id: selectedCase, stage_id: stageId, status: "pending" })
      .select()
      .single();
    if (error) { toast.error(error.message); return null; }
    setRows((prev) => [...prev, data as any]);
    return data as any;
  };

  const setTech = async (stageId: string, technicianId: string) => {
    const row = await ensureRow(stageId);
    if (!row) return;
    const { data, error } = await supabase
      .from("ld_case_production")
      .update({ technician_id: technicianId || null })
      .eq("id", row.id)
      .select()
      .single();
    if (error) return toast.error(error.message);
    setRows((prev) => prev.map((r) => (r.id === row.id ? (data as any) : r)));
  };

  const complete = async (stageId: string) => {
    const row = await ensureRow(stageId);
    if (!row) return;
    if (!row.technician_id) return toast.error("Assign a technician first");
    const { data, error } = await supabase
      .from("ld_case_production")
      .update({ status: "completed" })
      .eq("id", row.id)
      .select()
      .single();
    if (error) return toast.error(error.message);
    setRows((prev) => prev.map((r) => (r.id === row.id ? (data as any) : r)));
    toast.success(`Stage completed. Earned ${fmt((data as any).amount_earned)}`);
  };

  const reopen = async (rowId: string) => {
    const { data, error } = await supabase
      .from("ld_case_production")
      .update({ status: "pending" })
      .eq("id", rowId)
      .select()
      .single();
    if (error) return toast.error(error.message);
    setRows((prev) => prev.map((r) => (r.id === rowId ? (data as any) : r)));
  };

  const selectedCaseInfo = cases.find((c) => c.id === selectedCase);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Production Workflow</h1>
        <p className="text-muted-foreground">Track each stage, assign technicians, and auto-calculate earnings.</p>
      </div>

      <Card>
        <CardHeader><CardTitle>Select case</CardTitle></CardHeader>
        <CardContent>
          <Select value={selectedCase} onValueChange={setSelectedCase}>
            <SelectTrigger className="max-w-xl"><SelectValue placeholder="Pick a case…" /></SelectTrigger>
            <SelectContent>
              {cases.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.case_number} — {c.patient_name} {c.work_type_name ? `(${c.work_type_name})` : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedCase && (
        <Card>
          <CardHeader>
            <CardTitle>
              Stages — {selectedCaseInfo?.case_number} {selectedCaseInfo?.patient_name}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stages.map((stage) => {
              const row = caseRows.find((r) => r.stage_id === stage.id);
              const tech = row?.technician_id
                ? staff.find((s) => s.id === row.technician_id)
                : undefined;
              const done = row?.status === "completed";
              return (
                <div key={stage.id} className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
                  <div className="min-w-40">
                    <div className="font-semibold">{stage.stage_order}. {stage.name}</div>
                    <Badge variant={done ? "default" : "secondary"}>{row?.status ?? "pending"}</Badge>
                  </div>
                  <div className="flex-1 min-w-56">
                    <Select
                      value={row?.technician_id ?? ""}
                      onValueChange={(v) => setTech(stage.id, v)}
                      disabled={done}
                    >
                      <SelectTrigger><SelectValue placeholder="Assign technician…" /></SelectTrigger>
                      <SelectContent>
                        {staff.map((s) => (
                          <SelectItem key={s.id} value={s.id}>
                            {s.full_name} ({s.seniority_level ?? "Junior"})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="min-w-32 text-sm text-muted-foreground">
                    {done ? (
                      <>
                        <div>Earned: <span className="font-semibold text-foreground">{fmt(row!.amount_earned)}</span></div>
                        <div>{row!.completed_at ? new Date(row!.completed_at).toLocaleDateString() : ""}</div>
                        <div>{tech?.full_name} ({row!.technician_grade})</div>
                      </>
                    ) : (
                      <span>Not completed</span>
                    )}
                  </div>
                  {done ? (
                    <Button variant="outline" onClick={() => reopen(row!.id)}>Reopen</Button>
                  ) : (
                    <Button onClick={() => complete(stage.id)}>Mark completed</Button>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {loading && <p className="text-sm text-muted-foreground">Loading…</p>}
    </div>
  );
}
