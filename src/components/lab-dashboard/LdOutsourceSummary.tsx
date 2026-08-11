import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { BarChart3 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";

const fmt = (v: number) => `₦${(v || 0).toLocaleString()}`;

export function LdOutsourceSummary() {
  const [month, setMonth] = useState(format(new Date(), "yyyy-MM"));

  const { mStart, mEnd, yStart, yEnd, monthLabel, yearLabel } = useMemo(() => {
    const [y, m] = month.split("-").map(Number);
    const ms = new Date(y, m - 1, 1);
    const me = new Date(y, m, 1);
    const ys = new Date(y, 0, 1);
    const ye = new Date(y + 1, 0, 1);
    return {
      mStart: format(ms, "yyyy-MM-dd"),
      mEnd: format(me, "yyyy-MM-dd"),
      yStart: format(ys, "yyyy-MM-dd"),
      yEnd: format(ye, "yyyy-MM-dd"),
      monthLabel: format(ms, "MMMM yyyy"),
      yearLabel: String(y),
    };
  }, [month]);

  const caseValue = (c: any) =>
    Math.max((Number(c.tooth_number) || 1) * (Number(c.lab_fee) || 0) - (Number(c.discount) || 0), 0);

  const { data: yearCases = [], isLoading: l1 } = useQuery({
    queryKey: ["ld_outsource_cases", yStart, yEnd],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ld_cases")
        .select("id, work_type_name, tooth_number, lab_fee, discount, external_lab_id, received_date, created_at, ld_external_labs:external_lab_id(name)")
        .not("external_lab_id", "is", null)
        .gte("received_date", yStart)
        .lt("received_date", yEnd);
      if (error) throw error;
      return (data || []) as any[];
    },
  });

  const { data: yearPayments = [], isLoading: l2 } = useQuery({
    queryKey: ["ld_outsource_payments", yStart, yEnd],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ld_external_lab_payments")
        .select("amount, external_lab_id, payment_date")
        .gte("payment_date", yStart)
        .lt("payment_date", yEnd);
      if (error) throw error;
      return (data || []) as any[];
    },
  });

  const isLoading = l1 || l2;

  const grouped = useMemo(() => {
    const labs = new Map<string, { name: string; monthCases: any[]; yearCases: any[]; monthPaid: number; yearPaid: number }>();
    for (const c of yearCases) {
      const id = c.external_lab_id;
      const name = (c as any).ld_external_labs?.name || "Unknown Lab";
      if (!labs.has(id)) labs.set(id, { name, monthCases: [], yearCases: [], monthPaid: 0, yearPaid: 0 });
      const entry = labs.get(id)!;
      entry.yearCases.push(c);
      if (c.received_date >= mStart && c.received_date < mEnd) entry.monthCases.push(c);
    }
    for (const p of yearPayments) {
      const id = p.external_lab_id;
      if (!labs.has(id)) labs.set(id, { name: "Unknown Lab", monthCases: [], yearCases: [], monthPaid: 0, yearPaid: 0 });
      const entry = labs.get(id)!;
      const amt = Number(p.amount) || 0;
      entry.yearPaid += amt;
      if (p.payment_date >= mStart && p.payment_date < mEnd) entry.monthPaid += amt;
    }
    return Array.from(labs.values())
      .map((l) => {
        const monthValue = l.monthCases.reduce((s, c) => s + caseValue(c), 0);
        const yearValue = l.yearCases.reduce((s, c) => s + caseValue(c), 0);
        const monthUnits = l.monthCases.reduce((s, c) => s + (Number(c.tooth_number) || 1), 0);
        const yearUnits = l.yearCases.reduce((s, c) => s + (Number(c.tooth_number) || 1), 0);
        const wtMap = new Map<string, { cases: number; units: number }>();
        for (const c of l.monthCases) {
          const wt = c.work_type_name || "Unspecified";
          const cur = wtMap.get(wt) || { cases: 0, units: 0 };
          cur.cases += 1;
          cur.units += Number(c.tooth_number) || 1;
          wtMap.set(wt, cur);
        }
        return {
          name: l.name,
          monthCases: l.monthCases.length,
          monthUnits,
          monthValue,
          monthPaid: l.monthPaid,
          yearCases: l.yearCases.length,
          yearUnits,
          yearValue,
          yearPaid: l.yearPaid,
          balance: Math.max(yearValue - l.yearPaid, 0),
          rows: Array.from(wtMap.entries()).map(([wt, v]) => ({ wt, ...v })).sort((a, b) => b.units - a.units),
        };
      })
      .sort((a, b) => b.yearValue - a.yearValue);
  }, [yearCases, yearPayments, mStart, mEnd]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
        <CardTitle className="text-base flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-primary" />
          Periodic Outsource Summary <span className="text-muted-foreground font-normal">— {monthLabel}</span>
        </CardTitle>
        <div className="flex items-center gap-2">
          <Label htmlFor="ld-period-month" className="text-xs text-muted-foreground">Month</Label>
          <Input
            id="ld-period-month"
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="h-8 w-40"
          />
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading...</p>
        ) : grouped.length === 0 ? (
          <p className="text-sm text-muted-foreground">No cases outsourced in {yearLabel}.</p>
        ) : (
          <div className="space-y-4">
            {grouped.map((g) => (
              <div key={g.name} className="border rounded-lg p-3 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="font-medium">{g.name}</div>
                  <div className="flex gap-2">
                    <Badge variant="outline">{g.monthCases} cases</Badge>
                    <Badge>{g.monthUnits} units</Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-md bg-muted/40 p-2">
                    <p className="text-[10px] uppercase text-muted-foreground">{monthLabel}</p>
                    <p className="text-sm font-semibold">{fmt(g.monthValue)}</p>
                    <p className="text-[11px] text-muted-foreground">{g.monthCases} cases · {g.monthUnits} units</p>
                  </div>
                  <div className="rounded-md bg-muted/40 p-2">
                    <p className="text-[10px] uppercase text-muted-foreground">Paid ({monthLabel})</p>
                    <p className="text-sm font-semibold text-emerald-600">{fmt(g.monthPaid)}</p>
                    <p className="text-[11px] text-muted-foreground">Bal: {fmt(Math.max(g.monthValue - g.monthPaid, 0))}</p>
                  </div>
                  <div className="rounded-md bg-muted/40 p-2">
                    <p className="text-[10px] uppercase text-muted-foreground">Fiscal Year {yearLabel}</p>
                    <p className="text-sm font-semibold">{fmt(g.yearValue)}</p>
                    <p className="text-[11px] text-muted-foreground">{g.yearCases} cases · {g.yearUnits} units</p>
                  </div>
                  <div className="rounded-md bg-muted/40 p-2">
                    <p className="text-[10px] uppercase text-muted-foreground">Paid (FY {yearLabel})</p>
                    <p className="text-sm font-semibold text-emerald-600">{fmt(g.yearPaid)}</p>
                    <p className={`text-[11px] font-medium ${g.balance > 0 ? "text-destructive" : "text-emerald-600"}`}>
                      Bal: {fmt(g.balance)}
                    </p>
                  </div>
                </div>

                {g.rows.length > 0 && (
                  <div className="grid sm:grid-cols-2 gap-2 pt-1">
                    {g.rows.map((r) => (
                      <div key={r.wt} className="flex items-center justify-between text-sm bg-muted/30 rounded px-2 py-1">
                        <span className="truncate">{r.wt}</span>
                        <span className="text-muted-foreground whitespace-nowrap ml-2">
                          {r.cases} {r.cases === 1 ? "case" : "cases"} · {r.units} units
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
