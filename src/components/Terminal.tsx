import { useEffect, useRef, useState, type JSX, type ReactNode } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

interface TerminalLine {
  prompt?: string;
  output?: string[];
  /** Column span inside the transcript grid (2 = full width). */
  span?: 1 | 2;
}

interface VisibleEntry {
  prompt: string | null;
  isPromptActive: boolean;
  outputs: string[];
  span: 1 | 2;
}

interface TerminalProps {
  title?: string;
  lines: TerminalLine[];
  /** Optional section heading rendered in the console's left rail. */
  headingEyebrow?: string;
  headingTitle?: ReactNode;
  headingBlurb?: string;
  className?: string;
}

const TYPE_INTERVAL_MS = 28;
const OUTPUT_INTERVAL_MS = 140;
const PAUSE_MS = 350;

// Each Q&A card gets its own accent so the console reads as a dashboard,
// not one long monochrome transcript.
const ENTRY_HUES = ["#67e8f9", "#c4b5fd", "#fcd34d", "#6ee7b7", "#fda4af"];

const STATUS_ROWS = [
  { label: "status", value: "accepting projects", hue: "#6ee7b7" },
  { label: "response", value: "within 24 hours", hue: "#67e8f9" },
  { label: "based", value: "India · remote", hue: "#c4b5fd" },
];

const STACK = ["react", "typescript", "tailwind", "node", "three.js", "motion"];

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
      span: line.span ?? 1,
    }));

  return [...completed, { prompt: "", isPromptActive: true, outputs: [], span: 2 }];
}

function entryHue(index: number): string {
  return ENTRY_HUES[index % ENTRY_HUES.length];
}

/**
 * Animation-only console: a scripted Q&A types itself when scrolled into
 * view. Left rail carries the heading, wordmark and live status; the right
 * pane lays answers out as a two-column coloured mosaic instead of one long
 * linear transcript. No input — functional animation only.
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
          { prompt: "", isPromptActive: true, outputs: [], span: line.span ?? 1 },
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
            { prompt: null, isPromptActive: false, outputs: [outputText], span: line.span ?? 1 },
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
      { prompt: "", isPromptActive: true, outputs: [], span: 2 },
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
        "overflow-hidden rounded-xl border border-white/10 bg-[#0a0f16] text-slate-200 shadow-float-lg",
        className,
      )}
    >
      {/* Header: traffic dots + session status, like modern AI CLIs */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          {["#f87171", "#fbbf24", "#34d399"].map((hue) => (
            <span key={hue} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: hue }} />
          ))}
        </span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 items-center justify-center rounded-md border border-termaccent/40 bg-termaccent/10 font-mono text-[11px] font-bold text-termaccent"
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

      <div className="grid lg:grid-cols-12">
        {/* Heading cell — first on every viewport, so the reader meets the
            console's purpose before its metadata. */}
        <div className="border-b border-white/10 p-5 sm:p-6 lg:col-span-4 lg:border-b-0 lg:border-r xl:col-span-3">
          {headingTitle && (
            <div>
              {headingEyebrow && (
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-termaccent/80">
                  {headingEyebrow}
                </p>
              )}
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-tight tracking-wide text-slate-50 sm:text-4xl">
                {headingTitle}
              </h2>
              {headingBlurb && (
                <p className="mt-3 font-sans text-sm leading-relaxed text-slate-400">{headingBlurb}</p>
              )}
            </div>
          )}
        </div>

        {/* Q&A mosaic — follows the heading directly on mobile; spans both
            rail rows on desktop. */}
        <div className="min-h-[420px] p-5 font-mono text-sm leading-relaxed sm:p-6 sm:text-[15px] lg:col-span-8 lg:row-span-2 xl:col-span-9">
          <div aria-hidden="true" className="grid content-start gap-3 sm:grid-cols-2">
            {displayedEntries.map((entry, entryIndex) => {
              if (entry.prompt === "" && entry.isPromptActive) {
                return (
                  <p
                    key={entryIndex}
                    className="inline-flex items-center gap-2 rounded-md border border-dashed border-white/15 bg-white/[0.02] px-3 py-2 text-slate-400 sm:col-span-2"
                  >
                    <span className="font-bold text-termaccent">{">_"}</span>
                    <span className="inline-block h-[1em] w-[0.55em] bg-termaccent align-[-0.12em] animate-pulse" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      awaiting input
                    </span>
                  </p>
                );
              }

              const hue = entryHue(entryIndex);
              return (
                <div
                  key={entryIndex}
                  className={cn(
                    "rounded-lg border border-white/10 border-l-2 bg-white/[0.03] p-3.5 sm:p-4",
                    entry.span === 2 && "sm:col-span-2",
                  )}
                  style={{ borderLeftColor: hue }}
                >
                  {entry.prompt !== null && entry.prompt !== "" && (
                    <p className="flex items-baseline gap-2 font-semibold text-slate-100">
                      <span className="shrink-0 font-bold" style={{ color: hue }}>
                        {">_"}
                      </span>
                      <span>{entry.prompt}</span>
                      {entry.isPromptActive && (
                        <span
                          className="inline-block h-[1em] w-[0.55em] align-[-0.12em] animate-pulse"
                          style={{ backgroundColor: hue }}
                        />
                      )}
                    </p>
                  )}
                  {entry.outputs.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {entry.outputs.map((outputText, outputIndex) => (
                        <p key={outputIndex} className="whitespace-pre-wrap text-slate-300">
                          {outputText}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <span className="sr-only">{transcriptText}</span>
        </div>

        {/* Meta rail — wordmark + live session. Below the answers on mobile,
            second row under the heading on desktop. */}
        <div className="space-y-4 border-t border-white/10 p-5 sm:p-6 lg:col-span-4 lg:border-t-0 lg:border-r xl:col-span-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
            {/* The wordmark is 53 monospace cells wide, so it scales to the
                narrowest rail instead of wrapping glyphs or scrolling sideways.
                `cqw` keeps it exact; the class size is the no-container fallback. */}
            <div className="[container-type:inline-size]">
              <pre
                className="whitespace-pre text-[7px] leading-[1.15] text-termaccent sm:text-[8px]"
                style={{ fontSize: "min(8px, calc(96cqw / 31.8))" }}
              >
                {LOGO_ART}
              </pre>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Welcome to the portfolio CLI — everything about how I work, in one console.
            </p>
            <p className="mt-1.5 font-mono text-[10px] text-slate-500">v1.0.0 · react · three.js · motion</p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">session</p>
            <dl className="mt-3 space-y-2">
              {STATUS_ROWS.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3">
                  <dt className="font-mono text-[11px] text-slate-500">{row.label}</dt>
                  <dd className="flex items-center gap-2 font-mono text-[11px] text-slate-200">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: row.hue }} aria-hidden="true" />
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
              {STACK.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
