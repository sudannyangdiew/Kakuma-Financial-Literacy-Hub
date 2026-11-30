import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { meQuery } from "@/lib/admin";
import { SettingsPanel } from "@/components/admin/SettingsPanel";
import { NewsPanel } from "@/components/admin/NewsPanel";
import { GalleryPanel } from "@/components/admin/GalleryPanel";
import { TestimonialsPanel } from "@/components/admin/TestimonialsPanel";
import { MessagesPanel } from "@/components/admin/MessagesPanel";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Website editor | Kakuma Financial Literacy Hub" },
      { name: "description", content: "Edit the Kakuma Financial Literacy Hub website." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

function Admin() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery(meQuery);

  async function signOut() {
    await qc.cancelQueries();
    qc.removeQueries({ queryKey: ["admin"] });
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  if (isLoading) return <p className="p-16 text-center text-muted-foreground">Loading…</p>;

  if (!data?.user)
    return (
      <section className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-forest-deep">Website editor</h1>
        <p className="mt-3 text-muted-foreground">Please sign in to edit your website.</p>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/auth">Sign in</Link>
        </Button>
      </section>
    );

  if (!data.isAdmin)
    return (
      <section className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-forest-deep">No editing access</h1>
        <p className="mt-3 text-muted-foreground">
          You are signed in as {data.user.email}, but this account is not the website editor.
        </p>
        <Button variant="outline" className="mt-6" onClick={signOut}>Sign out</Button>
      </section>
    );

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-forest-deep">Website editor</h1>
          <p className="text-sm text-muted-foreground">Signed in as {data.user.email}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline"><Link to="/">View website</Link></Button>
          <Button variant="ghost" onClick={signOut}>Sign out</Button>
        </div>
      </div>
      <Tabs defaultValue="settings" className="mt-8">
        <TabsList className="flex h-auto flex-wrap justify-start">
          <TabsTrigger value="settings">Site details</TabsTrigger>
          <TabsTrigger value="news">News</TabsTrigger>
          <TabsTrigger value="gallery">Gallery</TabsTrigger>
          <TabsTrigger value="testimonials">Testimonials</TabsTrigger>
          <TabsTrigger value="messages">Messages &amp; pledges</TabsTrigger>
        </TabsList>
        <Suspense fallback={<p className="py-8 text-muted-foreground">Loading…</p>}>
          <TabsContent value="settings" className="mt-6"><SettingsPanel /></TabsContent>
          <TabsContent value="news" className="mt-6"><NewsPanel /></TabsContent>
          <TabsContent value="gallery" className="mt-6"><GalleryPanel /></TabsContent>
          <TabsContent value="testimonials" className="mt-6"><TestimonialsPanel /></TabsContent>
          <TabsContent value="messages" className="mt-6"><MessagesPanel /></TabsContent>
        </Suspense>
      </Tabs>
    </section>
  );
}
