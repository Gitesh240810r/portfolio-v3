import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "motion/react";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import type { Project } from "@/data/content";
import { site } from "@/config/site";
import { ProjectVisual } from "@/components/ProjectVisual";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  return (
    <Dialog.Root open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />
        </Dialog.Overlay>
        <Dialog.Content asChild>
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100vw-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-white/10 bg-ink-900 shadow-2xl focus:outline-none"
          >
            {project && (
              <>
                <div className="relative h-52 sm:h-60">
                  <ProjectVisual accent={project.accent} slug={project.id} />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close case study"
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-ink-950/80 text-slate-100 transition-colors hover:border-accent hover:text-accent-soft"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="p-6 sm:p-8">
                  <Dialog.Title className="font-display text-3xl font-bold uppercase tracking-wide text-slate-50">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
                    {project.tagline}
                  </Dialog.Description>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 font-mono text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.2em] text-slate-500">Role</dt>
                      <dd className="mt-1 text-slate-200">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.2em] text-slate-500">Year</dt>
                      <dd className="mt-1 text-slate-200">{project.year}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 leading-relaxed text-mist">{project.longDescription}</p>

                  <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                    Built with
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-soft"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> Live demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:border-accent/60 hover:text-accent-soft"
                      >
                        <GitBranch className="h-4 w-4" aria-hidden="true" /> Source code
                      </a>
                    )}
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(`Similar project — ${project.title}`)}`}
                      className="ml-auto font-mono text-xs text-accent-soft underline-offset-4 hover:underline"
                    >
                      Start a similar project →
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
