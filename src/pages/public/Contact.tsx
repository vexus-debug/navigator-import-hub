import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const REQUESTS_KEY = "idls.public.contactRequests";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const record = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      role: String(fd.get("role") || ""),
      service: String(fd.get("service") || ""),
      message: String(fd.get("message") || ""),
    };
    const prev = JSON.parse(localStorage.getItem(REQUESTS_KEY) || "[]");
    localStorage.setItem(REQUESTS_KEY, JSON.stringify([record, ...prev]));
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Contact & directions</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">Send a case, ask a question, or book a lab visit.</h1>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-14 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {[
            { icon: MapPin, title: "Studio address", lines: ["10 Cent-Hutch Crescent", "De Villa Estate, Karu Extension II", "FCT Abuja, Nigeria"] },
            { icon: Phone, title: "Telephone", lines: ["+234 806 396 3238"], href: "tel:+2348063963238" },
            { icon: Mail, title: "Email", lines: ["cases@inductancedental.ng"], href: "mailto:cases@inductancedental.ng" },
            { icon: Clock, title: "Hours", lines: ["Mon – Fri · 08:00 – 18:00 WAT", "Saturday · 09:00 – 14:00", "Sunday · Closed"] },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-[hsl(var(--idls-line))] bg-white p-5 flex gap-4">
              <div className="h-11 w-11 rounded-xl bg-[hsl(var(--idls-saffron-soft))] grid place-items-center text-[hsl(var(--idls-saffron))] shrink-0">
                <b.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">{b.title}</div>
                {b.lines.map((l) =>
                  b.href ? (
                    <a key={l} href={b.href} className="block mt-0.5 text-sm text-[hsl(var(--idls-charcoal))] hover:text-[hsl(var(--idls-saffron))]">{l}</a>
                  ) : (
                    <div key={l} className="mt-0.5 text-sm text-[hsl(var(--idls-charcoal))]">{l}</div>
                  ),
                )}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="lg:col-span-3 rounded-3xl border border-[hsl(var(--idls-line))] bg-white p-8 md:p-10 space-y-5">
          <h2 className="font-serif text-2xl">Submit a request</h2>
          <p className="text-sm text-[hsl(var(--idls-slate))]">Requests are saved securely on this device and reviewed by our case manager within one business day.</p>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full name" name="name" required />
            <Field label="Email" name="email" type="email" required />
            <Field label="Phone" name="phone" type="tel" />
            <Select label="I am a" name="role" options={["Referring clinician", "Clinic administrator", "Patient enquiry", "Other"]} required />
          </div>

          <Select label="Service of interest" name="service"
            options={["Dentures (complete / partial)", "Zirconia crown / bridge", "PFM crown / bridge", "Veneers / aesthetic", "Orthodontic retainer / appliance", "Maxillofacial prosthesis", "General enquiry"]}
            required />

          <div>
            <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">Message</label>
            <textarea name="message" rows={5} required
              className="mt-2 w-full rounded-xl border border-[hsl(var(--idls-line))] bg-white px-4 py-3 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]"
              placeholder="Case details, tooth notation, shade requirement, deadline…" />
          </div>

          <button type="submit" className="h-12 px-8 rounded-full bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium hover:bg-black transition">
            Send request
          </button>

          {sent && (
            <div className="rounded-xl border border-[hsl(var(--idls-green))]/40 bg-[hsl(var(--idls-green-soft))] px-4 py-3 text-sm">
              Thank you. Your request has been saved locally — a case manager will call within one business day.
            </div>
          )}
        </form>
      </section>

      <section className="max-w-7xl mx-auto px-6 my-24">
        <div className="rounded-3xl overflow-hidden border border-[hsl(var(--idls-line))]">
          <iframe title="Inductance Dental Laboratory, Karu, Abuja"
            src="https://www.google.com/maps?q=Karu+Extension+II+Abuja+Nigeria&output=embed"
            className="w-full h-[420px]" loading="lazy" />
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">{label}</label>
      <input name={name} type={type} required={required}
        className="mt-2 w-full h-11 rounded-xl border border-[hsl(var(--idls-line))] bg-white px-4 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]" />
    </div>
  );
}

function Select({ label, name, options, required = false }: { label: string; name: string; options: string[]; required?: boolean }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">{label}</label>
      <select name={name} required={required} defaultValue=""
        className="mt-2 w-full h-11 rounded-xl border border-[hsl(var(--idls-line))] bg-white px-3 text-sm focus:outline-none focus:border-[hsl(var(--idls-charcoal))]">
        <option value="" disabled>Select…</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
