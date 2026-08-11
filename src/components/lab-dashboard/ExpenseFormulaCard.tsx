import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Receipt, Pencil, Save, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export const DEFAULT_EXPENSE_FORMULA = `Expense allocation used when calculating staff payment per work done:

1. Material — 30%
2. Logistics — 20%
3. Equipment — 20%
4. Salary — within 20%
5. Bonuses — 5% of total income, shared according to grade levels of staff`;

export function ExpenseFormulaCard({ canEdit }: { canEdit: boolean }) {
  const [text, setText] = useState<string>(DEFAULT_EXPENSE_FORMULA);
  const [rowId, setRowId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string>("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("ld_settings")
        .select("id, expense_formula" as any)
        .limit(1)
        .maybeSingle();
      if (data) {
        setRowId((data as any).id);
        if ((data as any).expense_formula) setText((data as any).expense_formula);
      }
    })();
  }, []);

  const startEdit = () => { setDraft(text); setEditing(true); };
  const save = async () => {
    setSaving(true);
    let error;
    if (rowId) {
      ({ error } = await supabase.from("ld_settings").update({ expense_formula: draft } as any).eq("id", rowId));
    } else {
      const res = await supabase.from("ld_settings").insert({ expense_formula: draft } as any).select("id").single();
      error = res.error;
      if (res.data) setRowId(res.data.id);
    }
    setSaving(false);
    if (error) { toast({ title: "Save failed", description: error.message, variant: "destructive" }); return; }
    setText(draft);
    setEditing(false);
    toast({ title: "Expense formula updated" });
  };
  const reset = () => setDraft(DEFAULT_EXPENSE_FORMULA);

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <Receipt className="h-4 w-4" /> Expense Allocation Formula
        </CardTitle>
        {canEdit && !editing && (
          <Button variant="outline" size="sm" onClick={startEdit}>
            <Pencil className="h-4 w-4 mr-1" /> Edit
          </Button>
        )}
        {canEdit && editing && (
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={reset}>Reset</Button>
            <Button variant="ghost" size="sm" onClick={() => setEditing(false)}>
              <X className="h-4 w-4 mr-1" /> Cancel
            </Button>
            <Button size="sm" onClick={save} disabled={saving}>
              <Save className="h-4 w-4 mr-1" /> {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        {editing ? (
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={14}
            className="font-mono text-xs"
          />
        ) : (
          <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans text-foreground">
            {text}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}
