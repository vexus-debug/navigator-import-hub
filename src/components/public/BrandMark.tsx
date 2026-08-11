import logoAsset from "@/assets/logo.png.asset.json";
import { Link } from "react-router-dom";

export function BrandMark() {
  return (
    <Link to="/" className="flex items-center gap-3 group">
      <img
        src={logoAsset.url}
        alt="Inductance Dental Laboratory Services logo"
        className="h-11 w-11 object-contain shrink-0 transition-transform group-hover:rotate-[8deg]"
      />
      <div className="leading-tight">
        <div className="font-serif font-semibold text-[15px] text-[hsl(var(--idls-charcoal))]">
          Inductance Dental
        </div>
        <div className="text-[10.5px] uppercase tracking-[0.22em] text-[hsl(var(--idls-slate))]">
          & Maxillofacial Lab
        </div>
      </div>
    </Link>
  );
}
