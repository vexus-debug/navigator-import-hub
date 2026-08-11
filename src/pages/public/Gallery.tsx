import { useState } from "react";
import { X } from "lucide-react";
import zirconia from "@/assets/zirconia-crown.jpg.asset.json";
import metalCrowns from "@/assets/metal-crowns.jpg.asset.json";
import crownWork from "@/assets/crown-work.jpg.asset.json";
import veneers from "@/assets/veneers.jpg.asset.json";
import toothPrep from "@/assets/tooth-prep.jpg.asset.json";
import prepModel from "@/assets/prep-model.jpg.asset.json";
import articulator from "@/assets/denture-articulator.jpg.asset.json";
import furnace from "@/assets/furnace.jpg.asset.json";

const CASES = [
  { img: zirconia.url, tag: "Zirconia", title: "Full-arch zirconia try-in", note: "Layered A2 · lower jaw" },
  { img: veneers.url, tag: "Aesthetic", title: "Anterior veneer trio", note: "Pressed e.max · shade B1" },
  { img: metalCrowns.url, tag: "PFM", title: "Cast Co-Cr bridge substructure", note: "35-37 posterior span" },
  { img: crownWork.url, tag: "Aesthetic", title: "Anterior crown on cast model", note: "Layered lithium-disilicate" },
  { img: articulator.url, tag: "Denture", title: "Complete denture — articulated", note: "Heat-cured PMMA · pink 34" },
  { img: toothPrep.url, tag: "Ortho", title: "Fixed ortho case model", note: "Pre-fabrication study" },
  { img: prepModel.url, tag: "PFM", title: "Working cast — anterior prep", note: "Two-unit fixed bridge" },
  { img: furnace.url, tag: "Studio", title: "Sintering furnace at 1500 °C", note: "Zirconia final densification" },
];

const TAGS = ["All", ...Array.from(new Set(CASES.map((c) => c.tag)))];

export default function Gallery() {
  const [tag, setTag] = useState("All");
  const [open, setOpen] = useState<null | (typeof CASES)[number]>(null);

  const filtered = tag === "All" ? CASES : CASES.filter((c) => c.tag === tag);

  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Case gallery</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">Work fabricated in the Inductance studio.</h1>
        <p className="mt-6 text-[hsl(var(--idls-slate))] max-w-2xl leading-relaxed">
          Selected photographs of restorations and studio operations. Patient-identifying imagery
          is only published with signed consent.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-10">
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button key={t} onClick={() => setTag(t)}
              className={`h-9 px-4 rounded-full text-xs font-medium tracking-wide border transition ${tag === t ? "bg-[hsl(var(--idls-charcoal))] text-white border-[hsl(var(--idls-charcoal))]" : "bg-white text-[hsl(var(--idls-slate))] border-[hsl(var(--idls-line))] hover:border-[hsl(var(--idls-charcoal))]"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {filtered.map((c) => (
            <button key={c.img + c.title} onClick={() => setOpen(c)}
              className="mb-4 block w-full break-inside-avoid group text-left">
              <div className="rounded-3xl overflow-hidden border border-[hsl(var(--idls-line))] bg-white">
                <img src={c.img} alt={c.title} className="w-full h-auto object-cover transition-transform duration-[900ms] group-hover:scale-[1.03]" />
                <div className="p-4">
                  <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-saffron))]">{c.tag}</div>
                  <div className="mt-1 text-sm font-medium">{c.title}</div>
                  <div className="mt-0.5 text-xs text-[hsl(var(--idls-slate))]">{c.note}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {open && (
        <div onClick={() => setOpen(null)} className="fixed inset-0 z-[60] bg-[hsl(var(--idls-charcoal))]/85 backdrop-blur-sm grid place-items-center p-4">
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} aria-label="Close" className="absolute -top-3 -right-3 h-10 w-10 grid place-items-center rounded-full bg-white shadow">
              <X className="h-5 w-5" />
            </button>
            <img src={open.img} alt={open.title} className="rounded-2xl w-full max-h-[80vh] object-contain bg-black" />
            <div className="mt-4 text-white">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-white/60">{open.tag}</div>
              <div className="mt-1 font-serif text-xl">{open.title}</div>
              <div className="text-sm text-white/70">{open.note}</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
