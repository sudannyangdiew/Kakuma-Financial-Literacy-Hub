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
import { adminNewsQuery } from "@/lib/admin";
import { formatDate, type NewsPost } from "@/lib/content";
import { ImageField } from "./ImageField";

type Draft = Omit<NewsPost, "id" | "created_at" | "updated_at"> & { id?: string };
const empty = (): Draft => ({
  title: "",
  excerpt: "",
  body: "",
  image_url: "",
  published_at: new Date().toISOString().slice(0, 10),
  is_published: true,
});

export function NewsPanel() {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(adminNewsQuery);
  const [draft, setDraft] = useState<Draft | null>(null);
  const refresh = () => qc.invalidateQueries({ queryKey: ["news_posts"] }).then(() => qc.invalidateQueries({ queryKey: adminNewsQuery.queryKey }));

  async function save() {
    if (!draft || !draft.title.trim()) {
      toast.error("Please add a title");
      return;
    }
    const { id, ...row } = draft;
    const { error } = id
      ? await supabase.from("news_posts").update(row).eq("id", id)
      : await supabase.from("news_posts").insert(row);
    if (error) {
      toast.error("Could not save: " + error.message);
      return;
    }
    setDraft(null);
    await refresh();
    toast.success("News saved");
  }

  async function remove(id: string) {
    if (!confirm("Delete this news story?")) return;
    const { error } = await supabase.from("news_posts").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      await refresh();
      toast.success("Deleted");
    }
  }

  return (
    <div>
      <Button variant="hero" onClick={() => setDraft(empty())}>Add news story</Button>
      <ul className="mt-6 divide-y divide-border rounded-lg border border-border bg-card">
        {data.map((p) => (
          <li key={p.id} className="flex items-center gap-4 p-4">
            {p.image_url && <img src={p.image_url} alt="" className="h-14 w-20 rounded object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.title}</p>
              <p className="text-xs text-muted-foreground">
                {formatDate(p.published_at)} · {p.is_published ? "Visible" : "Hidden"}
              </p>
            </div>
            <Button size="sm" variant="outline" onClick={() => setDraft(p)}>Edit</Button>
            <Button size="sm" variant="ghost" onClick={() => remove(p.id)}>Delete</Button>
          </li>
        ))}
      </ul>

      <Dialog open={!!draft} onOpenChange={(o) => !o && setDraft(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>{draft?.id ? "Edit news story" : "New news story"}</DialogTitle>
          </DialogHeader>
          {draft && (
            <div className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input className="mt-1" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
              </div>
              <div>
                <Label>Short summary</Label>
                <Textarea className="mt-1" rows={2} value={draft.excerpt} onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })} />
              </div>
              <div>
                <Label>Full story (leave an empty line between paragraphs)</Label>
                <Textarea className="mt-1" rows={8} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
              </div>
              <div>
                <Label>Photo</Label>
                <div className="mt-1"><ImageField value={draft.image_url} onChange={(url) => setDraft({ ...draft, image_url: url })} /></div>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <Label>Date</Label>
                  <Input type="date" className="mt-1" value={draft.published_at} onChange={(e) => setDraft({ ...draft, published_at: e.target.value })} />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <Switch checked={draft.is_published} onCheckedChange={(v) => setDraft({ ...draft, is_published: v })} />
                  Show on website
                </label>
              </div>
              <Button variant="hero" onClick={save}>Save</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
