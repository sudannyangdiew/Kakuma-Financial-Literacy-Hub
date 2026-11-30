import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { galleryQuery, newsQuery, settingsQuery, testimonialsQuery } from "@/lib/content";
import { HeroSection } from "@/components/site/sections/HeroSection";
import { AboutSection } from "@/components/site/sections/AboutSection";
import { NewsSection } from "@/components/site/sections/NewsSection";
import { DonationSection } from "@/components/site/sections/DonationSection";
import { GallerySection } from "@/components/site/sections/GallerySection";
import { TestimonialsSection } from "@/components/site/sections/TestimonialsSection";
import { ContactSection } from "@/components/site/sections/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kakuma Financial Literacy Hub — Learn. Grow. Empower." },
      {
        name: "description",
        content: "Financial literacy training for youth, women and entrepreneurs in Kakuma Refugee Camp, Kenya. Donate via M-Pesa.",
      },
      { property: "og:title", content: "Kakuma Financial Literacy Hub" },
      {
        property: "og:description",
        content: "Budgeting, saving, investing and entrepreneurship training in Kakuma Refugee Camp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(settingsQuery),
      context.queryClient.ensureQueryData(newsQuery),
      context.queryClient.ensureQueryData(galleryQuery),
      context.queryClient.ensureQueryData(testimonialsQuery),
    ]),
  component: Home,
});

function Home() {
  const { data: settings } = useSuspenseQuery(settingsQuery);
  const { data: news } = useSuspenseQuery(newsQuery);
  const { data: gallery } = useSuspenseQuery(galleryQuery);
  const { data: testimonials } = useSuspenseQuery(testimonialsQuery);
  return (
    <>
      <HeroSection settings={settings} />
      <AboutSection />
      <NewsSection posts={news} />
      <DonationSection settings={settings} />
      <GallerySection items={gallery} />
      <TestimonialsSection items={testimonials} />
      <ContactSection settings={settings} />
    </>
  );
}
