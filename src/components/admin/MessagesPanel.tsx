import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { messagesQuery } from "@/lib/admin";

export function MessagesPanel() {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(messagesQuery);
  const refresh = () => qc.invalidateQueries({ queryKey: messagesQuery.queryKey });

  async function markRead(id: string, is_read: boolean) {
    const { error } = await supabase.from("messages").update({ is_read }).eq("id", id);
    if (error) toast.error(error.message);
    else await refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this message?")) return;
    const { error } = await supabase.from("messages").delete().eq("id", id);
    if (error) toast.error(error.message);
    else await refresh();
  }

  if (data.length === 0) return <p className="text-muted-foreground">No messages yet.</p>;
  return (
    <ul className="space-y-3">
      {data.map((m) => (
        <li key={m.id} className={`rounded-lg border p-4 ${m.is_read ? "border-border bg-card" : "border-ochre bg-secondary"}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-earth px-2 py-0.5 text-xs font-semibold text-earth-foreground">
              {m.kind === "pledge" ? "Donation pledge" : "Message"}
            </span>
            <span className="font-semibold">{m.name}</span>
            {m.amount != null && <span className="text-sm text-forest">KES {Number(m.amount).toLocaleString()}</span>}
            <span className="ml-auto text-xs text-muted-foreground">{new Date(m.created_at).toLocaleString("en-GB")}</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{[m.phone, m.email].filter(Boolean).join(" · ")}</p>
          {m.message && <p className="mt-2 whitespace-pre-line text-sm">{m.message}</p>}
          <div className="mt-3 flex gap-2">
            <Button size="sm" variant="outline" onClick={() => markRead(m.id, !m.is_read)}>
              {m.is_read ? "Mark unread" : "Mark read"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => remove(m.id)}>Delete</Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
