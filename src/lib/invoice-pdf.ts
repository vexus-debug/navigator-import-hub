import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { supabase } from "@/integrations/supabase/client";
import idlsLogoUrl from "@/assets/idls-logo.png";

export type InvoiceLike = {
  id: string;
  invoice_number: string;
  invoice_date: string;
  due_date?: string | null;
  date_from?: string | null;
  date_to?: string | null;
  patient_name?: string | null;
  status: string;
  subtotal: number | string;
  discount: number | string;
  total_amount: number | string;
  amount_paid: number | string;
  deposit_amount?: number | string | null;
  notes?: string | null;
  client_id?: string | null;
  client?: { clinic_name?: string | null } | null;
  case?: { case_number?: string | null; patient_name?: string | null } | null;
};

export type SettingsLike = {
  lab_name?: string | null;
  logo_url?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
} | null | undefined;

export type InvoiceItemLike = {
  date_in?: string | null;
  code?: string | null;
  patient_name?: string | null;
  job_description?: string | null;
  units?: number | string | null;
  unit_price?: number | string | null;
  total_cost?: number | string | null;
  amount_paid?: number | string | null;
};

type ClientFull = {
  clinic_name?: string | null;
  contact_person?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
} | null;

const money = (v: number) =>
  `NGN ${Number(v || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

async function loadImageAsDataUrl(url: string): Promise<{ dataUrl: string; w: number; h: number } | null> {
  try {
    const res = await fetch(url, { mode: "cors" });
    const blob = await res.blob();
    const dataUrl: string = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
    const dims: { w: number; h: number } = await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ w: img.width, h: img.height });
      img.onerror = () => resolve({ w: 0, h: 0 });
      img.src = dataUrl;
    });
    return { dataUrl, w: dims.w, h: dims.h };
  } catch {
    return null;
  }
}

async function fetchClient(clientId?: string | null): Promise<ClientFull> {
  if (!clientId) return null;
  const { data } = await supabase
    .from("ld_clients")
    .select("clinic_name, contact_person, address, phone, email")
    .eq("id", clientId)
    .maybeSingle();
  return (data as ClientFull) || null;
}

export async function generateInvoicePdf(
  inv: InvoiceLike,
  settings: SettingsLike,
  items: InvoiceItemLike[],
): Promise<jsPDF> {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 40;

  const brand: [number, number, number] = [22, 78, 99]; // deep teal
  const soft: [number, number, number] = [241, 245, 249];
  const ink: [number, number, number] = [17, 24, 39];
  const muted: [number, number, number] = [100, 116, 139];
  const danger: [number, number, number] = [190, 18, 60];

  const labName = settings?.lab_name || "Inductance Dental and Maxillofacial Laboratory Limited";
  const client = await fetchClient(inv.client_id);

  // ── Header band ──
  doc.setFillColor(...brand);
  doc.rect(0, 0, pageW, 110, "F");

  // Logo — always use the IDLS brand mark on a white plate
  let logoBottom = 30;
  const logoSrc = settings?.logo_url || idlsLogoUrl;
  const logo = await loadImageAsDataUrl(logoSrc);
  if (logo && logo.dataUrl) {
    const maxH = 60;
    const maxW = 160;
    const ratio = logo.w && logo.h ? logo.w / logo.h : 1;
    let h = maxH;
    let w = h * ratio;
    if (w > maxW) { w = maxW; h = w / ratio; }
    // White background plate behind the logo
    const pad = 6;
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(margin - pad, 25 - pad, w + pad * 2, h + pad * 2, 4, 4, "F");
    try {
      doc.addImage(logo.dataUrl, "PNG", margin, 25, w, h);
      logoBottom = 25 + h;
    } catch {
      // ignore image failures
    }
  }

  // Lab title
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  const titleX = margin + 175;
  doc.text(labName, titleX, 45, { maxWidth: pageW - titleX - margin - 140 });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  const infoLines = [
    settings?.address || "",
    [settings?.phone, settings?.email].filter(Boolean).join("  •  "),
  ].filter(Boolean);
  doc.text(infoLines, titleX, 62, { maxWidth: pageW - titleX - margin - 140 });

  // "INVOICE" plate
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("INVOICE", pageW - margin, 50, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`# ${inv.invoice_number}`, pageW - margin, 68, { align: "right" });
  doc.text(`Issued: ${inv.invoice_date}`, pageW - margin, 82, { align: "right" });
  if (inv.due_date) doc.text(`Due: ${inv.due_date}`, pageW - margin, 96, { align: "right" });

  // ── Bill-to & meta blocks ──
  let y = Math.max(130, logoBottom + 20);
  doc.setTextColor(...muted);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.text("BILL TO", margin, y);
  doc.text("PATIENT / CASE", pageW / 2, y);

  doc.setTextColor(...ink);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text(client?.clinic_name || inv.client?.clinic_name || "—", margin, y + 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const billLines = [
    client?.contact_person || "",
    client?.address || "",
    [client?.phone, client?.email].filter(Boolean).join("  •  "),
  ].filter(Boolean);
  doc.text(billLines, margin, y + 28, { maxWidth: pageW / 2 - margin - 20 });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(inv.patient_name || inv.case?.patient_name || "—", pageW / 2, y + 14);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const metaLines = [
    inv.case?.case_number ? `Case #: ${inv.case.case_number}` : "",
    inv.date_from && inv.date_to ? `Period: ${inv.date_from} → ${inv.date_to}` : "",
    `Status: ${String(inv.status).toUpperCase()}`,
  ].filter(Boolean);
  doc.text(metaLines, pageW / 2, y + 28);

  // ── Items table ──
  const body =
    items && items.length > 0
      ? items.map((it) => [
          it.date_in || "—",
          it.code || "—",
          it.patient_name || "—",
          it.job_description || "—",
          String(Number(it.units || 1)),
          money(Number(it.unit_price || 0)),
          money(Number(it.total_cost || 0)),
          money(Number(it.amount_paid || 0)),
          money(Math.max(Number(it.total_cost || 0) - Number(it.amount_paid || 0), 0)),
        ])
      : [
          [
            inv.invoice_date,
            inv.case?.case_number || "—",
            inv.patient_name || "—",
            inv.notes || "Lab service",
            "1",
            money(Number(inv.subtotal)),
            money(Number(inv.subtotal)),
            money(Number(inv.amount_paid)),
            money(Math.max(Number(inv.total_amount) - Number(inv.amount_paid), 0)),
          ],
        ];

  autoTable(doc, {
    startY: y + 90,
    head: [["Date In", "Code", "Patient", "Description", "Qty", "Unit Price", "Total", "Paid", "Balance"]],
    body,
    styles: { fontSize: 8.5, cellPadding: 6, textColor: ink, lineColor: [226, 232, 240], lineWidth: 0.5 },
    headStyles: { fillColor: brand, textColor: [255, 255, 255], fontStyle: "bold", halign: "left" },
    alternateRowStyles: { fillColor: soft },
    columnStyles: {
      0: { cellWidth: 55 },
      1: { cellWidth: 55 },
      4: { halign: "right", cellWidth: 30 },
      5: { halign: "right", cellWidth: 65 },
      6: { halign: "right", cellWidth: 65 },
      7: { halign: "right", cellWidth: 55 },
      8: { halign: "right", cellWidth: 65 },
    },
    margin: { left: margin, right: margin },
  });

  // ── Totals card ──
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const afterTableY = (doc as any).lastAutoTable.finalY + 20;
  const boxW = 240;
  const boxX = pageW - margin - boxW;
  const subtotal = Number(inv.subtotal);
  const discount = Number(inv.discount);
  const deposit = Number(inv.deposit_amount || 0);
  const total = Number(inv.total_amount);
  const paid = Number(inv.amount_paid);
  const balance = Math.max(total - paid, 0);

  const rows: [string, string, boolean?][] = [
    ["Subtotal", money(subtotal)],
    ...(discount > 0 ? ([["Discount", `- ${money(discount)}`]] as [string, string][]) : []),
    ["Total", money(total), true],
    ...(deposit > 0 ? ([["Deposit", `- ${money(deposit)}`]] as [string, string][]) : []),
    ["Amount Paid", `- ${money(paid)}`],
  ];

  const rowH = 20;
  const boxH = rows.length * rowH + 44;
  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(boxX, afterTableY, boxW, boxH, 6, 6, "S");

  let ry = afterTableY + 8;
  rows.forEach(([label, val, bold]) => {
    ry += rowH;
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(bold ? 10 : 9.5);
    doc.setTextColor(...ink);
    doc.text(label, boxX + 14, ry);
    doc.text(val, boxX + boxW - 14, ry, { align: "right" });
  });

  // Balance row
  ry += rowH + 6;
  doc.setFillColor(...(balance > 0 ? danger : brand));
  doc.roundedRect(boxX + 6, ry - 14, boxW - 12, 24, 4, 4, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("BALANCE DUE", boxX + 18, ry + 2);
  doc.text(money(balance), boxX + boxW - 18, ry + 2, { align: "right" });

  // ── Notes ──
  if (inv.notes) {
    doc.setTextColor(...muted);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("NOTES", margin, afterTableY + 4);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...ink);
    doc.setFontSize(9);
    doc.text(String(inv.notes), margin, afterTableY + 18, { maxWidth: pageW - boxW - margin * 2 - 20 });
  }

  // ── Footer ──
  const footY = pageH - 50;
  doc.setDrawColor(226, 232, 240);
  doc.line(margin, footY, pageW - margin, footY);
  doc.setFontSize(8);
  doc.setTextColor(...muted);
  doc.text("Thank you for your business.", margin, footY + 14);
  const payInfo = [
    settings?.phone ? `Payment enquiries: ${settings.phone}` : "",
    settings?.email || "",
  ].filter(Boolean).join("  •  ");
  if (payInfo) doc.text(payInfo, margin, footY + 26);
  doc.text(`Generated ${new Date().toLocaleString()}`, pageW - margin, footY + 14, { align: "right" });

  return doc;
}

export async function openInvoicePdf(
  inv: InvoiceLike,
  settings: SettingsLike,
  items: InvoiceItemLike[],
  opts: { print?: boolean } = {},
) {
  const doc = await generateInvoicePdf(inv, settings, items);
  const blobUrl = doc.output("bloburl");
  const w = window.open(blobUrl, "_blank");
  if (w && opts.print) {
    setTimeout(() => {
      try { w.focus(); w.print(); } catch { /* noop */ }
    }, 500);
  }
}

export async function uploadInvoicePdf(
  inv: InvoiceLike,
  settings: SettingsLike,
  items: InvoiceItemLike[],
): Promise<string> {
  const doc = await generateInvoicePdf(inv, settings, items);
  const blob = doc.output("blob");
  const safeNumber = String(inv.invoice_number).replace(/[^a-zA-Z0-9_-]/g, "_");
  const path = `${inv.id}/invoice-${safeNumber}.pdf`;
  const { error } = await supabase.storage
    .from("invoices")
    .upload(path, blob, { contentType: "application/pdf", upsert: true });
  if (error) throw error;
  const { data, error: signErr } = await supabase.storage
    .from("invoices")
    .createSignedUrl(path, 60 * 60 * 24 * 365);
  if (signErr || !data?.signedUrl) throw signErr || new Error("Failed to sign URL");
  return data.signedUrl;
}
