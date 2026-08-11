import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Upload, X, Send, CheckCircle2 } from "lucide-react";

const TR_WHATSAPP = "2348063963238";

// FDI tooth chart quadrants
const FDI_UPPER_RIGHT = ["18", "17", "16", "15", "14", "13", "12", "11"];
const FDI_UPPER_LEFT = ["21", "22", "23", "24", "25", "26", "27", "28"];
const FDI_LOWER_RIGHT = ["48", "47", "46", "45", "44", "43", "42", "41"];
const FDI_LOWER_LEFT = ["31", "32", "33", "34", "35", "36", "37", "38"];

const CASE_TYPES = [
  "Crown & Bridge", "Removable Prosthodontics", "Implant Prosthetics",
  "Orthodontic Appliances", "Maxillofacial Prosthetics", "Occlusal Splints",
  "Digital Design Only (CAD)", "Milling Only", "3D Printing Only", "Repairs/Additions",
];
const RESTORATION_TYPES = [
  "Full Zirconia Crown", "Layered Zirconia Crown", "PFM Crown", "Full Metal Crown",
  "E.max Crown", "Veneer", "Inlay", "Onlay", "Maryland Bridge", "Conventional Bridge",
  "Cantilever Bridge", "Temporary Crown", "Temporary Bridge",
];
const MATERIALS = ["Zirconia", "Lithium Disilicate (E.max)", "PMMA", "Composite", "Co-Cr", "Titanium", "Gold Alloy"];
const MARGIN_DESIGNS = ["Shoulder", "Chamfer", "Feather Edge"];
const PONTIC_DESIGNS = ["Modified Ridge Lap", "Ovate", "Hygienic", "Conical"];
const DENTURE_TYPES = [
  "Complete Denture", "Immediate Denture", "Acrylic Partial Denture", "Flexible Denture",
  "Chrome Cobalt Partial Denture", "Cast Partial Denture", "Overdenture",
  "Denture Reline", "Denture Rebase", "Denture Repair", "Tooth Addition",
];
const TEETH_BRANDS = ["Ivoclar", "Vita", "Major", "New Ace"];
const IMPLANT_TYPES = [
  "Implant Crown", "Implant Bridge", "Full Arch Implant Prosthesis", "Hybrid Prosthesis",
  "Screw-Retained", "Cement-Retained", "Custom Abutment", "Surgical Guide",
];
const ORTHO_REMOVABLE = [
  "Hawley Retainer", "Essix Retainer", "Expansion Plate", "Twin Block",
  "Activator", "Frankel Appliance", "Bionator", "Functional Regulator",
];
const ORTHO_FIXED = [
  "Fixed Retainer", "Quad Helix", "Hyrax Expander", "Rapid Maxillary Expander (RME)",
  "Transpalatal Arch (TPA)", "Lingual Arch", "Nance Appliance",
];
const ORTHO_PREVENTIVE = ["Space Maintainer", "Distal Shoe", "Band & Loop", "Habit Breaker", "Tongue Crib"];
const ORTHO_OTHER = ["Occlusal Splint", "Night Guard", "Bleaching Tray", "Sports Mouthguard", "Surgical Splint"];
const MAXILLOFACIAL = [
  "Surgical Obturator", "Interim Obturator", "Definitive Obturator", "Ocular Prosthesis",
  "Orbital Prosthesis", "Auricular Prosthesis", "Nasal Prosthesis", "Midfacial Prosthesis",
  "Finger Prosthesis", "Thumb Prosthesis", "Hand Prosthesis", "Toe Prosthesis",
];
const SHADES = [
  "A1", "A2", "A3", "A3.5", "A4",
  "B1", "B2", "B3", "B4",
  "C1", "C2", "C3", "C4",
  "D2", "D3", "D4",
  "Bleach Shade", "Custom Shade",
];
const DIGITAL_SUBMISSION = ["STL File", "PLY File", "DICOM File", "Intraoral Scan", "CBCT Images", "Clinical Photographs"];
const ITEMS_SENT = [
  "Upper Impression", "Lower Impression", "Working Cast", "Opposing Cast",
  "Bite Registration", "Facebow Record", "Existing Prosthesis", "Implant Components", "Shade Tab Photo",
];
const SPECIAL_KEYS = [
  "Margin Design", "Occlusal Scheme", "Contact Points", "Surface Texture",
  "Characterization", "Gingival Staining", "Finish Line", "Pontic Design",
  "Try-in Required", "Additional Notes",
];
const TOOTH_MARKERS = ["Involved", "Pontic", "Abutment", "Extraction", "Implant"] as const;
type ToothMarker = typeof TOOTH_MARKERS[number];

const initialForm = {
  // laboratory
  lab_case_no: "",
  date_received: "",
  due_date: "",
  priority: "Routine",
  // clinic
  clinic_name: "",
  address: "",
  dentist_name: "",
  mdcn_number: "",
  phone: "",
  email: "",
  contact_person: "",
  // patient
  patient_name: "",
  patient_id: "",
  patient_age: "",
  patient_sex: "",
  date_impression_taken: "",
  shade: "",
  allergies: "",
  medical_conditions: "",
  // freeform
  work_type: "",
  tooth_number: "",
  notes: "",
  material_other: "",
  teeth_brand_other: "",
  maxillofacial_other: "",
  implant_system: "",
  scanner_used: "",
};

export default function SubmitCase() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [signatureFile, setSignatureFile] = useState<File | null>(null);
  const [form, setForm] = useState(initialForm);

  const [caseTypes, setCaseTypes] = useState<string[]>([]);
  const [restorationTypes, setRestorationTypes] = useState<string[]>([]);
  const [materials, setMaterials] = useState<string[]>([]);
  const [marginDesign, setMarginDesign] = useState<string[]>([]);
  const [ponticDesign, setPonticDesign] = useState<string[]>([]);
  const [dentureTypes, setDentureTypes] = useState<string[]>([]);
  const [teethBrand, setTeethBrand] = useState<string[]>([]);
  const [implantTypes, setImplantTypes] = useState<string[]>([]);
  const [orthoRemovable, setOrthoRemovable] = useState<string[]>([]);
  const [orthoFixed, setOrthoFixed] = useState<string[]>([]);
  const [orthoPreventive, setOrthoPreventive] = useState<string[]>([]);
  const [orthoOther, setOrthoOther] = useState<string[]>([]);
  const [maxillo, setMaxillo] = useState<string[]>([]);
  const [shadeSelection, setShadeSelection] = useState<string[]>([]);
  const [digitalSubmission, setDigitalSubmission] = useState<string[]>([]);
  const [itemsSent, setItemsSent] = useState<string[]>([]);
  const [toothChart, setToothChart] = useState<Record<string, ToothMarker>>({});
  const [special, setSpecial] = useState<Record<string, string>>({});

  const update = (k: keyof typeof initialForm, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>, v: string) =>
    setter((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));

  const cycleTooth = (t: string) =>
    setToothChart((prev) => {
      const cur = prev[t];
      const next: Record<string, ToothMarker | undefined> = { ...prev };
      if (!cur) next[t] = "Involved";
      else {
        const i = TOOTH_MARKERS.indexOf(cur);
        if (i === TOOTH_MARKERS.length - 1) delete next[t];
        else next[t] = TOOTH_MARKERS[i + 1];
      }
      return next as Record<string, ToothMarker>;
    });

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setFiles((prev) => [...prev, ...Array.from(e.target.files!)].slice(0, 12));
  };
  const removeFile = (i: number) => setFiles((f) => f.filter((_, idx) => idx !== i));

  async function uploadOne(file: File): Promise<string> {
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}-${file.name}`;
    const { error } = await supabase.storage.from("case-submissions").upload(path, file, { cacheControl: "3600", upsert: false });
    if (error) throw error;
    const { data } = await supabase.storage.from("case-submissions").createSignedUrl(path, 60 * 60 * 24 * 365);
    return data?.signedUrl || path;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.clinic_name || !form.phone || !form.patient_name) {
      toast.error("Clinic, phone and patient name are required");
      return;
    }
    setSubmitting(true);
    try {
      let image_urls: string[] = [];
      let signature_url: string | null = null;
      if (files.length > 0) {
        try { for (const f of files) image_urls.push(await uploadOne(f)); }
        catch (err) { console.error(err); toast.warning("Some images failed to upload"); }
      }
      if (signatureFile) {
        try { signature_url = await uploadOne(signatureFile); }
        catch (err) { console.error(err); }
      }

      const derivedWorkType = form.work_type || caseTypes[0] || restorationTypes[0] || dentureTypes[0] || implantTypes[0] || "General";
      const derivedContact = form.contact_person || form.dentist_name || form.clinic_name;

      const payload = {
        lab_case_no: form.lab_case_no || null,
        date_received: form.date_received || null,
        due_date: form.due_date || null,
        priority: form.priority || null,
        clinic_name: form.clinic_name,
        address: form.address || null,
        dentist_name: form.dentist_name || null,
        mdcn_number: form.mdcn_number || null,
        phone: form.phone,
        email: form.email || null,
        contact_person: derivedContact,
        signature_url,
        patient_name: form.patient_name,
        patient_id: form.patient_id || null,
        patient_age: form.patient_age || null,
        patient_sex: form.patient_sex || null,
        date_impression_taken: form.date_impression_taken || null,
        shade: form.shade || (shadeSelection[0] ?? null),
        allergies: form.allergies || null,
        medical_conditions: form.medical_conditions || null,
        work_type: derivedWorkType,
        tooth_number: form.tooth_number || Object.keys(toothChart).join(", ") || null,
        notes: form.notes || null,
        case_types: caseTypes,
        restoration_types: restorationTypes,
        materials,
        material_other: form.material_other || null,
        margin_design: marginDesign,
        pontic_design: ponticDesign,
        denture_types: dentureTypes,
        teeth_brand: teethBrand,
        teeth_brand_other: form.teeth_brand_other || null,
        implant_types: implantTypes,
        implant_system: form.implant_system || null,
        ortho_removable: orthoRemovable,
        ortho_fixed: orthoFixed,
        ortho_preventive: orthoPreventive,
        ortho_other: orthoOther,
        maxillofacial: maxillo,
        maxillofacial_other: form.maxillofacial_other || null,
        tooth_chart: toothChart,
        shade_selection: shadeSelection,
        digital_submission: digitalSubmission,
        scanner_used: form.scanner_used || null,
        items_sent: itemsSent,
        special_instructions: special,
        image_urls,
        status: "pending",
      };

      const { error } = await supabase.from("public_case_submissions").insert(payload);
      if (error) throw error;

      const lines = [
        "*New Case Submission — Inductance Dental Lab*",
        `Clinic: ${form.clinic_name}`,
        form.dentist_name && `Dentist: ${form.dentist_name}`,
        `Phone: ${form.phone}`,
        form.email && `Email: ${form.email}`,
        "",
        `Patient: ${form.patient_name}${form.patient_id ? " (" + form.patient_id + ")" : ""}`,
        `Work: ${derivedWorkType}`,
        form.priority && `Priority: ${form.priority}`,
        form.due_date && `Due: ${form.due_date}`,
        image_urls.length > 0 && `Images: ${image_urls.length} attached`,
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${TR_WHATSAPP}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
      setDone(true);
      toast.success("Case submitted");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-lg text-center py-16">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500 mb-6" />
          <h1 className="text-3xl font-semibold">Case submitted</h1>
          <p className="mt-3 text-slate-600">Your submission has been received and saved to the lab dashboard.</p>
          <div className="mt-8 flex gap-3 justify-center">
            <a href={`https://wa.me/${TR_WHATSAPP}`} target="_blank" rel="noopener" className="h-11 px-5 rounded-full bg-emerald-500 text-white font-medium hover:bg-emerald-600 inline-flex items-center">Open WhatsApp</a>
            <button onClick={() => { setDone(false); setFiles([]); setSignatureFile(null); setForm(initialForm); setCaseTypes([]); setRestorationTypes([]); setMaterials([]); setMarginDesign([]); setPonticDesign([]); setDentureTypes([]); setTeethBrand([]); setImplantTypes([]); setOrthoRemovable([]); setOrthoFixed([]); setOrthoPreventive([]); setOrthoOther([]); setMaxillo([]); setShadeSelection([]); setDigitalSubmission([]); setItemsSent([]); setToothChart({}); setSpecial({}); }} className="h-11 px-5 rounded-full border border-slate-300 font-medium">Submit another</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center">
          <h1 className="text-2xl md:text-3xl font-semibold text-sky-700 tracking-wide">INDUCTANCE DENTAL LABORATORY SERVICES</h1>
          <p className="text-sm md:text-base text-slate-600 mt-1 uppercase tracking-wide">Digital Dental Laboratory Prosthetic Request Form</p>
        </div>
      </header>

      <form onSubmit={onSubmit} className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <Section title="1. Laboratory Information">
          <Grid>
            <Field label="Laboratory Case No." value={form.lab_case_no} onChange={(v) => update("lab_case_no", v)} />
            <Field label="Date Received" type="date" value={form.date_received} onChange={(v) => update("date_received", v)} />
            <Field label="Due Date" type="date" value={form.due_date} onChange={(v) => update("due_date", v)} />
            <div>
              <Label>Priority</Label>
              <div className="flex gap-4 h-11 items-center">
                {["Routine", "Urgent", "Emergency"].map((p) => (
                  <label key={p} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="priority" checked={form.priority === p} onChange={() => update("priority", p)} />
                    {p}
                  </label>
                ))}
              </div>
            </div>
          </Grid>
        </Section>

        <Section title="2. Referring Clinic Information">
          <Grid>
            <Field label="Clinic / Hospital Name *" value={form.clinic_name} onChange={(v) => update("clinic_name", v)} />
            <Field label="Address" value={form.address} onChange={(v) => update("address", v)} />
            <Field label="Dentist's Name" value={form.dentist_name} onChange={(v) => update("dentist_name", v)} />
            <Field label="MDCN Registration Number" value={form.mdcn_number} onChange={(v) => update("mdcn_number", v)} />
            <Field label="Telephone *" type="tel" value={form.phone} onChange={(v) => update("phone", v)} />
            <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} />
          </Grid>
          <div className="mt-4">
            <Label>Signature (upload image)</Label>
            <input type="file" accept="image/*" onChange={(e) => setSignatureFile(e.target.files?.[0] ?? null)}
              className="text-sm" />
            {signatureFile && <span className="ml-2 text-xs text-slate-500">{signatureFile.name}</span>}
          </div>
        </Section>

        <Section title="3. Patient Information">
          <Grid>
            <Field label="Patient Name *" value={form.patient_name} onChange={(v) => update("patient_name", v)} />
            <Field label="Patient ID" value={form.patient_id} onChange={(v) => update("patient_id", v)} />
            <Field label="Age" value={form.patient_age} onChange={(v) => update("patient_age", v)} />
            <div>
              <Label>Sex</Label>
              <div className="flex gap-4 h-11 items-center">
                {["Male", "Female", "Other"].map((s) => (
                  <label key={s} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="sex" checked={form.patient_sex === s} onChange={() => update("patient_sex", s)} />
                    {s}
                  </label>
                ))}
              </div>
            </div>
            <Field label="Date Impression Taken" type="date" value={form.date_impression_taken} onChange={(v) => update("date_impression_taken", v)} />
            <Field label="Shade" value={form.shade} onChange={(v) => update("shade", v)} placeholder="e.g. A2" />
          </Grid>
          <Grid className="mt-4">
            <TextArea label="Allergies" value={form.allergies} onChange={(v) => update("allergies", v)} />
            <TextArea label="Special Medical Conditions" value={form.medical_conditions} onChange={(v) => update("medical_conditions", v)} />
          </Grid>
        </Section>

        <Section title="4. Case Type (Tick One or More)">
          <CheckGrid items={CASE_TYPES} selected={caseTypes} onToggle={(v) => toggle(setCaseTypes, v)} />
        </Section>

        <Section title="Crown & Bridge">
          <SubHead>Restoration Type</SubHead>
          <CheckGrid items={RESTORATION_TYPES} selected={restorationTypes} onToggle={(v) => toggle(setRestorationTypes, v)} />
          <SubHead className="mt-4">Material</SubHead>
          <CheckGrid items={MATERIALS} selected={materials} onToggle={(v) => toggle(setMaterials, v)} />
          <Field className="mt-2" label="Other material" value={form.material_other} onChange={(v) => update("material_other", v)} />
          <SubHead className="mt-4">Margin Design</SubHead>
          <CheckGrid items={MARGIN_DESIGNS} selected={marginDesign} onToggle={(v) => toggle(setMarginDesign, v)} />
          <SubHead className="mt-4">Pontic Design</SubHead>
          <CheckGrid items={PONTIC_DESIGNS} selected={ponticDesign} onToggle={(v) => toggle(setPonticDesign, v)} />
        </Section>

        <Section title="Removable Dentures">
          <CheckGrid items={DENTURE_TYPES} selected={dentureTypes} onToggle={(v) => toggle(setDentureTypes, v)} />
          <SubHead className="mt-4">Teeth Brand</SubHead>
          <CheckGrid items={TEETH_BRANDS} selected={teethBrand} onToggle={(v) => toggle(setTeethBrand, v)} />
          <Field className="mt-2" label="Other brand" value={form.teeth_brand_other} onChange={(v) => update("teeth_brand_other", v)} />
        </Section>

        <Section title="Implant Prosthetics">
          <CheckGrid items={IMPLANT_TYPES} selected={implantTypes} onToggle={(v) => toggle(setImplantTypes, v)} />
          <Field className="mt-2" label="Implant System" value={form.implant_system} onChange={(v) => update("implant_system", v)} />
        </Section>

        <Section title="Orthodontic Appliances">
          <SubHead>Removable</SubHead>
          <CheckGrid items={ORTHO_REMOVABLE} selected={orthoRemovable} onToggle={(v) => toggle(setOrthoRemovable, v)} />
          <SubHead className="mt-4">Fixed</SubHead>
          <CheckGrid items={ORTHO_FIXED} selected={orthoFixed} onToggle={(v) => toggle(setOrthoFixed, v)} />
          <SubHead className="mt-4">Preventive</SubHead>
          <CheckGrid items={ORTHO_PREVENTIVE} selected={orthoPreventive} onToggle={(v) => toggle(setOrthoPreventive, v)} />
          <SubHead className="mt-4">Others</SubHead>
          <CheckGrid items={ORTHO_OTHER} selected={orthoOther} onToggle={(v) => toggle(setOrthoOther, v)} />
        </Section>

        <Section title="Maxillofacial Prosthetics">
          <CheckGrid items={MAXILLOFACIAL} selected={maxillo} onToggle={(v) => toggle(setMaxillo, v)} />
          <Field className="mt-2" label="Other" value={form.maxillofacial_other} onChange={(v) => update("maxillofacial_other", v)} />
        </Section>

        <Section title="FDI Tooth Chart">
          <p className="text-xs text-slate-500 mb-3">Tap a tooth to cycle: Involved → Pontic → Abutment → Extraction → Implant → clear.</p>
          <ToothRow teeth={FDI_UPPER_RIGHT} chart={toothChart} onClick={cycleTooth} />
          <ToothRow teeth={FDI_UPPER_LEFT} chart={toothChart} onClick={cycleTooth} />
          <div className="h-2" />
          <ToothRow teeth={FDI_LOWER_RIGHT} chart={toothChart} onClick={cycleTooth} />
          <ToothRow teeth={FDI_LOWER_LEFT} chart={toothChart} onClick={cycleTooth} />
          <ToothLegend />
          <Field className="mt-3" label="Free-text tooth numbers (optional)" value={form.tooth_number} onChange={(v) => update("tooth_number", v)} />
        </Section>

        <Section title="Shade">
          <CheckGrid items={SHADES} selected={shadeSelection} onToggle={(v) => toggle(setShadeSelection, v)} cols={6} />
        </Section>

        <Section title="Digital Submission">
          <CheckGrid items={DIGITAL_SUBMISSION} selected={digitalSubmission} onToggle={(v) => toggle(setDigitalSubmission, v)} />
          <Field className="mt-2" label="Scanner Used" value={form.scanner_used} onChange={(v) => update("scanner_used", v)} />
        </Section>

        <Section title="Items Sent">
          <CheckGrid items={ITEMS_SENT} selected={itemsSent} onToggle={(v) => toggle(setItemsSent, v)} />
        </Section>

        <Section title="Special Instructions">
          <div className="grid md:grid-cols-2 gap-4">
            {SPECIAL_KEYS.map((k) => (
              <div key={k}>
                <Label>{k}</Label>
                <input
                  value={special[k] || ""}
                  onChange={(e) => setSpecial((s) => ({ ...s, [k]: e.target.value }))}
                  className="w-full h-11 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            ))}
          </div>
          <TextArea className="mt-4" label="General Notes" value={form.notes} onChange={(v) => update("notes", v)} />
        </Section>

        <Section title="Attachments">
          <label className="flex items-center gap-2 justify-center h-24 rounded-xl border-2 border-dashed border-slate-300 cursor-pointer hover:bg-slate-100">
            <Upload className="h-5 w-5 text-slate-500" />
            <span className="text-sm text-slate-600">Upload photos, x-rays, scans ({files.length}/12)</span>
            <input type="file" accept="image/*,application/pdf" multiple className="hidden" onChange={onFiles} />
          </label>
          {files.length > 0 && (
            <div className="mt-3 grid grid-cols-4 md:grid-cols-6 gap-2">
              {files.map((f, i) => (
                <div key={i} className="relative aspect-square bg-slate-200 rounded-lg overflow-hidden">
                  {f.type.startsWith("image/") ? (
                    <img src={URL.createObjectURL(f)} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs p-1 text-center">{f.name}</div>
                  )}
                  <button type="button" onClick={() => removeFile(i)} className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/70 text-white flex items-center justify-center">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Section>

        <div className="flex justify-end pt-2">
          <button type="submit" disabled={submitting} className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-sky-700 text-white font-medium hover:bg-sky-800 disabled:opacity-60">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {submitting ? "Submitting…" : "Submit Case"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold text-sky-700 mb-4">{title}</h2>
      {children}
    </section>
  );
}
function SubHead({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h3 className={`text-sm font-semibold text-slate-700 mb-2 ${className}`}>{children}</h3>;
}
function Grid({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}>{children}</div>;
}
function Label({ children }: { children: React.ReactNode }) {
  return <label className="block text-sm font-medium mb-1.5 text-slate-700">{children}</label>;
}
function Field({ label, value, onChange, type = "text", placeholder, className = "" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full h-11 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
    </div>
  );
}
function TextArea({ label, value, onChange, className = "" }: { label: string; value: string; onChange: (v: string) => void; className?: string }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} rows={3}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500" />
    </div>
  );
}
function CheckGrid({ items, selected, onToggle, cols = 3 }: { items: string[]; selected: string[]; onToggle: (v: string) => void; cols?: number }) {
  return (
    <div className={`grid gap-2 grid-cols-2 sm:grid-cols-3 ${cols === 6 ? "md:grid-cols-6" : "md:grid-cols-3"}`}>
      {items.map((it) => {
        const on = selected.includes(it);
        return (
          <label key={it} className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg border cursor-pointer transition ${on ? "border-sky-500 bg-sky-50" : "border-slate-200 hover:border-slate-300"}`}>
            <input type="checkbox" checked={on} onChange={() => onToggle(it)} className="accent-sky-600" />
            <span>{it}</span>
          </label>
        );
      })}
    </div>
  );
}

const MARKER_COLORS: Record<ToothMarker, string> = {
  Involved: "bg-sky-500 text-white border-sky-600",
  Pontic: "bg-amber-500 text-white border-amber-600",
  Abutment: "bg-emerald-500 text-white border-emerald-600",
  Extraction: "bg-rose-500 text-white border-rose-600",
  Implant: "bg-violet-500 text-white border-violet-600",
};

function ToothRow({ teeth, chart, onClick }: { teeth: string[]; chart: Record<string, ToothMarker>; onClick: (t: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 justify-center">
      {teeth.map((t) => {
        const m = chart[t];
        return (
          <button type="button" key={t} onClick={() => onClick(t)}
            className={`w-10 h-12 rounded-md border text-xs font-medium flex flex-col items-center justify-center transition ${m ? MARKER_COLORS[m] : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"}`}>
            <span>{t}</span>
            {m && <span className="text-[9px] leading-none mt-0.5">{m[0]}</span>}
          </button>
        );
      })}
    </div>
  );
}
function ToothLegend() {
  return (
    <div className="mt-3 flex flex-wrap gap-3 justify-center text-xs">
      {TOOTH_MARKERS.map((m) => (
        <span key={m} className="inline-flex items-center gap-1.5">
          <span className={`inline-block w-3 h-3 rounded ${MARKER_COLORS[m].split(" ")[0]}`} />
          {m}
        </span>
      ))}
    </div>
  );
}
