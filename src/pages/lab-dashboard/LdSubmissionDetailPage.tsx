import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { format } from "date-fns";
import { ArrowLeft, Phone, Mail, Building2, User, Calendar, FileText, Image as ImageIcon, MessageCircle, CheckCircle2, XCircle, Loader2, Trash2 } from "lucide-react";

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
  notes: string | null;
  image_urls: string[] | null;
  status: string;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
};

const TR_WHATSAPP = "2348063963238";

export default function LdSubmissionDetailPage() {
  const { submissionId } = useParams<{ submissionId: string }>();
  const nav = useNavigate();
  const [row, setRow] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  async function load() {
    if (!submissionId) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("public_case_submissions")
      .select("*")
      .eq("id", submissionId)
      .maybeSingle();
    if (error) toast.error(error.message);
    setRow((data as Submission) || null);
    // history: pull all rows from same clinic/phone as history
    if (data) {
      const { data: hist } = await supabase
        .from("public_case_submissions")
        .select("id, patient_name, work_type, status, created_at")
        .eq("clinic_name", (data as Submission).clinic_name)
        .neq("id", (data as Submission).id)
        .order("created_at", { ascending: false })
        .limit(10);
      setHistory(hist || []);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, [submissionId]);

  async function updateStatus(status: string) {
    if (!row) return;
    setSaving(true);
    const { data: user } = await supabase.auth.getUser();
    const { error } = await supabase
      .from("public_case_submissions")
      .update({
        status,
        reviewed_by: user.user?.id ?? null,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", row.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success(`Marked as ${status}`);
    load();
  }

  async function remove() {
    if (!row || !confirm("Delete this submission?")) return;
    const { error } = await supabase.from("public_case_submissions").delete().eq("id", row.id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    nav("/lab-dashboard/submissions");
  }

  function openWhatsAppClient() {
    if (!row) return;
    const phone = row.phone.replace(/[^\d]/g, "");
    const msg = `Hi ${row.contact_person}, this is TR Dental Lab regarding your case for ${row.patient_name} (${row.work_type}).`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }

  if (loading) return <div className="p-12 text-center text-muted-foreground"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></div>;
  if (!row) return (
    <div className="p-12 text-center">
      <p className="text-muted-foreground">Submission not found.</p>
      <Link to="/lab-dashboard/submissions" className="text-primary underline mt-2 inline-block">Back to list</Link>
    </div>
  );

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link to="/lab-dashboard/submissions" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="h-4 w-4" /> All submissions
      </Link>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <StatusBadge status={row.status} />
            <span className="text-xs text-muted-foreground">
              Submitted {format(new Date(row.created_at), "PPp")}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-semibold mt-2">{row.patient_name}</h1>
          <p className="text-muted-foreground">{row.work_type}{row.shade && ` · Shade ${row.shade}`}{row.tooth_number && ` · Tooth #${row.tooth_number}`}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={openWhatsAppClient} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-emerald-500 text-white text-sm font-medium hover:bg-emerald-600">
            <MessageCircle className="h-4 w-4" /> WhatsApp clinic
          </button>
          {row.status !== "reviewed" && (
            <button disabled={saving} onClick={() => updateStatus("reviewed")} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
              Mark reviewed
            </button>
          )}
          {row.status !== "converted" && (
            <button disabled={saving} onClick={() => updateStatus("converted")} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90">
              <CheckCircle2 className="h-4 w-4" /> Convert to case
            </button>
          )}
          {row.status !== "rejected" && (
            <button disabled={saving} onClick={() => updateStatus("rejected")} className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border text-sm font-medium hover:bg-muted">
              <XCircle className="h-4 w-4" /> Reject
            </button>
          )}
          <button onClick={remove} className="inline-flex items-center gap-2 h-10 px-3 rounded-lg border border-rose-300 text-rose-600 text-sm font-medium hover:bg-rose-50 dark:hover:bg-rose-950/30">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card title="Clinic & contact" icon={Building2}>
            <Grid>
              <Info icon={Building2} label="Clinic" value={row.clinic_name} />
              <Info icon={User} label="Contact person" value={row.contact_person} />
              <Info icon={Phone} label="Phone" value={row.phone} href={`tel:${row.phone}`} />
              {row.email && <Info icon={Mail} label="Email" value={row.email} href={`mailto:${row.email}`} />}
            </Grid>
          </Card>

          <Card title="Case details" icon={FileText}>
            <Grid>
              <Info icon={User} label="Patient" value={row.patient_name} />
              <Info icon={FileText} label="Work type" value={row.work_type} />
              {row.shade && <Info label="Shade" value={row.shade} />}
              {row.tooth_number && <Info label="Tooth #" value={row.tooth_number} />}
              {row.due_date && <Info icon={Calendar} label="Due date" value={format(new Date(row.due_date), "PP")} />}
            </Grid>
            {row.notes && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Prescription notes</div>
                <p className="text-sm whitespace-pre-wrap">{row.notes}</p>
              </div>
            )}
          </Card>

          <Card title={`Images (${row.image_urls?.length || 0})`} icon={ImageIcon}>
            {row.image_urls && row.image_urls.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {row.image_urls.map((url, i) => (
                  <a key={i} href={url} target="_blank" rel="noopener" className="block aspect-square rounded-lg overflow-hidden bg-muted border border-border">
                    <img src={url} alt={`case ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No images attached.</p>
            )}
          </Card>

          <FullFormCard row={row as any} />
        </div>

        <div className="space-y-6">
          <Card title="Timeline" icon={Calendar}>
            <ol className="space-y-3 text-sm">
              <li>
                <div className="font-medium">Submitted</div>
                <div className="text-muted-foreground text-xs">{format(new Date(row.created_at), "PPp")}</div>
              </li>
              {row.reviewed_at && (
                <li>
                  <div className="font-medium">Reviewed</div>
                  <div className="text-muted-foreground text-xs">{format(new Date(row.reviewed_at), "PPp")}</div>
                </li>
              )}
            </ol>
          </Card>

          <Card title="Previous submissions from this clinic" icon={FileText}>
            {history.length === 0 ? (
              <p className="text-sm text-muted-foreground">No prior submissions.</p>
            ) : (
              <ul className="divide-y divide-border -mx-2">
                {history.map((h) => (
                  <li key={h.id}>
                    <Link to={`/lab-dashboard/submissions/${h.id}`} className="block px-2 py-2 hover:bg-muted rounded">
                      <div className="text-sm font-medium truncate">{h.patient_name}</div>
                      <div className="text-xs text-muted-foreground">{h.work_type} · {h.status} · {format(new Date(h.created_at), "PP")}</div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({ title, icon: Icon, children }: any) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="h-4 w-4 text-muted-foreground" />
        <h2 className="font-medium">{title}</h2>
      </div>
      {children}
    </div>
  );
}
function Grid({ children }: any) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>;
}
function Info({ icon: Icon, label, value, href }: any) {
  const content = <span className="text-sm font-medium">{value}</span>;
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1 flex items-center gap-1.5">
        {Icon && <Icon className="h-3 w-3" />} {label}
      </div>
      {href ? <a href={href} className="text-primary hover:underline text-sm font-medium">{value}</a> : content}
    </div>
  );
}
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending: "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400",
    reviewed: "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-400",
    converted: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400",
    rejected: "bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400",
  };
  return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${map[status] || map.pending}`}>{status}</span>;
}

function FullFormCard({ row }: { row: any }) {
  const listSections: [string, any][] = [
    ["Case Types", row.case_types],
    ["Restoration Types", row.restoration_types],
    ["Materials", row.materials],
    ["Margin Design", row.margin_design],
    ["Pontic Design", row.pontic_design],
    ["Denture Types", row.denture_types],
    ["Teeth Brand", row.teeth_brand],
    ["Implant Types", row.implant_types],
    ["Ortho — Removable", row.ortho_removable],
    ["Ortho — Fixed", row.ortho_fixed],
    ["Ortho — Preventive", row.ortho_preventive],
    ["Ortho — Other", row.ortho_other],
    ["Maxillofacial", row.maxillofacial],
    ["Shade Selection", row.shade_selection],
    ["Digital Submission", row.digital_submission],
    ["Items Sent", row.items_sent],
  ];
  const scalarSections: [string, any][] = [
    ["Lab Case No.", row.lab_case_no],
    ["Date Received", row.date_received],
    ["Priority", row.priority],
    ["Address", row.address],
    ["Dentist", row.dentist_name],
    ["MDCN #", row.mdcn_number],
    ["Patient ID", row.patient_id],
    ["Age", row.patient_age],
    ["Sex", row.patient_sex],
    ["Impression Taken", row.date_impression_taken],
    ["Allergies", row.allergies],
    ["Medical Conditions", row.medical_conditions],
    ["Material (other)", row.material_other],
    ["Teeth Brand (other)", row.teeth_brand_other],
    ["Implant System", row.implant_system],
    ["Maxillofacial (other)", row.maxillofacial_other],
    ["Scanner Used", row.scanner_used],
  ];
  const teeth = row.tooth_chart && typeof row.tooth_chart === "object" ? Object.entries(row.tooth_chart) : [];
  const special = row.special_instructions && typeof row.special_instructions === "object" ? Object.entries(row.special_instructions).filter(([, v]) => v) : [];

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="h-4 w-4 text-muted-foreground" />
        <h2 className="font-medium">Prosthetic request form</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {scalarSections.filter(([, v]) => v).map(([k, v]) => (
          <div key={k}>
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{k}</div>
            <div className="text-sm font-medium">{String(v)}</div>
          </div>
        ))}
      </div>

      {row.signature_url && (
        <div className="mb-4">
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">Signature</div>
          <a href={row.signature_url} target="_blank" rel="noopener">
            <img src={row.signature_url} alt="signature" className="h-16 border border-border rounded bg-white" />
          </a>
        </div>
      )}

      <div className="space-y-3">
        {listSections.filter(([, v]) => Array.isArray(v) && v.length > 0).map(([k, v]) => (
          <div key={k}>
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">{k}</div>
            <div className="flex flex-wrap gap-1.5">
              {(v as string[]).map((it) => (
                <span key={it} className="text-xs px-2 py-1 rounded-full bg-muted">{it}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {teeth.length > 0 && (
        <div className="mt-4">
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-1">FDI Tooth Chart</div>
          <div className="flex flex-wrap gap-1.5">
            {teeth.map(([t, m]) => (
              <span key={t} className="text-xs px-2 py-1 rounded bg-sky-100 text-sky-800">{t}: {String(m)}</span>
            ))}
          </div>
        </div>
      )}

      {special.length > 0 && (
        <div className="mt-4">
          <div className="text-[10px] uppercase tracking-wide text-muted-foreground mb-2">Special Instructions</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {special.map(([k, v]) => (
              <div key={k}><span className="text-muted-foreground">{k}:</span> <span className="font-medium">{String(v)}</span></div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
