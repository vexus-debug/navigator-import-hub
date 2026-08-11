import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import articulator from "@/assets/denture-articulator.jpg.asset.json";
import zirconia from "@/assets/zirconia-crown.jpg.asset.json";
import metalCrowns from "@/assets/metal-crowns.jpg.asset.json";
import crownWork from "@/assets/crown-work.jpg.asset.json";
import veneers from "@/assets/veneers.jpg.asset.json";
import toothPrep from "@/assets/tooth-prep.jpg.asset.json";

const CATALOGUE = [
  { id: "dentures", tag: "Removable prosthodontics", title: "Complete & partial dentures", img: articulator.url,
    lead: "Heat-cured PMMA dentures with anatomic tooth setting, characterised gingiva and clinician-approved try-ins at every stage.",
    items: ["Full upper & lower conventional dentures", "Immediate dentures with surgical guide", "Cast Co-Cr partial denture frameworks", "Flexible thermoplastic partials (Valplast-type)", "Denture relines, rebases and repairs (48h turnaround)"] },
  { id: "crowns-bridges", tag: "Fixed ceramic", title: "Zirconia crowns, veneers & bridges", img: zirconia.url,
    lead: "Monolithic and layered zirconia milled in-house, hand-stained and glazed under natural daylight against your shade photograph.",
    items: ["Monolithic BruxZir crowns for posterior loads", "Layered zirconia for anterior aesthetics", "3-, 5- and full-arch zirconia bridges", "IPS e.max pressed lithium-disilicate crowns & veneers", "Custom zirconia abutments on scan bodies"] },
  { id: "pfm", tag: "Fixed metal-ceramic", title: "PFM crowns & bridges", img: metalCrowns.url,
    lead: "Precision-cast frameworks in noble, semi-precious or Co-Cr alloys, opaqued and porcelain-stacked for predictable margins.",
    items: ["Single-unit PFM crowns", "Long-span PFM bridges (up to 14 units)", "Post-and-core cast restorations", "Precision-attachment removable frameworks", "Full-metal (gold-colour) crowns on request"] },
  { id: "aesthetic", tag: "Aesthetic dentistry", title: "Veneers & anterior artistry", img: veneers.url,
    lead: "Diagnostic wax-ups, mock-ups and thin-section veneers designed around the patient's smile line and lip dynamics.",
    items: ["Refractory feldspathic veneers", "Pressed e.max veneers (0.3 – 0.5 mm)", "Diagnostic wax-ups & smile design", "Composite injection templates", "Shade migration studies for bleaching cases"] },
  { id: "ortho", tag: "Orthodontic", title: "Retainers & orthodontic appliances", img: toothPrep.url,
    lead: "Post-treatment retention and interceptive appliances, fabricated on printed models with clinician-specified activation.",
    items: ["Hawley retainers (upper & lower)", "Essix / vacuum-formed retainers", "Functional appliances — twin block, Frankel", "Habit-breakers and tongue cribs", "Nightguards & occlusal splints"] },
  { id: "maxillofacial", tag: "Maxillofacial", title: "Surgical & facial prosthetics", img: crownWork.url,
    lead: "In partnership with maxillofacial surgeons we fabricate obturators, splints and reconstructive prostheses for post-resection cases.",
    items: ["Palatal obturators (immediate & definitive)", "Surgical splints for orthognathic surgery", "TMJ occlusal appliances", "Cosmetic facial prostheses (nasal, orbital)", "Radiotherapy positioning stents"] },
];

export default function Services() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Services & prosthetics</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">
          A full-spectrum catalogue — from a single crown to a maxillofacial reconstruction.
        </h1>
        <p className="mt-6 text-[hsl(var(--idls-slate))] max-w-3xl leading-relaxed">
          Every service below is fabricated in our Karu, Abuja studio. Turnaround times are
          quoted from receipt of a clean, disinfected impression; rush service is available.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-14 space-y-10">
        {CATALOGUE.map((c, i) => (
          <article key={c.id} id={c.id}
            className={`grid lg:grid-cols-12 gap-8 items-stretch rounded-3xl overflow-hidden border border-[hsl(var(--idls-line))] bg-white ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className="lg:col-span-5 relative min-h-[280px]">
              <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="lg:col-span-7 p-8 md:p-12">
              <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-saffron))]">{c.tag}</div>
              <h2 className="mt-3 font-serif text-2xl md:text-3xl">{c.title}</h2>
              <p className="mt-4 text-[hsl(var(--idls-slate))] leading-relaxed">{c.lead}</p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {c.items.map((it) => (
                  <li key={it} className="flex gap-2 text-[hsl(var(--idls-slate))]">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[hsl(var(--idls-green))] shrink-0" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[hsl(var(--idls-charcoal))] hover:text-[hsl(var(--idls-saffron))]">
                Enquire about this service <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
