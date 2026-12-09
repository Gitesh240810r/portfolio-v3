import { useEffect, useRef, useState, type JSX, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

interface TerminalLine {
  prompt?: string;
  output?: string[];
}

interface VisibleEntry {
  prompt: string | null;
  isPromptActive: boolean;
  outputs: string[];
}

interface TerminalProps {
  title?: string;
  lines: TerminalLine[];
  /** Optional section heading rendered inside the card (keeps the <h2> accessible). */
  headingEyebrow?: string;
  headingTitle?: ReactNode;
  headingBlurb?: string;
  className?: string;
}

const TYPE_INTERVAL_MS = 28;
const OUTPUT_INTERVAL_MS = 140;
const PAUSE_MS = 350;

// ASCII wordmark (figlet-style block letters), rendered like the OpenCode/Claude Code banners.
const LOGO_ART = [
  " ██████╗  ██╗ ████████╗ ███████╗  ███████╗  ██╗  ██╗ ",
  "██╔════╝  ██║ ╚══██╔══╝ ██╔════╝  ██╔════╝  ██║  ██║ ",
  "██║  ███╗ ██║    ██║    █████╗   ███████╗  ███████║ ",
  "██║   ██║ ██║    ██║    ██╔══╝   ╚════██║  ██╔═══██║",
  "╚██████╔╝ ██║    ██║    ███████╗  ███████║  ██║  ██║ ",
  " ╚═════╝  ╚═╝    ╚═╝    ╚══════╝  ╚══════╝  ╚═╝  ╚═╝ ",
].join("\n");

function deactivatePrompts(entries: VisibleEntry[]): VisibleEntry[] {
  return entries.map((entry) =>
    entry.isPromptActive ? { ...entry, isPromptActive: false } : entry,
  );
}

function buildCompletedEntries(lines: TerminalLine[]): VisibleEntry[] {
  const completed = lines
    .filter((line) => line.prompt !== undefined || (line.output?.length ?? 0) > 0)
    .map((line) => ({
      prompt: line.prompt ?? null,
      isPromptActive: false,
      outputs: [...(line.output ?? [])],
    }));

  return [...completed, { prompt: "", isPromptActive: true, outputs: [] }];
}

/**
 * Animation-only CLI card: a scripted session types itself when scrolled
 * into view (prompts are natural questions, rendered as assistant-style
 * response blocks). No input, no prompting system — functional animation.
 */
export function Terminal({
  title = "terminal",
  lines,
  headingEyebrow,
  headingTitle,
  headingBlurb,
  className,
}: TerminalProps): JSX.Element {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [visibleEntries, setVisibleEntries] = useState<VisibleEntry[]>([]);
  const [scriptDone, setScriptDone] = useState(false);
  const timeoutIdsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const displayedEntries =
    shouldReduceMotion && inView ? buildCompletedEntries(lines) : visibleEntries;

  const transcriptText = lines
    .flatMap((line) => [
      ...(line.prompt === undefined ? [] : [`>_ ${line.prompt}`]),
      ...(line.output ?? []),
    ])
    .join("\n");

  // Follow the newest output only while the reader is already at the bottom —
  // never yank someone who scrolled up to re-read back down.
  useEffect(() => {
    const body = bodyRef.current;
    if (body && body.scrollHeight - body.scrollTop - body.clientHeight < 80) {
      body.scrollTop = body.scrollHeight;
    }
  }, [displayedEntries]);

  // Content key prevents restarting the sequence for a fresh array literal with the same copy.
  const linesKey = JSON.stringify(lines);

  useEffect(() => {
    if (!inView || shouldReduceMotion) return;

    const currentLines = JSON.parse(linesKey) as TerminalLine[];

    timeoutIdsRef.current.forEach((id) => clearTimeout(id));
    timeoutIdsRef.current = [];
    setVisibleEntries([]);
    setScriptDone(false);

    let entries: VisibleEntry[] = [];
    let delay = 0;

    const schedule = (advanceMs: number, run: () => void) => {
      delay += advanceMs;
      timeoutIdsRef.current.push(setTimeout(run, delay));
    };
    const scheduleSnapshot = (advanceMs: number, snapshot: VisibleEntry[]) =>
      schedule(advanceMs, () => setVisibleEntries(snapshot));

    for (const line of currentLines) {
      if (line.prompt !== undefined) {
        entries = [
          ...deactivatePrompts(entries),
          { prompt: "", isPromptActive: true, outputs: [] },
        ];
        scheduleSnapshot(TYPE_INTERVAL_MS, entries);

        for (let charCount = 1; charCount <= line.prompt.length; charCount++) {
          const promptText = line.prompt.slice(0, charCount);
          const lastIndex = entries.length - 1;
          entries = entries.map((entry, entryIndex) =>
            entryIndex === lastIndex ? { ...entry, prompt: promptText } : entry,
          );
          scheduleSnapshot(TYPE_INTERVAL_MS, entries);
        }
      }

      for (const outputText of line.output ?? []) {
        if (line.prompt === undefined) {
          entries = [
            ...entries,
            { prompt: null, isPromptActive: false, outputs: [outputText] },
          ];
        } else {
          const lastIndex = entries.length - 1;
          entries = entries.map((entry, entryIndex) =>
            entryIndex === lastIndex
              ? {
                  ...entry,
                  isPromptActive: false,
                  outputs: [...entry.outputs, outputText],
                }
              : entry,
          );
        }
        scheduleSnapshot(OUTPUT_INTERVAL_MS, entries);
      }

      delay += PAUSE_MS;
    }

    entries = [
      ...deactivatePrompts(entries),
      { prompt: "", isPromptActive: true, outputs: [] },
    ];
    scheduleSnapshot(0, entries);
    schedule(250, () => setScriptDone(true));

    return () => {
      timeoutIdsRef.current.forEach((id) => clearTimeout(id));
      timeoutIdsRef.current = [];
    };
  }, [inView, shouldReduceMotion, linesKey]);

  return (
    <div
      ref={wrapperRef}
      className={cn(
        "overflow-hidden rounded-xl border border-white/10 bg-[#0a0f16] text-slate-200 shadow-lg",
        className,
      )}
    >
      {/* Header: wordmark + session status, like modern AI CLIs */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-300/40 bg-cyan-300/10 font-mono text-[11px] font-bold text-cyan-300"
        >
          {">_"}
        </span>
        <span className="font-mono text-xs text-slate-300">{title}</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
          <span
            className={cn("h-1.5 w-1.5 rounded-full", scriptDone || shouldReduceMotion ? "bg-emerald-400" : "bg-amber-400")}
            aria-hidden="true"
          />
          {scriptDone || shouldReduceMotion ? "online" : "booting"}
        </span>
      </div>

      {headingTitle && (
        <div className="border-b border-white/10 px-5 py-5">
          {headingEyebrow && (
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-300/80">{headingEyebrow}</p>
          )}
          <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight tracking-wide text-slate-50 sm:text-4xl">
            {headingTitle}
          </h2>
          {headingBlurb && (
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-slate-400">{headingBlurb}</p>
          )}
        </div>
      )}

      {/* Scrollable transcript */}
      <div
        ref={bodyRef}
        className="h-[360px] overflow-y-auto scroll-smooth p-4 font-mono text-sm leading-relaxed sm:h-[480px] sm:p-5 sm:text-base"
      >
        <div aria-hidden="true">
          {/* Welcome panel with ASCII wordmark */}
          <div className="mb-5 rounded-lg border border-white/10 bg-white/[0.02] p-4">
            <pre className="overflow-x-auto text-[9px] leading-[1.15] text-cyan-300 sm:text-[11px]">{LOGO_ART}</pre>
            <p className="mt-3 text-slate-300">
              Welcome to the portfolio CLI — a short introduction, in terminal form.
              Everything about how I work, in one scroll.
            </p>
            <p className="mt-2 text-[11px] text-slate-500">v1.0.0 · react · three.js · motion</p>
          </div>

          <div className="space-y-4">
            {displayedEntries.map((entry, entryIndex) => (
              <div key={entryIndex}>
                {entry.prompt !== null && entry.prompt !== "" && (
                  <p className="flex items-baseline gap-2 text-slate-100">
                    <span className="shrink-0 font-bold text-cyan-300">{">_"}</span>
                    <span>{entry.prompt}</span>
                    {entry.isPromptActive && (
                      <span className="inline-block h-[1em] w-[0.55em] bg-cyan-300 align-[-0.12em] animate-pulse" />
                    )}
                  </p>
                )}
                {entry.prompt === "" && entry.isPromptActive && (
                  <p className="text-slate-100">
                    <span className="mr-2 font-bold text-cyan-300">{">_"}</span>
                    <span className="inline-block h-[1em] w-[0.55em] bg-cyan-300 align-[-0.12em] animate-pulse" />
                  </p>
                )}
                {entry.outputs.length > 0 && (
                  <div className="mt-1.5 space-y-1 border-l border-white/10 pl-3">
                    {entry.outputs.map((outputText, outputIndex) => (
                      <p key={outputIndex} className="whitespace-pre-wrap text-slate-300">
                        {outputText}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <span className="sr-only">{transcriptText}</span>
      </div>
    </div>
  );
}
