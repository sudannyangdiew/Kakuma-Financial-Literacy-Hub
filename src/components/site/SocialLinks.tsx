import { Facebook, Instagram, Linkedin, MessageCircle, Send, Twitter } from "lucide-react";
import type { SiteSettings } from "@/lib/content";

export function SocialLinks({ settings, className }: { settings: SiteSettings; className?: string }) {
  const links = [
    { href: settings.whatsapp_url, label: "WhatsApp", Icon: MessageCircle },
    { href: settings.facebook_url, label: "Facebook", Icon: Facebook },
    { href: settings.instagram_url, label: "Instagram", Icon: Instagram },
    { href: settings.x_url, label: "X", Icon: Twitter },
    { href: settings.linkedin_url, label: "LinkedIn", Icon: Linkedin },
    { href: settings.telegram_url, label: "Telegram", Icon: Send },
  ].filter((l) => l.href.trim().length > 0);
  if (links.length === 0) return null;
  return (
    <div className={className ?? "flex flex-wrap gap-2"}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-current/30 transition-colors hover:bg-ochre hover:text-ochre-foreground"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
