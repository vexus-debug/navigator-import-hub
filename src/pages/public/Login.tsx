import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { usePublicAuth } from "@/hooks/usePublicAuth";

export default function Login() {
  const nav = useNavigate();
  const { login } = usePublicAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    try {
      await login(String(fd.get("email")), String(fd.get("password")));
      nav("/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-[80vh] grid lg:grid-cols-2">
      <div className="hidden lg:flex relative bg-[hsl(var(--idls-charcoal))] text-white p-14 flex-col justify-between">
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_20%_30%,white_1px,transparent_1px)] bg-[length:22px_22px]" />
        <div className="relative">
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-white/60">Clinician portal</div>
          <h1 className="mt-4 font-serif text-4xl leading-tight max-w-md">Sign in to your Inductance account.</h1>
          <p className="mt-4 text-white/70 max-w-md">
            File cases, track fabrication, download invoices and reorder from your shade history —
            all saved locally on this device.
          </p>
        </div>
        <div className="relative text-xs text-white/50">
          Accounts on this website are stored in your browser only. No personal data leaves your device.
        </div>
      </div>

      <div className="grid place-items-center p-8 md:p-14">
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-5">
          <div>
            <h2 className="font-serif text-3xl">Welcome back</h2>
            <p className="mt-2 text-sm text-[hsl(var(--idls-slate))]">Enter your details to continue.</p>
          </div>

          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">Email</label>
            <input name="email" type="email" required className="mt-2 w-full h-12 rounded-xl border border-[hsl(var(--idls-line))] bg-white px-4 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">Password</label>
            <input name="password" type="password" required className="mt-2 w-full h-12 rounded-xl border border-[hsl(var(--idls-line))] bg-white px-4 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]" />
          </div>

          {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">{error}</div>}

          <button disabled={loading} className="w-full h-12 rounded-xl bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium hover:bg-black transition disabled:opacity-60">
            {loading ? "Signing in…" : "Sign in"}
          </button>

          <div className="text-sm text-[hsl(var(--idls-slate))] text-center">
            New here? <Link to="/register" className="text-[hsl(var(--idls-charcoal))] underline underline-offset-4">Create an account</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
