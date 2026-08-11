import { Link } from "react-router-dom";

export default function ForClinicians() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">For clinicians</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">A working partnership, not a drop-box.</h1>
        <p className="mt-6 text-[hsl(var(--idls-slate))] max-w-3xl leading-relaxed">
          Clinicians who work with Inductance get direct access to the technician on the case,
          documented turnaround times, and a written guarantee on every fixed restoration.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-14 grid md:grid-cols-2 gap-6">
        {[
          { t: "Named technician per case", b: "You know who is on the wax-up, the ceramic layering and the QC. No anonymous production line." },
          { t: "Written 24-month guarantee", b: "Every fixed prosthetic ships with a warranty against fabrication defect — remake free of charge inside 24 months." },
          { t: "Photographic shade record", b: "We photograph every anterior case at try-in and glaze. Records are kept 24 months for future matching." },
          { t: "Pickup & dispatch in Abuja", b: "Free pickup and delivery inside the FCT for registered clinics. Nationwide dispatch by courier with tracking." },
          { t: "Digital case portal", b: "Sign into your account to file a case sheet, track fabrication and download invoices — all saved to your device." },
          { t: "Rush service on request", b: "24-hour crown and 48-hour bridge turnaround available when the case allows it. Ask before impression." },
        ].map((c) => (
          <div key={c.t} className="rounded-3xl border border-[hsl(var(--idls-line))] bg-white p-8">
            <h3 className="font-serif text-xl">{c.t}</h3>
            <p className="mt-3 text-[hsl(var(--idls-slate))] leading-relaxed">{c.b}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 my-24">
        <div className="rounded-3xl bg-[var(--gradient-brand-soft)] border border-[hsl(var(--idls-line))] p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl">Open a clinician account</h2>
            <p className="mt-3 text-[hsl(var(--idls-slate))]">
              File case sheets, save shade preferences and reorder from history. Accounts are
              saved locally on your device — no complex onboarding.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/register" className="h-12 px-6 rounded-full bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium grid place-items-center hover:bg-black">Create account</Link>
            <Link to="/login" className="h-12 px-6 rounded-full border border-[hsl(var(--idls-charcoal))] text-sm font-medium grid place-items-center hover:bg-white">Sign in</Link>
          </div>
        </div>
      </section>
    </>
  );
}
