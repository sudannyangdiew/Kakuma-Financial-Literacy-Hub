import { SectionHeading } from "@/components/site/PageHero";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatDate, type NewsPost } from "@/lib/content";

export function NewsSection({ posts }: { posts: NewsPost[] }) {
  return (
    <section id="news" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading align="left" title="News & Updates" />
      </div>
      {posts.length === 0 && <p className="mt-8 text-muted-foreground">News will appear here soon.</p>}
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <article key={p.id} className="group relative flex flex-col">
            {p.image_url && (
              <img src={p.image_url} alt={p.title} className="aspect-[4/3] w-full rounded-md object-cover" loading="lazy" />
            )}
            <div className="relative -mt-16 mr-8 flex flex-1 flex-col rounded-md bg-card p-6 shadow-warm">
              <p className="eyebrow text-ochre">{formatDate(p.published_at)}</p>
              <h3 className="mt-2 text-xl font-bold leading-snug text-forest-deep">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
              <Dialog>
                <DialogTrigger className="label-caps mt-5 self-start text-[0.75rem] text-ochre hover:underline">
                  Read story →
                </DialogTrigger>
                <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
                  <DialogHeader>
                    <DialogTitle className="font-display text-2xl font-bold text-forest-deep">{p.title}</DialogTitle>
                  </DialogHeader>
                  {p.image_url && <img src={p.image_url} alt="" className="rounded-md" />}
                  <p className="eyebrow text-ochre">{formatDate(p.published_at)}</p>
                  <div className="space-y-3 text-sm leading-relaxed">
                    {p.body.split(/\n\s*\n/).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
