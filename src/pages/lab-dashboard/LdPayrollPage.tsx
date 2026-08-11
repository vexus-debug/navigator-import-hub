import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";

type Row = {
  id: string;
  case_id: string;
  stage_id: string;
  technician_id: string | null;
  technician_grade: string | null;
  status: string;
  amount_earned: number;
  completed_at: string | null;
  stage: { name: string } | null;
  technician: { full_name: string; user_id?: string | null; email?: string | null } | null;
  case: { case_number: string; patient_name: string } | null;
};

const fmt = (v: number) => `₦${Number(v || 0).toLocaleString()}`;

export default function LdPayrollPage() {
  const { roles, user } = useAuth();
  const canSeeAll = roles.includes("admin") || roles.includes("lab_director");

  const [rows, setRows] = useState<Row[]>([]);
  const today = new Date();
  const firstOfMonth = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().slice(0, 10);
  const [from, setFrom] = useState(firstOfMonth);
  const [to, setTo] = useState(new Date().toISOString().slice(0, 10));

  useEffect(() => {
    (async () => {
      const { data, error } = await supabase
        .from("ld_case_production")
        .select(`
          id, case_id, stage_id, technician_id, technician_grade, status, amount_earned, completed_at,
          stage:ld_production_stages(name),
          technician:ld_staff(full_name, user_id, email),
          case:ld_cases(case_number, patient_name)
        `)
        .eq("status", "completed")
        .gte("completed_at", `${from}T00:00:00`)
        .lte("completed_at", `${to}T23:59:59`)
        .order("completed_at", { ascending: false });
      if (!error) setRows((data as any) || []);
    })();
  }, [from, to]);

  // Non-privileged users see only their own rows
  const visibleRows = useMemo(() => {
    if (canSeeAll) return rows;
    return rows.filter((r) => {
      const t = r.technician;
      if (!t) return false;
      if (t.user_id && user?.id && t.user_id === user.id) return true;
      if (t.email && user?.email && t.email.toLowerCase() === user.email.toLowerCase()) return true;
      return false;
    });
  }, [rows, canSeeAll, user?.id, user?.email]);

  const byTech = useMemo(() => {
    const map = new Map<string, { name: string; total: number; count: number; items: Row[] }>();
    for (const r of visibleRows) {
      const key = r.technician_id ?? "unassigned";
      const name = r.technician?.full_name ?? "Unassigned";
      const cur = map.get(key) ?? { name, total: 0, count: 0, items: [] };
      cur.total += Number(r.amount_earned);
      cur.count += 1;
      cur.items.push(r);
      map.set(key, cur);
    }
    return Array.from(map.values()).sort((a, b) => b.total - a.total);
  }, [visibleRows]);

  const grandTotal = byTech.reduce((s, t) => s + t.total, 0);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Payroll — Piece-Rate Earnings</h1>
        <p className="text-muted-foreground">
          {canSeeAll
            ? "Auto-calculated from completed production stages."
            : "Your completed production stages and earnings."}
        </p>
      </div>

      <Card>
        <CardHeader><CardTitle>Period</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-4 items-center">
          <label className="text-sm">From <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="w-40 mt-1" /></label>
          <label className="text-sm">To <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="w-40 mt-1" /></label>
          <div className="ml-auto text-right">
            <div className="text-xs text-muted-foreground">{canSeeAll ? "Grand total" : "Your total"}</div>
            <div className="text-2xl font-bold">{fmt(grandTotal)}</div>
          </div>
        </CardContent>
      </Card>

      {byTech.map((t) => (
        <Card key={t.name}>
          <CardHeader className="flex-row justify-between items-center flex">
            <CardTitle>{t.name}</CardTitle>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">{t.count} stages</div>
              <div className="text-xl font-bold">{fmt(t.total)}</div>
            </div>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="p-2">Date</th>
                  <th className="p-2">Case</th>
                  <th className="p-2">Patient</th>
                  <th className="p-2">Stage</th>
                  <th className="p-2">Grade</th>
                  <th className="p-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {t.items.map((r) => (
                  <tr key={r.id} className="border-b">
                    <td className="p-2">{r.completed_at ? new Date(r.completed_at).toLocaleDateString() : ""}</td>
                    <td className="p-2">{r.case?.case_number}</td>
                    <td className="p-2">{r.case?.patient_name}</td>
                    <td className="p-2">{r.stage?.name}</td>
                    <td className="p-2">{r.technician_grade}</td>
                    <td className="p-2 text-right">{fmt(Number(r.amount_earned))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      ))}

      {visibleRows.length === 0 && <p className="text-sm text-muted-foreground">No completed stages in this period.</p>}
    </div>
  );
}
