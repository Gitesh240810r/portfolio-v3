import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Section";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PaletteSwitcher } from "@/components/PaletteSwitcher";

const SECTIONS = [
  { id: "top", num: "00", label: "Intro" },
  { id: "about", num: "01", label: "About" },
  { id: "services", num: "02", label: "Services" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "projects", num: "04", label: "Projects" },
  { id: "contact", num: "05", label: "Contact" },
] as const;

const LINKS = SECTIONS.filter((s) => s.id !== "top" && s.id !== "contact").map((s) => ({
  href: `#${s.id}`,
  label: s.label,
}));

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");

  // Scrollspy: drives the travelling underline locator
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu if the viewport grows to desktop (panel is md:hidden there).
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/10 bg-page/80 backdrop-blur-md">
      <Container>
        <nav className="flex h-16 items-center justify-between gap-4" aria-label="Primary">
          <a href="#top" className="flex items-baseline gap-2" aria-label={`${site.name} — back to top`}>
            <span className="font-mono text-lg font-bold text-accent" aria-hidden="true">
              &gt;_
            </span>
            <span className="font-display text-xl font-extrabold uppercase tracking-widest text-fg">
              {site.name}
            </span>
          </a>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="hidden items-center gap-7 md:flex">
              {LINKS.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "group relative py-1.5 text-sm font-medium transition-colors",
                      isActive ? "text-accent-soft" : "text-mist hover:text-fg",
                    )}
                  >
                    {link.label}
                    {/* Hover underline (grows from left) */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-fg/40 transition-transform duration-300 group-hover:scale-x-100"
                    />
                    {/* Live locator: a single underline that *travels* between links */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-locator"
                        aria-hidden="true"
                        transition={{ type: "spring", stiffness: 500, damping: 40 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-accent shadow-[0_0_8px_rgb(var(--c-accent)_/_0.8)]"
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-onaccent shadow-glow transition-colors hover:bg-accent-deep md:inline-flex"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <PaletteSwitcher />
            <ThemeToggle />

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line/15 text-fg md:hidden"
              aria-expanded={open}
            aria-controls="mobile-nav-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            id="mobile-nav-menu"
            className="overflow-hidden border-t border-line/10 md:hidden"
          >
            <Container className="space-y-1 py-4">
              {SECTIONS.filter((s) => s.id !== "top").map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={activeId === s.id ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-md px-3 py-2.5 text-base font-medium",
                    activeId === s.id
                      ? "bg-accent/10 text-accent-soft"
                      : "text-fg hover:bg-fill/5",
                  )}
                >
                  {s.label}
                  <span className="font-mono text-xs text-muted">{s.num}</span>
                </a>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
