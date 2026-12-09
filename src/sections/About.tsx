import { principles } from "@/data/content";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Terminal as TerminalWindow } from "@/components/Terminal";

// The About section *is* the terminal — heading included. Intro, principles,
// toolkit, services and contact run inside it as a scripted, animation-only
// CLI session with natural-question prompts (readable, not commands).
const aboutLines = [
  {
    prompt: "who are you?",
    output: [
      "gitesh — software engineering student",
      "freelance web developer · remote worldwide",
      "good software is mostly discipline: small pieces, honest types,",
      "and changes you can explain in one sentence.",
    ],
  },
  {
    prompt: "how do you work?",
    output: principles.map((p, i) => `0${i + 1}  ${p.title} — ${p.body}`),
  },
  {
    prompt: "what's in your toolkit?",
    output: [
      "react · typescript · tailwind · node",
      "three.js + motion — when they earn their place",
    ],
  },
  {
    prompt: "what can you build for me?",
    output: ["websites · dashboards · apis · support — details in Services below"],
  },
  {
    prompt: "how do I reach you?",
    output: ["status: accepting new projects", "response: within 24 hours"],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <Reveal variant="up">
          <TerminalWindow
            title="gitesh@portfolio: ~"
            headingEyebrow="01 · About"
            headingTitle={
              <>
                Engineer first,
                <br />
                <span className="text-cyan-300">designer</span> second
              </>
            }
            headingBlurb="I'm a software engineering student who takes freelance projects end to end — scoping, building, and handing over code your next developer can actually read."
            lines={aboutLines}
          />
        </Reveal>
      </Container>
    </section>
  );
}
