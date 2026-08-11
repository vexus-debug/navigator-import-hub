import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { usePublicAuth } from "@/hooks/usePublicAuth";
import { LogOut, Trash2 } from "lucide-react";

const REQUESTS_KEY = "idls.public.contactRequests";

type CaseRequest = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  service: string;
  message: string;
};

export default function Account() {
  const { user, logout } = usePublicAuth();
  const [requests, setRequests] = useState<CaseRequest[]>([]);

  useEffect(() => {
    try {
      setRequests(JSON.parse(localStorage.getItem(REQUESTS_KEY) || "[]"));
    } catch {
      setRequests([]);
    }
  }, []);

  if (!user) return <Navigate to="/login" replace />;

  const mine = requests.filter((r) => r.email.toLowerCase() === user.email.toLowerCase());

  function remove(id: string) {
    const next = requests.filter((r) => r.id !== id);
    setRequests(next);
    localStorage.setItem(REQUESTS_KEY, JSON.stringify(next));
  }

  return (
    <section className="max-w-6xl mx-auto px-6 pt-16 md:pt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Your account</div>
          <h1 className="mt-3 font-serif text-4xl">Hello, {user.name.split(" ")[0]}</h1>
          <p className="mt-2 text-[hsl(var(--idls-slate))] capitalize">{user.role} · {user.email}</p>
        </div>
        <button onClick={logout} className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[hsl(var(--idls-line))] bg-white text-sm font-medium hover:bg-white/70">
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-4">
        {[
          { k: mine.length.toString(), v: "Requests on file" },
          { k: user.role === "clinician" ? "Clinician" : "Patient", v: "Account type" },
          { k: new Date(user.createdAt).toLocaleDateString(), v: "Member since" },
        ].map((s) => (
          <div key={s.v} className="rounded-2xl border border-[hsl(var(--idls-line))] bg-white p-6">
            <div className="font-serif text-2xl">{s.k}</div>
            <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[hsl(var(--idls-slate))]">{s.v}</div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-2xl">Your case requests</h2>
          <Link to="/contact" className="text-sm font-medium text-[hsl(var(--idls-charcoal))] hover:text-[hsl(var(--idls-saffron))]">+ New request</Link>
        </div>

        {mine.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[hsl(var(--idls-line))] bg-white p-10 text-center text-[hsl(var(--idls-slate))]">
            No requests filed yet. <Link to="/contact" className="text-[hsl(var(--idls-charcoal))] underline underline-offset-4">Submit your first case</Link>.
          </div>
        ) : (
          <div className="space-y-3">
            {mine.map((r) => (
              <div key={r.id} className="rounded-2xl border border-[hsl(var(--idls-line))] bg-white p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-saffron))]">{r.service}</div>
                    <div className="mt-1 text-sm text-[hsl(var(--idls-slate))]">{new Date(r.createdAt).toLocaleString()}</div>
                    <p className="mt-3 text-sm leading-relaxed">{r.message}</p>
                  </div>
                  <button onClick={() => remove(r.id)} aria-label="Delete" className="h-9 w-9 grid place-items-center rounded-full hover:bg-[hsl(var(--idls-bone))]">
                    <Trash2 className="h-4 w-4 text-[hsl(var(--idls-slate))]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
