import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { settingsQuery, type SiteSettings } from "@/lib/content";

type Field = { key: keyof SiteSettings; label: string; long?: boolean; type?: string };
const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: "Landing page",
    fields: [
      { key: "hero_title", label: "Headline", long: true },
      { key: "hero_subtitle", label: "Intro text", long: true },
    ],
  },
  {
    title: "Contact",
    fields: [
      { key: "phone", label: "Phone" },
      { key: "email", label: "Email", type: "email" },
      { key: "address", label: "Address", long: true },
    ],
  },
  {
    title: "Donations",
    fields: [
      { key: "mpesa_number", label: "M-Pesa number" },
      { key: "mpesa_name", label: "M-Pesa name" },
      { key: "donation_goal", label: "Goal (USD)", type: "number" },
      { key: "donation_raised", label: "Raised so far (USD)", type: "number" },
    ],
  },
  {
    title: "Social media links",
    fields: [
      { key: "whatsapp_url", label: "WhatsApp" },
      { key: "facebook_url", label: "Facebook" },
      { key: "instagram_url", label: "Instagram" },
      { key: "x_url", label: "X (Twitter)" },
      { key: "linkedin_url", label: "LinkedIn" },
      { key: "telegram_url", label: "Telegram" },
    ],
  },
];

export function SettingsPanel() {
  const qc = useQueryClient();
  const { data } = useSuspenseQuery(settingsQuery);
  const [busy, setBusy] = useState(false);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const update: Record<string, string | number> = {};
    for (const g of GROUPS)
      for (const field of g.fields) {
        const v = String(f.get(field.key) ?? "").trim();
        update[field.key] = field.type === "number" ? Number(v) || 0 : v;
      }
    setBusy(true);
    const { error } = await supabase.from("site_settings").update(update).eq("id", 1);
    setBusy(false);
    if (error) {
      toast.error("Could not save: " + error.message);
      return;
    }
    await qc.invalidateQueries({ queryKey: settingsQuery.queryKey });
    toast.success("Website details saved");
  }

  return (
    <form onSubmit={save} className="space-y-8">
      {GROUPS.map((g) => (
        <fieldset key={g.title} className="rounded-lg border border-border bg-card p-6">
          <legend className="px-2 font-display text-lg font-semibold">{g.title}</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            {g.fields.map((field) => (
              <div key={field.key} className={field.long ? "sm:col-span-2" : ""}>
                <Label htmlFor={field.key}>{field.label}</Label>
                {field.long ? (
                  <Textarea id={field.key} name={field.key} defaultValue={String(data[field.key] ?? "")} rows={2} className="mt-1" />
                ) : (
                  <Input id={field.key} name={field.key} type={field.type ?? "text"} defaultValue={String(data[field.key] ?? "")} className="mt-1" />
                )}
              </div>
            ))}
          </div>
        </fieldset>
      ))}
      <Button type="submit" variant="hero" disabled={busy}>{busy ? "Saving…" : "Save changes"}</Button>
    </form>
  );
}
