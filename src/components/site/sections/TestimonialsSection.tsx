import { initials, type Testimonial } from "@/lib/content";
import outreach from "@/assets/outreach-kflh.jpg.asset.json";

export function TestimonialsSection({ items }: { items: Testimonial[] }) {
  return (
    <section id="testimonials" className="relative scroll-mt-24 overflow-hidden">
      <img src={outreach.url} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-photo-overlay" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-earth-foreground/80">Testimonials</p>
          <h2 className="mt-2 text-3xl font-bold leading-tight text-ochre md:text-5xl">In their own words</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((t) => (
            <blockquote key={t.id} className="rounded-md bg-card p-8 shadow-warm">
              <p className="text-lg leading-relaxed text-card-foreground">“{t.quote}”</p>
              <footer className="mt-6 flex items-center gap-3">
                {t.photo_url ? (
                  <img src={t.photo_url} alt="" className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ochre font-display font-bold text-ochre-foreground">
                    {initials(t.name)}
                  </span>
                )}
                <span>
                  <span className="block font-display font-bold text-forest-deep">{t.name}</span>
                  <span className="text-sm text-muted-foreground">{t.role}</span>
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
