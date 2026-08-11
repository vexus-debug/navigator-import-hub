const STAGES = [
  { day: "Day 0", title: "Case intake & disinfection", body: "Impression / scan arrives, is logged with a case ID, cross-infection cleaned and audited for accuracy. A digital case sheet is opened and shared with you." },
  { day: "Day 1", title: "Model work & articulation", body: "Type-IV stone pour or printed model, ditched dies, articulated with your bite record or facebow transfer, margins ink-marked under magnification." },
  { day: "Day 2", title: "Design & wax-up", body: "Analog wax-up or CAD design against the treatment plan. Anterior aesthetic cases receive a photographic wax-up for your approval before fabrication." },
  { day: "Day 3", title: "Fabrication", body: "Milling for zirconia, pressing for e.max, casting for Co-Cr / noble alloys, or 3D printing for models and splints — matched to the material the case demands." },
  { day: "Day 4", title: "Ceramic layering", body: "Opaquing, dentine and enamel layering under corrected daylight lamps, cross-referenced against your shade photograph. Second technician sign-off." },
  { day: "Day 5", title: "QC & dispatch", body: "Occlusion verified on the articulator, contact points checked, photographic record filed, sealed and dispatched with tracking to your clinic." },
];

export default function Process() {
  return (
    <>
      <section className="max-w-5xl mx-auto px-6 pt-16 md:pt-24">
        <div className="text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]">Our workflow</div>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl leading-[1.05]">Six stations. One documented case file.</h1>
        <p className="mt-6 text-[hsl(var(--idls-slate))] max-w-3xl leading-relaxed">
          Every case moves through the same six stations regardless of scope. You receive
          progress updates at each stage via WhatsApp or the clinician portal.
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 mt-14 mb-10">
        <ol className="relative border-l border-[hsl(var(--idls-line))] pl-8 space-y-10">
          {STAGES.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-[41px] top-1 h-6 w-6 rounded-full bg-white border-2 border-[hsl(var(--idls-saffron))] grid place-items-center text-[11px] font-semibold text-[hsl(var(--idls-saffron))]">
                {i + 1}
              </span>
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">{s.day}</div>
              <h3 className="mt-1 font-serif text-xl">{s.title}</h3>
              <p className="mt-2 text-[hsl(var(--idls-slate))] leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
