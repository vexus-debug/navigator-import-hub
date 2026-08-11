import furnace from "@/assets/furnace.jpg.asset.json";
import articulator from "@/assets/denture-articulator.jpg.asset.json";
import zirconia from "@/assets/zirconia-crown.jpg.asset.json";

export default function About() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">About the laboratory</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">
          A specialised Nigerian laboratory devoted to the quiet craft of prosthetic dentistry.
        </h1>
        <p className="mt-6 text-[17px] leading-relaxed text-[hsl(var(--idls-slate))] max-w-3xl">
          Inductance Dental & Maxillofacial Laboratory was established in Karu, Abuja to give
          Nigerian clinicians a domestic partner they can trust with their most demanding
          restorative work. We fabricate dentures, crowns and bridges, orthodontic appliances and
          maxillofacial prostheses — every case hand-finished by a technician whose name you can
          call.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-16 grid md:grid-cols-3 gap-4">
        <img src={furnace.url} alt="Sintering furnace" className="rounded-3xl h-72 md:h-96 object-cover w-full" />
        <img src={articulator.url} alt="Articulated full-arch denture" className="rounded-3xl h-72 md:h-96 object-cover w-full md:mt-10" />
        <img src={zirconia.url} alt="Layered zirconia try-in" className="rounded-3xl h-72 md:h-96 object-cover w-full" />
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-24 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif text-3xl">Our practice</h2>
          <p className="mt-4 text-[hsl(var(--idls-slate))] leading-relaxed">
            We work exclusively with licensed dentists, prosthodontists, orthodontists and
            maxillofacial surgeons. Every restoration leaving Inductance is documented with
            shade photography, a written margin report, and a QC signature. Communication
            happens on the channels clinicians already use — WhatsApp, email, or the
            clinician portal you sign into on this website.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-3xl">Our standards</h2>
          <ul className="mt-4 space-y-3 text-[hsl(var(--idls-slate))]">
            {[
              "Only certified biocompatible materials — IPS e.max, BruxZir, Wironit Co-Cr, heat-cured PMMA.",
              "Cross-infection protocol on every incoming impression: enzymatic clean, disinfect, dry.",
              "Two-technician sign-off on every ceramic case before dispatch.",
              "Photographic shade record kept for 24 months for every anterior restoration.",
              "Written 24-month guarantee on all fixed prosthetics against fabrication defect.",
            ].map((s) => (
              <li key={s} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[hsl(var(--idls-saffron))] shrink-0" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-24">
        <div className="rounded-3xl border border-[hsl(var(--idls-line))] bg-white p-10 grid md:grid-cols-4 gap-8">
          {[
            { k: "2010", v: "Studio founded in Karu" },
            { k: "12", v: "Trained technicians" },
            { k: "180+", v: "Referring clinicians" },
            { k: "10 000+", v: "Cases delivered" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-serif text-3xl text-[hsl(var(--idls-charcoal))]">{s.k}</div>
              <div className="mt-1 text-sm text-[hsl(var(--idls-slate))]">{s.v}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
