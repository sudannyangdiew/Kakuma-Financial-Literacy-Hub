import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type SiteSettings = Tables<"site_settings">;
export type NewsPost = Tables<"news_posts">;
export type GalleryItem = Tables<"gallery_items">;
export type Testimonial = Tables<"testimonials">;
export type Message = Tables<"messages">;

export const IMAGE_BUCKET = "site-images";

/** Public URL for an uploaded photo stored in the private bucket. */
export function uploadedImageUrl(path: string) {
  return `/api/public/images/${path}`;
}

export const settingsQuery = queryOptions({
  queryKey: ["site_settings"],
  queryFn: async () => {
    const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).single();
    if (error) throw error;
    return data;
  },
});

export const newsQuery = queryOptions({
  queryKey: ["news_posts"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("news_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

export const newsPostQuery = (id: string) =>
  queryOptions({
    queryKey: ["news_posts", id],
    queryFn: async () => {
      const { data, error } = await supabase.from("news_posts").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const galleryQuery = queryOptions({
  queryKey: ["gallery_items"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error) throw error;
    return data;
  },
});

export function formatDate(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatUsd(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
}

/** Percent of the donation goal reached, clamped 0–100. */
export function goalProgress(raised: number, goal: number) {
  if (!goal || goal <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((raised / goal) * 100)));
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}
