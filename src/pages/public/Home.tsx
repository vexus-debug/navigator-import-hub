import { Link } from "react-router-dom";
import { ArrowUpRight, ShieldCheck, Timer, Layers, Microscope } from "lucide-react";
import zirconia from "@/assets/zirconia-crown.jpg.asset.json";
import metalCrowns from "@/assets/metal-crowns.jpg.asset.json";
import crownWork from "@/assets/crown-work.jpg.asset.json";
import veneers from "@/assets/veneers.jpg.asset.json";
import furnace from "@/assets/furnace.jpg.asset.json";
import articulator from "@/assets/denture-articulator.jpg.asset.json";
import prepModel from "@/assets/prep-model.jpg.asset.json";
import toothPrep from "@/assets/tooth-prep.jpg.asset.json";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-24 h-[520px] w-[520px] rounded-full bg-[hsl(var(--idls-saffron-soft))] blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-[520px] w-[520px] rounded-full bg-[hsl(var(--idls-green-soft))] blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--idls-line))] bg-white/70 backdrop-blur px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">
              <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--idls-green))]" /> Verified dental laboratory · Abuja, Nigeria
            </div>
            <h1 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05] text-[hsl(var(--idls-charcoal))]">
              Precision-crafted prosthetics for the clinicians restoring{" "}
              <span className="italic text-[hsl(var(--idls-saffron))]">smiles</span>,{" "}
              <span className="italic text-[hsl(var(--idls-green))]">function</span> and dignity.
            </h1>
            <p className="mt-6 text-[17px] leading-relaxed text-[hsl(var(--idls-slate))] max-w-xl">
              Inductance Dental & Maxillofacial Laboratory fabricates dentures, crowns and bridges,
              orthodontic appliances and maxillofacial devices to the tolerances your patients deserve —
              hand-finished by ceramists trained in the classical waxing tradition.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium hover:bg-black transition">
                Submit a case <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-[hsl(var(--idls-line))] bg-white text-sm font-medium hover:border-[hsl(var(--idls-charcoal))] transition">
                Explore services
              </Link>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { k: "15+ yrs", v: "Studio experience" },
                { k: "48 h", v: "Average crown turnaround" },
                { k: "6 disciplines", v: "Prosthetic specialties" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="font-serif text-2xl text-[hsl(var(--idls-charcoal))]">{s.k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-[hsl(var(--idls-slate))]">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[540px]">
              <img src={zirconia.url} alt="Full-arch zirconia try-in" className="col-span-4 row-span-4 rounded-3xl object-cover w-full h-full shadow-[var(--shadow-clinical)]" />
              <img src={furnace.url} alt="Porcelain sintering furnace" className="col-span-2 row-span-3 rounded-3xl object-cover w-full h-full shadow-[var(--shadow-clinical)]" />
              <img src={metalCrowns.url} alt="PFM bridge substructure" className="col-span-2 row-span-3 rounded-3xl object-cover w-full h-full shadow-[var(--shadow-clinical)]" />
              <img src={veneers.url} alt="Anterior veneers" className="col-span-4 row-span-2 rounded-3xl object-cover w-full h-full shadow-[var(--shadow-clinical)]" />
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white border border-[hsl(var(--idls-line))] p-4 shadow-[var(--shadow-clinical)] hidden md:block">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">Case #IDL-2418</div>
              <div className="mt-1 text-sm font-medium">3-unit anterior zirconia bridge</div>
              <div className="mt-2 h-1 w-40 bg-[hsl(var(--idls-line))] rounded-full overflow-hidden">
                <div className="h-full w-4/5 rounded-full bg-[var(--gradient-brand)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-5">
          {[
            { icon: Microscope, title: "Analog + digital", body: "Wax-up, pressed ceramic, milled zirconia and 3D-printed models — one lab, both traditions." },
            { icon: ShieldCheck, title: "Biocompatible only", body: "Certified alloys, IPS e.max, BruxZir and heat-cured PMMA sourced from tracked suppliers." },
            { icon: Timer, title: "Predictable turnaround", body: "Single crowns 48 h. Full-arch dentures in 10 working days from final impression." },
            { icon: Layers, title: "Documented every step", body: "Photographic shade records and shrink-wrapped delivery for every case leaving the lab." },
          ].map((p) => (
            <div key={p.title} className="group relative rounded-3xl border border-[hsl(var(--idls-line))] bg-white p-6 hover:border-[hsl(var(--idls-charcoal))] transition-all duration-500 hover:-translate-y-1">
              <div className="h-11 w-11 rounded-2xl bg-[hsl(var(--idls-saffron-soft))] grid place-items-center text-[hsl(var(--idls-saffron))]">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-lg">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--idls-slate))]">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-[hsl(var(--idls-line))]">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">What we fabricate</div>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl max-w-xl">Six prosthetic disciplines under one Abuja roof</h2>
            </div>
            <Link to="/services" className="text-sm font-medium inline-flex items-center gap-1 text-[hsl(var(--idls-charcoal))] hover:text-[hsl(var(--idls-saffron))]">
              View full catalogue <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {DISCIPLINES.map((d) => (
              <article key={d.title} className="group rounded-3xl overflow-hidden border border-[hsl(var(--idls-line))] bg-[hsl(var(--idls-bone))] hover:bg-white transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={d.img} alt={d.title} className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">{d.tag}</div>
                  <h3 className="mt-2 font-serif text-xl">{d.title}</h3>
                  <p className="mt-2 text-sm text-[hsl(var(--idls-slate))] leading-relaxed">{d.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Our workflow</div>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl">From impression to insertion, choreographed.</h2>
            <p className="mt-5 text-[hsl(var(--idls-slate))] leading-relaxed">
              Every case moves through six documented stations. You get shade photographs at try-in,
              a QR-tracked bag at dispatch, and a lab technician on WhatsApp until the restoration
              is seated in the mouth.
            </p>
            <Link to="/process" className="mt-8 inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[hsl(var(--idls-line))] text-sm font-medium hover:border-[hsl(var(--idls-charcoal))]">
              Walk the full workflow <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <ol className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {WORKFLOW.map((w, i) => (
              <li key={w.title} className="relative rounded-2xl bg-white border border-[hsl(var(--idls-line))] p-5">
                <div className="flex items-start gap-4">
                  <div className="font-serif text-2xl text-[hsl(var(--idls-saffron))] w-8">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <h4 className="font-medium">{w.title}</h4>
                    <p className="mt-1 text-sm text-[hsl(var(--idls-slate))] leading-relaxed">{w.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="relative overflow-hidden rounded-[36px] bg-[hsl(var(--idls-charcoal))] text-white p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_20%_30%,white_1px,transparent_1px)] bg-[length:22px_22px]" />
          <div className="relative">
            <h2 className="font-serif text-3xl md:text-4xl leading-tight">
              Bring your next case to a lab that answers.
            </h2>
            <p className="mt-4 text-white/70 max-w-md">
              Sign in as a clinician to file digital case sheets, track fabrication, download
              invoices and reorder from your shade history.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="inline-flex items-center gap-2 h-12 px-6 rounded-full bg-white text-[hsl(var(--idls-charcoal))] text-sm font-medium hover:bg-white/90">
                Open a clinician account
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-white/25 text-sm font-medium hover:bg-white/10">
                Talk to the lab
              </Link>
            </div>
          </div>
          <div className="relative grid grid-cols-3 gap-3">
            <img src={crownWork.url} alt="" className="rounded-2xl aspect-square object-cover col-span-2 row-span-2" />
            <img src={articulator.url} alt="" className="rounded-2xl aspect-square object-cover" />
            <img src={toothPrep.url} alt="" className="rounded-2xl aspect-square object-cover" />
            <img src={prepModel.url} alt="" className="rounded-2xl aspect-square object-cover col-span-2" />
          </div>
        </div>
      </section>
    </>
  );
}

const DISCIPLINES = [
  { tag: "Removable", title: "Complete & partial dentures", body: "Heat-cured PMMA bases with anatomic tooth setting, cast Co-Cr frameworks and flexible thermoplastics.", img: articulator.url },
  { tag: "Fixed · Ceramic", title: "Zirconia & e.max crowns", body: "Monolithic and layered zirconia crowns, veneers and 3–14 unit bridges milled and hand-glazed in-house.", img: zirconia.url },
  { tag: "Fixed · Metal-ceramic", title: "PFM crowns & bridges", body: "Precision-cast noble and non-precious alloys, opaqued and porcelain-stacked to shade-matched photographs.", img: metalCrowns.url },
  { tag: "Aesthetic", title: "Veneers & anterior work", body: "Refractory and pressed lithium disilicate veneers, diagnostic wax-ups and shade migration studies.", img: veneers.url },
  { tag: "Orthodontic", title: "Retainers & appliances", body: "Hawley, Essix and functional appliances, plus post-treatment retainers and habit-breakers.", img: toothPrep.url },
  { tag: "Maxillofacial", title: "Surgical & facial prosthetics", body: "Post-resection obturators, splints, occlusal guards and cosmetic maxillofacial restorations.", img: crownWork.url },
];

const WORKFLOW = [
  { title: "Case intake", body: "Digital case sheet, shade photography and impression audit before the case enters production." },
  { title: "Model work", body: "Poured or printed models, articulation with facebow reference and margin ink-marking." },
  { title: "Wax-up / design", body: "Analog wax-up or CAD design signed off against the treatment plan and occlusion." },
  { title: "Fabrication", body: "Milling, pressing, casting or 3D printing — matched to the material the case demands." },
  { title: "Ceramic layering", body: "Stain and glaze under natural light, cross-checked with the clinician's shade photos." },
  { title: "QC & dispatch", body: "Occlusion check on the articulator, photo record, sealed and dispatched with tracking." },
];
