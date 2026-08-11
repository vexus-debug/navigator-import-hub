import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const STAGES = [
  { key: "received", label: "Received" },
  { key: "in_progress", label: "Work in Progress" },
  { key: "qc", label: "Quality Control" },
  { key: "ready", label: "Ready" },
  { key: "dispatched", label: "Dispatched" },
] as const;

function mapStage(status: string | null, delivered: string | null, qcPassed: boolean | null) {
  if (delivered) return "dispatched";
  const s = (status || "").toLowerCase();
  if (["delivered", "dispatched", "shipped", "sent"].includes(s)) return "dispatched";
  if (["ready", "ready_for_dispatch", "ready_for_delivery", "completed", "complete"].includes(s)) return "ready";
  if (qcPassed) return "ready";
  if (["qc", "quality_control", "quality-check", "inspection", "checking"].includes(s)) return "qc";
  if (["in_progress", "in-progress", "processing", "working", "production", "started"].includes(s)) return "in_progress";
  return "received";
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const url = new URL(req.url);
    let query = url.searchParams.get("tracking_code") || url.searchParams.get("case_number") || "";
    if (!query && req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      query = (body?.tracking_code || body?.case_number || "").toString();
    }
    query = query.trim();
    if (!query) {
      return new Response(JSON.stringify({ success: false, error: "Missing tracking number" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const columns =
      "case_number, tracking_code, patient_name, work_type_name, status, received_date, due_date, delivered_date, started_date, completed_date, qc_passed, qc_passed_at, selected_teeth, shade, tracking_number, courier_name";

    // Try tracking_code first, then fall back to case_number
    let { data, error } = await supabase
      .from("ld_cases")
      .select(columns)
      .ilike("tracking_code", query)
      .maybeSingle();

    if (!data && !error) {
      const fallback = await supabase
        .from("ld_cases")
        .select(columns)
        .ilike("case_number", query)
        .maybeSingle();
      data = fallback.data;
      error = fallback.error;
    }

    if (error) throw error;
    if (!data) {
      return new Response(JSON.stringify({ success: false, error: "Case not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const currentStage = mapStage(data.status, data.delivered_date, data.qc_passed);
    const currentIndex = STAGES.findIndex((s) => s.key === currentStage);

    const timeline = STAGES.map((s, i) => ({
      key: s.key,
      label: s.label,
      state: i < currentIndex ? "done" : i === currentIndex ? "current" : "pending",
    }));

    return new Response(
      JSON.stringify({
        success: true,
        case: {
          case_number: data.case_number,
          tracking_code: data.tracking_code,
          patient_name: data.patient_name,
          work_type: data.work_type_name,
          shade: data.shade,
          selected_teeth: data.selected_teeth,
          received_date: data.received_date,
          due_date: data.due_date,
          started_date: data.started_date,
          completed_date: data.completed_date,
          delivered_date: data.delivered_date,
          qc_passed_at: data.qc_passed_at,
          tracking_number: data.tracking_number,
          courier_name: data.courier_name,
          current_stage: currentStage,
          current_label: STAGES[currentIndex].label,
          timeline,
        },
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(JSON.stringify({ success: false, error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
