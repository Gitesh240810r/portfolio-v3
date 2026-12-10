import { Suspense, lazy, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, ChevronDown, CircleAlert, Clock, GitBranch, Globe, Mail, MapPin, Send } from "lucide-react";
import { site } from "@/config/site";
import { Container, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { buildMailto, validateContact, type ContactErrors } from "@/lib/contactForm";

// Lazy: three.js stays out of the main bundle; the globe panel shows after first paint.
const ContactGlobe = lazy(() => import("@/components/ContactGlobe"));

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: GitBranch, label: "GitHub", value: site.socials.github.replace("https://", ""), href: site.socials.github },
  { icon: Globe, label: "LinkedIn", value: site.socials.linkedin.replace("https://", ""), href: site.socials.linkedin },
];

const inputClass =
  "w-full rounded-md border border-line/10 bg-raised px-4 py-3 text-fg placeholder:text-muted transition-colors focus:border-accent focus:outline-none";

const labelClass = "mb-2 block font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted";

export function Contact() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const type = String(data.get("type") ?? "Project inquiry");
    const message = String(data.get("message") ?? "").trim();

    const values = { name, email, projectType: type, message };
    const next = validateContact(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // No fake "sent" state: compose a real email in the visitor's mail app.
    // Fields intentionally kept (no reset) so the draft survives if no mail app opens.
    window.location.href = buildMailto(site.email, values);
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line/10 bg-panel/40 py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="05"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build <span className="text-accent-deep dark:text-accent">something</span>
            </>
          }
          blurb="Tell me what you're making. You'll get an honest scope, a price range, and a timeline — usually within a day."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal variant="left" className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-line/10 bg-panel">
              {channels.map((c, i) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className={cn(
                    "group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-fill/[0.04]",
                    i > 0 && "border-t border-line/10",
                  )}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                    <c.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {c.label}
                    </span>
                    <span className="block truncate font-mono text-sm text-fg">{c.value}</span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-soft"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-l-2 border-accent/30 bg-gradient-to-br from-accent-deep/15 to-transparent p-6">
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-soft">
                <Clock className="h-4 w-4" aria-hidden="true" /> Typical response
              </p>
              <p className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-fg">
                {site.responseTime}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm text-mist">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" /> {site.location}
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-line/10 bg-panel p-4 shadow-float">
              <div className="relative mx-auto aspect-square w-full max-w-[300px]">
                <Suspense fallback={null}>
                  <ContactGlobe className="absolute inset-0" />
                </Suspense>
              </div>
              <p className="flex items-center justify-center gap-2 pt-2 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <Globe className="h-4 w-4 text-accent" aria-hidden="true" />
                Remote · Worldwide · Async-first
              </p>
            </div>
          </Reveal>

          <Reveal variant="right" delay={0.1} className="lg:col-span-7">
            <form onSubmit={handleSubmit} onChange={() => setSent(false)} noValidate className="rounded-xl border border-line/10 bg-panel p-6 shadow-float-lg sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-line/10 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">new message</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  opens your mail app
                </span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cf-name" className={labelClass}>Your name *</label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "cf-name-error" : undefined}
                    className={cn(inputClass, errors.name && "border-red-400/70")}
                  />
                  {errors.name && <FieldError id="cf-name-error" message={errors.name} />}
                </div>
                <div>
                  <label htmlFor="cf-email" className={labelClass}>Email *</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "cf-email-error" : undefined}
                    className={cn(inputClass, errors.email && "border-red-400/70")}
                  />
                  {errors.email && <FieldError id="cf-email-error" message={errors.email} />}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="cf-type" className={labelClass}>Project type</label>
                <div className="relative">
                  <select id="cf-type" name="type" className={cn(inputClass, "appearance-none pr-10")} defaultValue="Website / landing page">
                    <option>Website / landing page</option>
                    <option>Web application / dashboard</option>
                    <option>API / backend</option>
                    <option>CLI / automation tool</option>
                    <option>Something else</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="cf-message" className={labelClass}>About the project *</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows={5}
                  maxLength={4000}
                  placeholder="What are we building, for whom, and by when?"
                  aria-required="true"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "cf-message-error" : undefined}
                  className={cn(inputClass, "resize-y", errors.message && "border-red-400/70")}
                />
                {errors.message && <FieldError id="cf-message-error" message={errors.message} />}
              </div>

              <button
                type="submit"
                className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-semibold text-onaccent shadow-glow transition-colors hover:bg-accent-deep sm:w-auto"
              >
                Compose email
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </button>

              {sent && (
                <p role="status" className="mt-4 flex items-start gap-2 rounded-md border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  Your email app should have opened with the message ready to send. If it didn&apos;t,
                  write to <span className="font-mono">{site.email}</span> directly.
                </p>
              )}
              <p className="mt-4 text-xs text-muted">
                No tracking, no newsletter list — the form opens your own email app.
              </p>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
      <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}
