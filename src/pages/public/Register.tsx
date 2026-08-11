import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePublicAuth } from "@/hooks/usePublicAuth";

export default function Register() {
  const nav = useNavigate();
  const { register } = usePublicAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await register({
        name: String(fd.get("name")),
        email: String(fd.get("email")),
        phone: String(fd.get("phone") || ""),
        role: String(fd.get("role")) as "patient" | "clinician",
        password: String(fd.get("password")),
      });
      nav("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-[80vh] grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-[var(--gradient-brand)] text-white p-14 flex-col justify-between">
        <div className="relative">
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-white/70">Open an account</div>
          <h1 className="mt-4 font-serif text-4xl leading-tight max-w-md">Save cases, shade history and dispatch preferences.</h1>
          <p className="mt-4 text-white/85 max-w-md">
            Accounts are stored on your device. You can register as a referring clinician or as a
            patient enquiring about a personal case.
          </p>
        </div>
      </div>

      <div className="grid place-items-center p-8 md:p-14">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
          <div>
            <h2 className="font-serif text-3xl">Create your account</h2>
            <p className="mt-2 text-sm text-[hsl(var(--idls-slate))]">Takes less than a minute.</p>
          </div>

          <Field label="Full name" name="name" required />
          <Field label="Email" name="email" type="email" required />
          <Field label="Phone (optional)" name="phone" type="tel" />

          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">I am a</label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {["clinician", "patient"].map((r) => (
                <label key={r} className="cursor-pointer">
                  <input type="radio" name="role" value={r} defaultChecked={r === "clinician"} className="peer sr-only" />
                  <div className="h-11 rounded-xl border border-[hsl(var(--idls-line))] grid place-items-center text-sm capitalize peer-checked:bg-[hsl(var(--idls-charcoal))] peer-checked:text-white peer-checked:border-[hsl(var(--idls-charcoal))] transition">
                    {r}
                  </div>
                </label>
              ))}
            </div>
          </div>

          <Field label="Password" name="password" type="password" required />

          {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

          <button disabled={loading} className="w-full h-12 rounded-xl bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium hover:bg-black transition disabled:opacity-60">
            {loading ? "Creating…" : "Create account"}
          </button>

          <div className="text-sm text-[hsl(var(--idls-slate))] text-center">
            Already have an account? <Link to="/login" className="text-[hsl(var(--idls-charcoal))] underline underline-offset-4">Sign in</Link>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">{label}</label>
      <input name={name} type={type} required={required} className="mt-2 w-full h-12 rounded-xl border border-[hsl(var(--idls-line))] bg-white px-4 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]" />
    </div>
  );
}
