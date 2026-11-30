import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { IMAGE_BUCKET, uploadedImageUrl } from "@/lib/content";

export const meQuery = queryOptions({
  queryKey: ["admin", "me"],
  queryFn: async () => {
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) return { user: null, isAdmin: false };
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    return { user, isAdmin: (roles ?? []).some((r) => r.role === "admin") };
  },
});

export const adminNewsQuery = queryOptions({
  queryKey: ["admin", "news"],
  queryFn: async () => {
    const { data, error } = await supabase.from("news_posts").select("*").order("published_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

export const adminTestimonialsQuery = queryOptions({
  queryKey: ["admin", "testimonials"],
  queryFn: async () => {
    const { data, error } = await supabase.from("testimonials").select("*").order("sort_order");
    if (error) throw error;
    return data;
  },
});

export const messagesQuery = queryOptions({
  queryKey: ["admin", "messages"],
  queryFn: async () => {
    const { data, error } = await supabase.from("messages").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },
});

/** Upload a photo to storage and return the URL the website uses to show it. */
export async function uploadImage(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");
  if (file.size > 10 * 1024 * 1024) throw new Error("Image must be smaller than 10 MB");
  const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `uploads/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, { contentType: file.type });
  if (error) throw error;
  return uploadedImageUrl(path);
}
