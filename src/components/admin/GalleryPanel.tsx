import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { galleryQuery, type GalleryItem } from "@/lib/content";
import { ImageField } from "./ImageField";

type Draft = Omit<GalleryItem, "id" | "created_at"> & { id?: string };

export function GalleryPanel() {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(galleryQuery);
  const [draft, setDraft] = useState<Draft | null>(null);

  async function save() {
    if (!draft || !draft.title.trim() || !draft.image_url) {
      toast.error("Please add a title and a photo");
      return;
    }
    const { id, ...row } = draft;
    const { error } = id
      ? await supabase.from("gallery_items").update(row).eq("id", id)
      : await supabase.from("gallery_items").insert(row);
    if (error) {
      toast.error("Could not save: " + error.message);
      return;
    }
    setDraft(null);
    await qc.invalidateQueries({ queryKey: galleryQuery.queryKey });
    toast.success("Photo saved");
  }

  async function remove(id: string) {
    if (!confirm("Remove this photo from the gallery?")) return;
    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) toast.error(error.message);
    else await qc.invalidateQueries({ queryKey: galleryQuery.queryKey });
  }

  return (
    <div>
      <Button variant="hero" onClick={() => setDraft({ title: "", caption: "", image_url: "", sort_order: data.length + 1 })}>
        Add photo
      </Button>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((g) => (
          <div key={g.id} className="overflow-hidden rounded-lg border border-border bg-card">
            <img src={g.image_url} alt={g.title} className="aspect-[4/3] w-full object-cover" />
            <div className="p-3">
              <p className="font-semibold">{g.title}</p>
              <p className="truncate text-xs text-muted-foreground">{g.caption}</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" onClick={() => setDraft(g)}>Edit</Button>
                <Button size="sm" variant="ghost" onClick={() => remove(g.id)}>Delete</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!draft} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Edit photo" : "Add photo"}</DialogTitle>
          </DialogHeader>
          {draft && (
            <div className="space-y-4">
              <ImageField value={draft.image_url} onChange={(url) => setDraft({ ...draft, image_url: url })} />
              <div>
                <Label>Title</Label>
                <Input className="mt-1" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
              </div>
              <div>
                <Label>Caption</Label>
                <Input className="mt-1" value={draft.caption} onChange={(e) => setDraft({ ...draft, caption: e.target.value })} />
              </div>
              <div>
                <Label>Order (lower shows first)</Label>
                <Input type="number" className="mt-1" value={draft.sort_order} onChange={(e) => setDraft({ ...draft, sort_order: Number(e.target.value) || 0 })} />
              </div>
              <Button variant="hero" onClick={save}>Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
