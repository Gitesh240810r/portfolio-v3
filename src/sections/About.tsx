import { principles } from "@/data/content";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "@/components/ui/Section";
import { Terminal as TerminalWindow } from "@/components/Terminal";

// The About section *is* the console — heading, wordmark and status in the
// left rail, a coloured Q&A mosaic in the right pane. Prompts are natural
// questions (readable, not commands); `span` controls the mosaic layout.
const aboutLines = [
  {
    prompt: "who are you?",
    span: 2 as const,
    output: [
      "gitesh — software engineering student",
      "freelance web developer · remote worldwide",
      "good software is mostly discipline: small pieces, honest types,",
      "and changes you can explain in one sentence.",
    ],
  },
  {
    prompt: "how do you work?",
    span: 2 as const,
    output: principles.flatMap((principle, i) => [
      `0${i + 1} · ${principle.title}`,
      principle.body,
    ]),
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
    span: 2 as const,
    output: [
      "status: accepting new projects · response: within 24 hours",
      "email, github and linkedin are waiting in the Contact section below",
    ],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24 sm:py-32">
      {/* The console is the one full-dashboard surface on the page, so it runs
          wider than the prose sections and the Q&A mosaic gets the room. */}
      <Container wide>
        <Reveal variant="up">
          <TerminalWindow
            title="gitesh@portfolio: ~"
            headingEyebrow="01 · About"
            headingTitle={
              <>
                Engineering student,
                <br />
                freelance web developer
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
