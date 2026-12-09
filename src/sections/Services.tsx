// REPLACE copy/prices with your real offerings.
import { ArrowRight, Check, LayoutDashboard, Rocket, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface Service {
  id: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  deliverables: string[];
}

const services: Service[] = [
  {
    id: "websites",
    title: "Websites & landing pages",
    blurb: "For freelancers and small businesses that need to look credible and convert.",
    icon: Rocket,
    deliverables: [
      "Mobile-first responsive build",
      "Copy-ready sections (hero → contact)",
      "Fast: 90+ Lighthouse target",
    ],
  },
  {
    id: "web-apps",
    title: "Web apps & dashboards",
    blurb: "Internal tools and client portals — the screens your team or customers open every day.",
    icon: LayoutDashboard,
    deliverables: [
      "React + TypeScript frontend",
      "Auth-ready screens & forms",
      "Charts, tables, filters",
    ],
  },
  {
    id: "apis",
    title: "APIs & backend services",
    blurb: "The server side behind your app — validated inputs, a clean data model, predictable endpoints.",
    icon: Server,
    deliverables: [
      "REST API with validation",
      "PostgreSQL data model",
      "Auth + rate limiting",
    ],
  },
  {
    id: "audits-support",
    title: "Audits & ongoing support",
    blurb: "A second pair of eyes, then ongoing help — audits, fixes, and small features as you need them.",
    icon: ShieldCheck,
    deliverables: [
      "Performance & a11y audit",
      "Bug fixes, small features",
      "Handover docs included",
    ],
  },
];

// Each card gets a *different* hover behaviour — the last one rests on the border change alone.
const cardHover = [
  "hover:-translate-y-1",
  "hover:translate-x-1",
  "hover:scale-[1.015]",
  "", // border-only (no transform, no shadow)
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line/10 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="02"
          eyebrow="Services"
          title="What I can build"
          blurb="Fixed-scope freelance services. No hourly vagueness — you get a deliverable list, a price range, and a date before we start."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal
                key={service.id}
                variant={i % 2 === 0 ? "up" : "fade"}
                delay={i * 0.07}
                className="h-full"
              >
                <article
                  className={cn(
                    "group flex h-full flex-col rounded-xl border border-line/10 bg-panel p-7 transition-all duration-300 hover:border-accent/50",
                    cardHover[i % cardHover.length],
                  )}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-fg">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-mist">{service.blurb}</p>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-line/10 pt-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Includes</p>
                      <ul className="mt-3 space-y-2">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-mist">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="fade" delay={0.14} className="mt-5">
          <div className="rounded-xl border border-line/10 bg-panel p-6">
            <p className="leading-relaxed text-mist">
              Not sure which fits?{" "}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 font-medium text-accent-soft underline-offset-4 hover:underline"
              >
                Describe your project
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>{" "}
              and I'll scope it honestly — including telling you if you don't need me.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
