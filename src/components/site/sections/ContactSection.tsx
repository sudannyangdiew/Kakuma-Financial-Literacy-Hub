import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/site/PageHero";
import { SocialLinks } from "@/components/site/SocialLinks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import type { SiteSettings } from "@/lib/content";

export function ContactSection({ settings: s }: { settings: SiteSettings }) {
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim().slice(0, 120);
    if (!name) {
      toast.error("Please enter your name");
      return;
    }
    setBusy(true);
    const { error } = await supabase.from("messages").insert({
      kind: "contact",
      name,
      phone: String(f.get("phone") ?? "").trim().slice(0, 40),
      email: String(f.get("email") ?? "").trim().slice(0, 255),
      message: String(f.get("message") ?? "").trim().slice(0, 3000),
    });
    setBusy(false);
    if (error) {
      toast.error("Could not send your message. Please try again.");
      return;
    }
    form.reset();
    toast.success("Thank you! We will get back to you soon.");
  }
  return (
    <section id="contact" className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-4 py-24 sm:px-6 md:grid-cols-2">
      <div>
        <SectionHeading align="left" eyebrow="Contact us" title="We'd love to hear from you" />
        <ul className="mt-8 space-y-5">
          <li className="flex gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-ochre" />
            <span className="text-lg">{s.address}</span>
          </li>
          {s.phone && (
            <li className="flex gap-3">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-ochre" />
              <a href={`tel:${s.phone}`} className="text-lg font-bold text-forest-deep hover:text-ochre">{s.phone}</a>
            </li>
          )}
          {s.email && (
            <li className="flex gap-3">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-ochre" />
              <a href={`mailto:${s.email}`} className="text-lg hover:text-ochre">{s.email}</a>
            </li>
          )}
        </ul>
        <SocialLinks settings={s} className="mt-8 flex flex-wrap gap-2 text-forest-deep" />
      </div>
      <form onSubmit={submit} className="space-y-4 rounded-md bg-card p-8 shadow-warm">
        <Input name="name" placeholder="Your name" required maxLength={120} />
        <Input name="phone" placeholder="Phone" maxLength={40} />
        <Input name="email" type="email" placeholder="Email" maxLength={255} />
        <Textarea name="message" placeholder="Your message" rows={5} maxLength={3000} />
        <Button type="submit" variant="hero" disabled={busy}>{busy ? "Sending…" : "Send message"}</Button>
      </form>
    </section>
  );
}
