import { SectionHeading } from "@/components/site/PageHero";
import type { GalleryItem } from "@/lib/content";

export function GallerySection({ items }: { items: GalleryItem[] }) {
  return (
    <section id="gallery" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <SectionHeading eyebrow="Gallery" title="Moments of learning and growth" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <figure key={g.id} className="overflow-hidden rounded-md bg-card shadow-warm">
            <img src={g.image_url} alt={g.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
            <figcaption className="p-4">
              <p className="font-display font-bold text-forest-deep">{g.title}</p>
              <p className="text-sm text-muted-foreground">{g.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
