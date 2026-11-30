import { Link } from "@tanstack/react-router";
import { Compass, Eye, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/site/PageHero";
import { Button } from "@/components/ui/button";
import graduation from "@/assets/graduation-kflh.jpg.asset.json";
import savings from "@/assets/savings-group.jpg.asset.json";

const OBJECTIVES = [
  ["Financial literacy training", "Practical skills in budgeting, saving and basic investing."],
  ["Better money management", "Track income, control expenses and make informed decisions."],
  ["Saving and investment culture", "Consistent saving habits and safe investment opportunities."],
  ["Less debt and stress", "Responsible borrowing and effective debt management."],
  ["Continuous learning", "A culture of reading and ongoing financial education."],
  ["Income generation", "Guidance to start small businesses and extra income streams."],
  ["Mentorship and coaching", "Support to help members reach their financial goals."],
];
const VALUES = [
  ["Empowerment", "We equip people with knowledge, skills and confidence to control their financial lives."],
  ["Community", "We grow together by supporting, encouraging and uplifting one another."],
  ["Accountability", "We take responsibility for our choices and stay committed to our goals."],
  ["Inclusivity", "We serve everyone regardless of background, income or education."],
];
const IMPACT = [
  ["Better decisions", "Practical knowledge in budgeting, saving and financial planning."],
  ["Savings and business growth", "Stronger saving habits and well-managed small enterprises."],
  ["Economic self-reliance", "Less dependency on aid and long-term stability for refugees and host communities."],
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24">
      {/* Intro: photo left, story right */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 md:grid-cols-2">
        <img
          src={graduation.url}
          alt="Cohort graduation with Kakuma Financial Literacy Hub certificates"
          className="rounded-md shadow-warm"
          loading="lazy"
        />
        <div>
          <SectionHeading
            align="left"
            eyebrow="About us"
            title="Empowering youth and communities with practical financial knowledge."
            intro="Kakuma Financial Literacy Hub is a community-driven initiative that empowers youth and entrepreneurs with essential financial literacy skills — to manage their finances, make informed decisions and build sustainable businesses for long-term economic growth and self-reliance."
          />
          <p className="mt-4 text-muted-foreground">
            We serve youth and women facing unemployment or low income in Kakuma Refugee Camp and the host community.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {VALUES.map(([t]) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-0.5 w-3 bg-ochre" aria-hidden /> {t}
              </li>
            ))}
          </ul>
          <Button asChild variant="hero" size="xl" className="mt-8">
            <Link to="/" hash="donation">Support our work</Link>
          </Button>
        </div>
      </div>

      {/* Mission / Vision / Impact over a darkened photo */}
      <div className="relative overflow-hidden">
        <img src={savings.url} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-photo-overlay" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold leading-tight text-earth-foreground md:text-5xl">
            Learn. Grow. Empower. Build our future.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { Icon: Compass, t: "Our Mission", d: "To educate and empower youth and communities with practical financial knowledge, skills and tools in saving, budgeting, investing and entrepreneurship." },
              { Icon: Eye, t: "Our Vision", d: "A financially empowered community where individuals make informed decisions, create wealth and achieve long-term financial independence." },
              { Icon: TrendingUp, t: "Our Impact", d: "Improved financial decisions, stronger saving habits, growing small businesses and greater economic self-reliance." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="rounded-md border border-earth-foreground/25 bg-card/95 p-8 text-center">
                <Icon className="mx-auto h-9 w-9 text-ochre" />
                <h3 className="mt-4 text-2xl font-bold text-forest-deep">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Objectives */}
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <SectionHeading title="Our Objectives" intro="What we work towards every day in Kakuma." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map(([t, d], i) => (
            <div key={t} className="rounded-md bg-card p-6 shadow-warm">
              <p className="font-display text-4xl font-extrabold text-ochre">0{i + 1}</p>
              <h3 className="mt-3 text-lg font-bold text-forest-deep">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Core values + impact */}
      <div className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" title="Our Core Values" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {VALUES.map(([t, d]) => (
                <div key={t} className="rounded-md bg-card p-6 shadow-sm">
                  <span className="block h-1 w-10 bg-ochre" aria-hidden />
                  <h3 className="mt-4 text-xl font-bold text-forest-deep">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading align="left" title="The Change We Create" />
            <ol className="mt-8 space-y-6">
              {IMPACT.map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ochre font-display text-lg font-bold text-ochre-foreground">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-forest-deep">{t}</span>
                    <span className="text-sm text-muted-foreground">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
