import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "@/assets/kfl-logo.png.asset.json";
import { settingsQuery } from "@/lib/content";
import { NAV_ITEMS } from "./nav";
import { SocialLinks } from "./SocialLinks";

export function SiteFooter() {
  const { data: settings } = useQuery(settingsQuery);
  return (
    <footer className="bg-forest-deep text-forest-deep-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-sm bg-card p-1.5">
              <img src={logo.url} alt="" className="h-14 w-14 object-contain" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">Kakuma Financial Literacy Hub</p>
              <p className="eyebrow mt-1 text-[0.65rem] text-ochre">Learn. Grow. Empower. Build our future.</p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-forest-deep-foreground/75">
            A community-driven initiative empowering youth, women and entrepreneurs in Kakuma Refugee Camp with practical
            financial skills for long-term self-reliance.
          </p>
          {settings && <SocialLinks settings={settings} className="mt-6 flex flex-wrap gap-2" />}
        </div>
        <div>
          <p className="font-display text-lg font-bold text-ochre">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.hash}>
                <Link to="/" hash={item.hash} className="text-forest-deep-foreground/80 hover:text-ochre">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-bold text-ochre">Contact Info</p>
          <ul className="mt-4 space-y-3 text-sm text-forest-deep-foreground/85">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ochre" />
              <span>{settings?.address || "Kakuma 3, Zone 3, Block 8, Kakuma Refugee Camp, Kenya"}</span>
            </li>
            {settings?.phone && (
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ochre" />
                <a href={`tel:${settings.phone}`} className="hover:text-ochre">{settings.phone}</a>
              </li>
            )}
            {settings?.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ochre" />
                <a href={`mailto:${settings.email}`} className="hover:text-ochre">{settings.email}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-deep-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-xs text-forest-deep-foreground/60 sm:px-6">
          <p>© {new Date().getFullYear()} Kakuma Financial Literacy Hub</p>
          <Link to="/admin" className="hover:text-ochre">Editor sign in</Link>
        </div>
      </div>
    </footer>
  );
}
