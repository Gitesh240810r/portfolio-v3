import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "motion/react";
import { GitBranch, X } from "lucide-react";
import type { Project } from "@/data/content";
import { site } from "@/config/site";
import { ProjectVisual } from "@/components/ProjectVisual";
import { TechChips } from "@/components/ui/TechChips";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * Centering fix: Motion owns the entire transform (x/y as "-50%"), instead of
 * Tailwind -translate-x/y-1/2 classes that Motion's transform overwrote —
 * the classic "modal jumps off-center" bug. The content stays sized to the
 * card so Radix outside-click dismissal still works.
 */
export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  return (
    <Dialog.Root open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay asChild>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />
        </Dialog.Overlay>
        <Dialog.Content asChild>
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: "-47%", scale: 0.98 }}
            animate={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed left-1/2 top-1/2 z-50 max-h-[88vh] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto rounded-xl border border-line/10 bg-panel shadow-2xl"
          >
            {project && (
              <>
                <div className="relative h-52 sm:h-60">
                  <ProjectVisual accent={project.accent} slug={project.id} />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close case study"
                      className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-md border border-white/25 bg-black/50 text-white transition-colors hover:border-accent hover:text-accent-soft"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="p-6 sm:p-8">
                  <Dialog.Title className="font-display text-3xl font-bold uppercase tracking-wide text-fg">
                    {project.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft">
                    {project.tagline}
                  </Dialog.Description>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-line/10 py-4 font-mono text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.2em] text-muted">Role</dt>
                      <dd className="mt-1 text-fg">{project.role}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.2em] text-muted">Year</dt>
                      <dd className="mt-1 text-fg">{project.year}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 leading-relaxed text-mist">{project.longDescription}</p>

                  <h3 className="mt-8 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                    Built with
                  </h3>
                  <div className="mt-3">
                    <TechChips tech={project.tech} />
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-md border border-line/15 px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent-soft"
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
