import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

type Seed = {
  email: string;
  password: string;
  fullName: string;
  role: string;
  ldRole: string;
  seniority?: string;
};

const SEEDS: Seed[] = [
  { email: "director@idmlab.com.ng",   password: "Idm@2026Dir", fullName: "Director",         role: "lab_director",     ldRole: "Director" },
  { email: "reception@idmlab.com.ng",  password: "Rec@2026Lab", fullName: "Receptionist",     role: "lab_receptionist", ldRole: "Receptionist" },
  { email: "seniortech@idmlab.com.ng", password: "Tech@2026Sr", fullName: "Senior Technician",role: "lab_technician",   ldRole: "Senior Technician", seniority: "senior" },
  { email: "tech01@idmlab.com.ng",     password: "Tech01@26",   fullName: "Technician 01",    role: "lab_technician",   ldRole: "Technician" },
  { email: "tech02@idmlab.com.ng",     password: "Tech02@26",   fullName: "Technician 02",    role: "lab_technician",   ldRole: "Technician" },
  { email: "tech03@idmlab.com.ng",     password: "Tech03@26",   fullName: "Technician 03",    role: "lab_technician",   ldRole: "Technician" },
  { email: "tech04@idmlab.com.ng",     password: "Tech04@26",   fullName: "Technician 04",    role: "lab_technician",   ldRole: "Technician" },
  { email: "tech05@idmlab.com.ng",     password: "Tech05@26",   fullName: "Technician 05",    role: "lab_technician",   ldRole: "Technician" },
  { email: "tech06@idmlab.com.ng",     password: "Tech06@26",   fullName: "Technician 06",    role: "lab_technician",   ldRole: "Technician" },
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  const admin = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const results: any[] = [];

  for (const s of SEEDS) {
    try {
      // Find existing user by listing (paginated). Use admin.listUsers with email filter workaround.
      let userId: string | null = null;
      const { data: existing } = await admin.auth.admin.listUsers({ page: 1, perPage: 200 });
      const found = existing?.users?.find((u) => (u.email || "").toLowerCase() === s.email.toLowerCase());
      if (found) {
        userId = found.id;
        // Reset password just in case
        await admin.auth.admin.updateUserById(found.id, { password: s.password, email_confirm: true });
      } else {
        const { data: created, error: createErr } = await admin.auth.admin.createUser({
          email: s.email,
          password: s.password,
          email_confirm: true,
          user_metadata: { full_name: s.fullName },
        });
        if (createErr || !created?.user) {
          results.push({ email: s.email, ok: false, error: createErr?.message || "create failed" });
          continue;
        }
        userId = created.user.id;
      }

      // Ensure role
      const { data: existingRole } = await admin
        .from("user_roles")
        .select("id")
        .eq("user_id", userId)
        .eq("role", s.role)
        .maybeSingle();
      if (!existingRole) {
        await admin.from("user_roles").insert({ user_id: userId, role: s.role });
      }

      // Ensure ld_staff record
      const { data: existingStaff } = await admin
        .from("ld_staff")
        .select("id")
        .eq("user_id", userId)
        .maybeSingle();
      if (existingStaff) {
        await admin.from("ld_staff").update({
          full_name: s.fullName,
          email: s.email,
          role: s.ldRole,
          seniority_level: s.seniority ?? null,
          status: "active",
        }).eq("id", existingStaff.id);
      } else {
        await admin.from("ld_staff").insert({
          user_id: userId,
          full_name: s.fullName,
          email: s.email,
          role: s.ldRole,
          seniority_level: s.seniority ?? null,
          status: "active",
        });
      }

      results.push({ email: s.email, ok: true, user_id: userId });
    } catch (e: any) {
      results.push({ email: s.email, ok: false, error: e?.message || String(e) });
    }
  }

  return new Response(JSON.stringify({ results }, null, 2), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
