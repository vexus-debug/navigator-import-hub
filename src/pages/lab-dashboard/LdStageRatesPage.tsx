import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type Stage = { id: string; name: string; stage_order: number };
type Rate = { id: string; stage_id: string; grade: string; rate: number };

const GRADES = ["Junior", "Mid", "Senior"] as const;

export default function LdStageRatesPage() {
  const [stages, setStages] = useState<Stage[]>([]);
  const [rates, setRates] = useState<Rate[]>([]);
  const [edits, setEdits] = useState<Record<string, string>>({});

  const load = async () => {
    const [s, r] = await Promise.all([
      supabase.from("ld_production_stages").select("*").order("stage_order"),
      supabase.from("ld_stage_rates").select("*"),
    ]);
    setStages((s.data as any) || []);
    setRates((r.data as any) || []);
  };
  useEffect(() => { load(); }, []);

  const rateFor = (stageId: string, grade: string) =>
    rates.find((x) => x.stage_id === stageId && x.grade === grade);

  const save = async (stageId: string, grade: string) => {
    const key = `${stageId}:${grade}`;
    const val = Number(edits[key] ?? rateFor(stageId, grade)?.rate ?? 0);
    const existing = rateFor(stageId, grade);
    if (existing) {
      const { error } = await supabase.from("ld_stage_rates").update({ rate: val }).eq("id", existing.id);
      if (error) return toast.error(error.message);
    } else {
      const { error } = await supabase.from("ld_stage_rates").insert({ stage_id: stageId, grade, rate: val });
      if (error) return toast.error(error.message);
    }
    toast.success("Saved");
    load();
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Stage Rates by Grade</h1>
        <p className="text-muted-foreground">Piece-rate paid to a technician for completing each stage.</p>
      </div>
      <Card>
        <CardHeader><CardTitle>Rates (₦)</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Stage</th>
                  {GRADES.map((g) => <th key={g} className="text-left p-2">{g}</th>)}
                </tr>
              </thead>
              <tbody>
                {stages.map((s) => (
                  <tr key={s.id} className="border-b">
                    <td className="p-2 font-medium">{s.name}</td>
                    {GRADES.map((g) => {
                      const key = `${s.id}:${g}`;
                      const current = rateFor(s.id, g)?.rate ?? 0;
                      return (
                        <td key={g} className="p-2">
                          <div className="flex gap-2">
                            <Input
                              type="number"
                              className="w-28"
                              value={edits[key] ?? current}
                              onChange={(e) => setEdits((p) => ({ ...p, [key]: e.target.value }))}
                            />
                            <Button size="sm" onClick={() => save(s.id, g)}>Save</Button>
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
