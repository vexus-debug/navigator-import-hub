import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, MapPin, LogIn, UserCircle2, LogOut } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { usePublicAuth } from "@/hooks/usePublicAuth";

const NAV = [
  { to: "/", label: "Home", section: "Overview" },
  { to: "/about", label: "About the Lab", section: "Overview" },
  { to: "/services", label: "Services & Prosthetics", section: "Clinical" },
  { to: "/gallery", label: "Case Gallery", section: "Clinical" },
  { to: "/process", label: "Our Workflow", section: "Clinical" },
  { to: "/for-clinicians", label: "For Clinicians", section: "Partners" },
  { to: "/contact", label: "Contact & Directions", section: "Partners" },
  { to: "/submit-case", label: "Submit a Case", section: "Partners" },
  { to: "/track-case", label: "Track a Case", section: "Partners" },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = usePublicAuth();

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const grouped = NAV.reduce<Record<string, typeof NAV>>((acc, item) => {
    (acc[item.section] ||= []).push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-[hsl(var(--idls-bone))] text-[hsl(var(--idls-charcoal))]">
      <div className="hidden md:block bg-[hsl(var(--idls-charcoal))] text-white/85 text-[12px]">
        <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[hsl(var(--idls-saffron))]" /> 10 Cent-Hutch Cres, De Villa Estate, Karu Ext II, FCT Abuja</span>
            <a href="tel:+2348063963238" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5 text-[hsl(var(--idls-green))]" /> +234 806 396 3238</a>
          </div>
          <span className="uppercase tracking-[0.2em] text-[10.5px] text-white/60">Mon–Sat · 08:00–18:00 WAT</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[hsl(var(--idls-line))] bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="h-10 w-10 grid place-items-center rounded-full border border-[hsl(var(--idls-line))] hover:bg-[hsl(var(--idls-saffron-soft))] transition">
              <Menu className="h-5 w-5" />
            </button>
            <BrandMark />
          </div>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[hsl(var(--idls-line))] text-sm font-medium hover:bg-white transition">
              Request a case
            </Link>
            {user ? (
              <Link to="/account" className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[hsl(var(--idls-charcoal))] text-white text-sm font-medium hover:bg-black transition">
                <UserCircle2 className="h-4 w-4" />
                <span className="max-w-[100px] truncate">{user.name.split(" ")[0]}</span>
              </Link>
            ) : null}

          </div>
        </div>
      </header>

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-[hsl(var(--idls-charcoal))]/40 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[86%] max-w-[380px] bg-white shadow-[var(--shadow-drawer)] transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "translate-x-0" : "-translate-x-full"}`}
        aria-hidden={!open}
      >
        <div className="h-full flex flex-col">
          <div className="flex items-center justify-between px-6 h-16 border-b border-[hsl(var(--idls-line))]">
            <BrandMark />
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="h-10 w-10 grid place-items-center rounded-full hover:bg-[hsl(var(--idls-bone))]">
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-6">
            {Object.entries(grouped).map(([section, items]) => (
              <div key={section} className="mb-6">
                <div className="px-3 mb-2 text-[10.5px] uppercase tracking-[0.24em] text-[hsl(var(--idls-slate))]/70">{section}</div>
                <ul className="space-y-0.5">
                  {items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        className={({ isActive }) =>
                          `group flex items-center justify-between px-3 py-3 rounded-xl text-[15px] transition-all duration-300 ${isActive ? "bg-[hsl(var(--idls-saffron-soft))] text-[hsl(var(--idls-charcoal))] font-medium" : "text-[hsl(var(--idls-slate))] hover:bg-[hsl(var(--idls-bone))] hover:text-[hsl(var(--idls-charcoal))]"}`
                        }
                      >
                        <span>{item.label}</span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="border-t border-[hsl(var(--idls-line))] p-5 space-y-3 bg-[hsl(var(--idls-bone))]">
            {user ? (
              <>
                <Link to="/account" className="flex items-center gap-3 p-3 rounded-xl bg-white border border-[hsl(var(--idls-line))]">
                  <div className="h-9 w-9 grid place-items-center rounded-full bg-[var(--gradient-brand)] text-white text-sm font-semibold">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{user.name}</div>
                    <div className="text-xs text-[hsl(var(--idls-slate))] truncate">{user.email}</div>
                  </div>
                </Link>
                <button onClick={logout} className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-[hsl(var(--idls-line))] bg-white text-sm font-medium hover:bg-white/70">
                  <LogOut className="h-4 w-4" /> Sign out
                </button>
              </>
            ) : null}

            <a href="tel:+2348063963238" className="block text-center text-xs text-[hsl(var(--idls-slate))]">
              Call the lab · <span className="text-[hsl(var(--idls-charcoal))] font-medium">+234 806 396 3238</span>
            </a>
          </div>
        </div>
      </aside>

      <main>{children}</main>

      <SiteFooter />
    </div>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 bg-[hsl(var(--idls-charcoal))] text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-white grid place-items-center">
              <span className="font-serif font-semibold text-[hsl(var(--idls-charcoal))]">i</span>
            </div>
            <div>
              <div className="font-serif text-white text-lg">Inductance Dental & Maxillofacial Laboratory</div>
              <div className="text-xs uppercase tracking-[0.22em] text-white/50">Verified · Est. Abuja, Nigeria</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed max-w-md text-white/70">
            A specialized Nigerian dental laboratory fabricating dentures, crowns and bridges,
            orthodontic appliances and maxillofacial devices for clinicians restoring form,
            function and dignity.
          </p>
        </div>

        <div>
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-white/50 mb-4">Studio</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About the lab</Link></li>
            <li><Link to="/process" className="hover:text-white">Our workflow</Link></li>
            <li><Link to="/for-clinicians" className="hover:text-white">For clinicians</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Case gallery</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-[10.5px] uppercase tracking-[0.24em] text-white/50 mb-4">Reach us</div>
          <ul className="space-y-2 text-sm text-white/70">
            <li>10 Cent-Hutch Crescent</li>
            <li>De Villa Estate, Karu Ext II</li>
            <li>FCT Abuja, Nigeria</li>
            <li className="pt-2"><a href="tel:+2348063963238" className="hover:text-white">+234 806 396 3238</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© {new Date().getFullYear()} Inductance Dental & Maxillofacial Laboratory. All rights reserved.</span>
          <span>Fabricated with precision in Karu, Abuja.</span>
        </div>
      </div>
    </footer>
  );
}
