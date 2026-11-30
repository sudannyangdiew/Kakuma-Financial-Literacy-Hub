import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { adminTestimonialsQuery } from "@/lib/admin";
import type { Testimonial } from "@/lib/content";
import { ImageField } from "./ImageField";

type Draft = Omit<Testimonial, "id" | "created_at"> & { id?: string };

export function TestimonialsPanel() {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(adminTestimonialsQuery);
  const [draft, setDraft] = useState<Draft | null>(null);
  const refresh = async () => {
    await qc.invalidateQueries({ queryKey: ["testimonials"] });
    await qc.invalidateQueries({ queryKey: adminTestimonialsQuery.queryKey });
  };

  async function save() {
    if (!draft || !draft.name.trim() || !draft.quote.trim()) {
      toast.error("Please add a name and a quote");
      return;
    }
    const { id, ...row } = draft;
    const { error } = id
      ? await supabase.from("testimonials").update(row).eq("id", id)
      : await supabase.from("testimonials").insert(row);
    if (error) {
      toast.error("Could not save: " + error.message);
      return;
    }
    setDraft(null);
    await refresh();
    toast.success("Testimonial saved");
  }

  async function remove(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) toast.error(error.message);
    else await refresh();
  }

  return (
    <div>
      <Button
        variant="hero"
        onClick={() => setDraft({ name: "", role: "", quote: "", photo_url: "", sort_order: data.length + 1, is_published: true })}
      >
        Add testimonial
      </Button>
      <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
        {data.map((t) => (
          <li key={t.id} className="flex items-start gap-4 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t.name} <span className="font-normal text-muted-foreground">· {t.role}</span></p>
              <p className="line-clamp-2 text-sm text-muted-foreground">“{t.quote}”</p>
              {!t.is_published && <p className="text-xs text-clay">Hidden</p>}
            </div>
            <Button size="sm" variant="outline" onClick={() => setDraft(t)}>Edit</Button>
            <Button size="sm" variant="ghost" onClick={() => remove(t.id)}>Delete</Button>
          </li>
        ))}
      </ul>

      <Dialog open={!!draft} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Edit testimonial" : "Add testimonial"}</DialogTitle>
          </DialogHeader>
          {draft && (
            <div className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input className="mt-1" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
              <div>
                <Label>Role (e.g. Graduate, Kakuma 3)</Label>
                <Input className="mt-1" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} />
              </div>
              <div>
                <Label>Quote</Label>
                <Textarea className="mt-1" rows={4} value={draft.quote} onChange={(e) => setDraft({ ...draft, quote: e.target.value })} />
              </div>
              <div>
                <Label>Photo (optional)</Label>
                <div className="mt-1"><ImageField value={draft.photo_url} onChange={(url) => setDraft({ ...draft, photo_url: url })} /></div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <Switch checked={draft.is_published} onCheckedChange={(v) => setDraft({ ...draft, is_published: v })} />
                Show on website
              </label>
              <Button variant="hero" onClick={save}>Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
