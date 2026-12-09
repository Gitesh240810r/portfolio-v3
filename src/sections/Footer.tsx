import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Section";

export function Footer() {
  return (
    <footer className="border-t border-line/10 py-10">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs leading-relaxed text-muted">
            © {new Date().getFullYear()} {site.name} — Built with React, Three.js,
            <br className="sm:hidden" /> Tailwind &amp; too much coffee.
          </p>

          <div className="flex items-center gap-6">
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent-soft"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-line/15 text-mist transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent-soft"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
