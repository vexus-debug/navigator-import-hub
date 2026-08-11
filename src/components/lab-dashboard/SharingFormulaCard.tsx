import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { FileText, Pencil, Save, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

export const DEFAULT_SHARING_FORMULA = `The sharing formula is shared according to stages of work.

1. Wax Pattern: ₦600 – ₦1000 per unit (depending on grade level of staff)
2. Metal Trimming: ₦600 – ₦1000 per unit (depending on grade level)
3. Porcelain Building: ₦1500 – ₦2000 per unit (depending on grade level)
4. Denture: 20% of the total cost
5. Orthodontic Appliance: 20% of the total cost

Grade levels of staff:
- OL: ₦600 / ₦1500
- SL: ₦700 / ₦1500
- PL: ₦800 / ₦1600
- CL: ₦900 / ₦1700
- AL: ₦1000 / ₦2000

Repeat attracts a fine of 25%.`;

export function SharingFormulaCard({ canEdit }: { canEdit: boolean }) {
  const [text, setText] = useState<string>(DEFAULT_SHARING_FORMULA);
  const [rowId, setRowId] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<string>("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("ld_settings")
        .select("id, sharing_formula")
        .limit(1)
        .maybeSingle();
      if (data) {
        setRowId(data.id);
        if ((data as any).sharing_formula) setText((data as any).sharing_formula);
      }
    })();
  }, []);

  const startEdit = () => { setDraft(text); setEditing(true); };
  const save = async () => {
    setSaving(true);
    let error;
    if (rowId) {
      ({ error } = await supabase.from("ld_settings").update({ sharing_formula: draft } as any).eq("id", rowId));
    } else {
      const res = await supabase.from("ld_settings").insert({ sharing_formula: draft } as any).select("id").single();
      error = res.error;
      if (res.data) setRowId(res.data.id);
    }
    setSaving(false);
    if (error) { toast({ title: "Save failed", description: error.message, variant: "destructive" }); return; }
    setText(draft);
    setEditing(false);
    toast({ title: "Sharing formula updated" });
  };
  const reset = () => setDraft(DEFAULT_SHARING_FORMULA);

  return (
    <Card>
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <FileText className="h-4 w-4" /> Sharing Formula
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
            rows={18}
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
