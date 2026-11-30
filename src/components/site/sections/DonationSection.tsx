import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { formatUsd, goalProgress, type SiteSettings } from "@/lib/content";

export function DonationSection({ settings: s }: { settings: SiteSettings }) {
  const [busy, setBusy] = useState(false);
  const goal = Number(s.donation_goal);
  const raised = Number(s.donation_raised);
  const pct = goalProgress(raised, goal);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim().slice(0, 120);
    const amount = Number(f.get("amount"));
    if (!name) {
      toast.error("Please enter your name");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("messages").insert({
      kind: "pledge",
      name,
      phone: String(f.get("phone") ?? "").trim().slice(0, 40),
      amount: Number.isFinite(amount) && amount > 0 ? amount : null,
      message: String(f.get("message") ?? "").trim().slice(0, 3000),
    });
    setBusy(false);
    if (error) {
      toast.error("Could not save your pledge. Please try again.");
      return;
    }
    form.reset();
    toast.success("Thank you for your support! We will confirm your gift.");
  }

  return (
    <section id="donation" className="scroll-mt-24 bg-sand">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-forest-deep md:text-5xl">
              Help us expand financial education in Kakuma.
            </h2>
            <p className="mt-4 text-muted-foreground">
              We are seeking {formatUsd(goal)} to expand our programmes, strengthen operational capacity and reach more
              refugee and host community members through training, outreach and learning materials.
            </p>
          </div>
          <Button asChild variant="hero" size="xl">
            <a href="#pledge">Send pledge</a>
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-md bg-card p-8 shadow-warm">
            <p className="eyebrow text-ochre">Give via M-Pesa</p>
            <p className="mt-4 font-display text-4xl font-extrabold text-forest-deep">{s.mpesa_number}</p>
            {s.mpesa_name && <p className="mt-2 text-muted-foreground">Name: {s.mpesa_name}</p>}
            <ol className="mt-6 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Open M-Pesa and choose Send Money.</li>
              <li>Enter {s.mpesa_number} and your amount.</li>
              <li>Confirm the name and enter your PIN.</li>
            </ol>
          </div>

          <div className="rounded-md bg-card p-8 shadow-warm">
            <p className="eyebrow text-ochre">Our goal</p>
            <p className="mt-3 font-display text-3xl font-bold text-forest-deep">
              {formatUsd(raised)} <span className="text-base font-normal text-muted-foreground">of {formatUsd(goal)}</span>
            </p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-ochre" style={{ width: `${pct}%` }} />
            </div>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><span className="h-0.5 w-3 bg-ochre" aria-hidden /> About 30% — workshops</li>
              <li className="flex items-center gap-2"><span className="h-0.5 w-3 bg-ochre" aria-hidden /> About 40% — trainings</li>
              <li className="flex items-center gap-2"><span className="h-0.5 w-3 bg-ochre" aria-hidden /> About 30% — learning materials</li>
            </ul>
          </div>
        </div>

        <form
          id="pledge"
          onSubmit={submit}
          className="mt-10 grid scroll-mt-28 gap-4 rounded-md bg-ochre p-8 text-ochre-foreground md:grid-cols-[1fr_2fr]"
        >
          <div>
            <p className="text-sm">Donated via M-Pesa?</p>
            <p className="font-display text-3xl font-bold">Tell us about your gift</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input name="name" placeholder="Your name" required maxLength={120} className="border-ochre-foreground/60 bg-card text-card-foreground" />
            <Input name="phone" placeholder="Phone (M-Pesa)" maxLength={40} className="border-ochre-foreground/60 bg-card text-card-foreground" />
            <Input name="amount" type="number" min={1} step="any" placeholder="Amount (KES)" className="border-ochre-foreground/60 bg-card text-card-foreground" />
            <Textarea name="message" placeholder="Message (optional)" rows={1} maxLength={3000} className="border-ochre-foreground/60 bg-card text-card-foreground" />
            <Button type="submit" variant="light" size="lg" className="sm:col-span-2" disabled={busy}>
              {busy ? "Sending…" : "Send pledge"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
