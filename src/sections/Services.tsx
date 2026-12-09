// REPLACE copy with your real offerings.
import { ArrowRight, ArrowUpRight, LayoutDashboard, Rocket, Server, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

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
    blurb: "Credible sites for freelancers and small businesses.",
    icon: Rocket,
    deliverables: ["Mobile-first build", "90+ Lighthouse", "Launch-ready"],
  },
  {
    id: "web-apps",
    title: "Web apps & dashboards",
    blurb: "Daily-use tools and client portals.",
    icon: LayoutDashboard,
    deliverables: ["React + TypeScript", "Forms & auth screens", "Tables, charts, filters"],
  },
  {
    id: "apis",
    title: "APIs & backends",
    blurb: "Validated, predictable server side.",
    icon: Server,
    deliverables: ["REST API", "Postgres model", "Auth + rate limits"],
  },
  {
    id: "audits-support",
    title: "Audits & support",
    blurb: "A second pair of eyes, on call.",
    icon: ShieldCheck,
    deliverables: ["Speed & a11y audit", "Fixes & small features", "Handover docs"],
  },
];

// Editorial index rows — deliberately NOT cards, so they don't repeat the
// Skills bento / Projects grid rhythm (Refactoring UI: vary the treatment).
export function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-t border-line/10 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="02"
          eyebrow="Services"
          title="What I can build"
          blurb="Fixed scope. A deliverable list, a price range, and a date — before we start."
        />

        <div className="border-b border-line/10">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} variant="up" delay={i * 0.06}>
                <article className="group grid items-baseline gap-x-6 gap-y-3 border-t border-line/10 px-2 py-7 transition-colors duration-300 hover:bg-fill/[0.04] md:grid-cols-12 md:px-4">
                  <span className="font-mono text-xs font-bold text-muted transition-colors group-hover:text-accent-soft md:col-span-1">
                    0{i + 1}
                  </span>

                  <div className="flex items-center gap-3 md:col-span-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent transition-transform duration-300 group-hover:-rotate-6">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-fg transition-transform duration-300 group-hover:translate-x-1">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-snug text-mist md:col-span-3">{service.blurb}</p>

                  <ul className="flex flex-wrap gap-x-4 gap-y-1.5 md:col-span-3" aria-label={`${service.title} includes`}>
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ArrowUpRight
                    className="hidden h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft md:col-span-1 md:block md:justify-self-end"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal variant="fade" delay={0.14} className="mt-6">
          <p className="text-mist">
            Unsure what you need?{" "}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 font-medium text-accent-soft underline-offset-4 hover:underline"
            >
              Describe your project
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>{" "}
            — I'll scope it honestly, including if you don't need me.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
