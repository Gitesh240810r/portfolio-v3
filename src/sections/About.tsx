import { principles } from "@/data/content";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Terminal as TerminalWindow } from "@/components/Terminal";

// The About section *is* the terminal: intro, principles, toolkit, services
// and contact all run inside it as a scripted, animation-only CLI session.
const aboutLines = [
  {
    prompt: "whoami",
    output: [
      "gitesh — software engineering student",
      "freelance web developer · remote worldwide",
      "good software is mostly discipline: small pieces, honest types,",
      "and changes you can explain in one sentence.",
    ],
  },
  {
    prompt: "cat philosophy.txt",
    output: principles.map((p, i) => `0${i + 1}  ${p.title} — ${p.body}`),
  },
  {
    prompt: "cat toolkit.txt",
    output: [
      "react · typescript · tailwind · node",
      "three.js + motion — when they earn their place",
    ],
  },
  {
    prompt: "ls ./services",
    output: ["websites/  dashboards/  apis/  support/", "(details in the Services section below)"],
  },
  {
    prompt: "./contact --open",
    output: ["status: accepting new projects", "response: within 24 hours"],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="01"
          eyebrow="About"
          title={
            <>
              Engineer first,
              <br />
              <span className="text-accent">designer</span> second
            </>
          }
          blurb="I'm a software engineering student who takes freelance projects end to end — scoping, building, and handing over code your next developer can actually read."
        />

        <Reveal variant="up">
          <TerminalWindow title="gitesh@portfolio: ~" lines={aboutLines} />
        </Reveal>
      </Container>
    </section>
  );
}
