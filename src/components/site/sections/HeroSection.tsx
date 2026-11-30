import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import type { SiteSettings } from "@/lib/content";
import hero from "@/assets/hero-class-kflh.jpg.asset.json";

export function HeroSection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden bg-earth text-earth-foreground">
      <img
        src={hero.url}
        alt="Sudan Nyang facilitating a financial literacy class in Kakuma"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Brand-tinted mask covering the photo by about 50% */}
      <div className="absolute inset-0 bg-hero-mask" aria-hidden />
      <div className="relative mx-auto flex min-h-[85vh] max-w-4xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
        <h1 className="text-4xl font-bold leading-tight text-shadow-hero md:text-6xl">{settings.hero_title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-earth-foreground text-shadow-hero">{settings.hero_subtitle}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button asChild variant="hero" size="xl">
            <Link to="/" hash="donation">Support our work</Link>
          </Button>
          <Button asChild variant="onDark" size="xl">
            <Link to="/" hash="about">Learn about us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
