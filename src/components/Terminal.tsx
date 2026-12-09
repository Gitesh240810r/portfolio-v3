import { useEffect, useRef, useState, type JSX } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";

export interface TerminalLine {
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
  /** After the scripted intro, hand the visitor a real prompt they can type into. */
  interactive?: boolean;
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

/** Output for a typed command, reusing the scripted lines as its knowledge base. */
function runCommand(lines: TerminalLine[], raw: string): string[] {
  const [name, ...args] = raw.trim().split(/\s+/);
  const byPrompt = (prompt: string) =>
    lines.find((line) => line.prompt === prompt)?.output ?? null;

  switch (name) {
    case "":
      return [];
    case "help":
      return [
        "available commands:",
        "  whoami      who am i",
        "  skills      the toolkit",
        "  services    what i can build",
        "  contact     how to reach me",
        "  echo <txt>  say it back",
        "  date        the current date",
        "  clear       clear the terminal",
      ];
    case "whoami":
      return byPrompt("whoami") ?? ["a software engineer, probably"];
    case "skills":
      return byPrompt("cat toolkit.txt") ?? ["react · typescript · tailwind · node"];
    case "services":
      return [
        ...(byPrompt("ls ./services") ?? ["websites/  dashboards/  apis/  support/"]),
        "see the Services section below",
      ];
    case "contact":
      return [`email: ${site.email}`, "or use the contact form — it is just below"];
    case "echo":
      return [args.join(" ") || "(echo what?)"];
    case "date":
      return [new Date().toString()];
    case "sudo":
      return ["permission denied."];
    default:
      return [`command not found: ${name} — type 'help'`];
  }
}

export function Terminal({
  title = "terminal",
  lines,
  interactive = false,
  className,
}: TerminalProps): JSX.Element {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inView = useInView(wrapperRef, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [visibleEntries, setVisibleEntries] = useState<VisibleEntry[]>([]);
  const [scriptDone, setScriptDone] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [userInteracted, setUserInteracted] = useState(false);
  const timeoutIdsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const canInteract = interactive && inView && (shouldReduceMotion || scriptDone);
  const displayedEntries =
    shouldReduceMotion && inView && !userInteracted
      ? buildCompletedEntries(lines)
      : visibleEntries;
  // Once the real input takes over, drop the scripted trailing empty prompt.
  const shownEntries =
    canInteract &&
    displayedEntries[displayedEntries.length - 1]?.prompt === "" &&
    displayedEntries[displayedEntries.length - 1]?.isPromptActive
      ? displayedEntries.slice(0, -1)
      : displayedEntries;

  const transcriptText = lines
    .flatMap((line) => [
      ...(line.prompt === undefined ? [] : [`>_ ${line.prompt}`]),
      ...(line.output ?? []),
    ])
    .join("\n");

  // Keep the newest output in view as the transcript grows.
  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [shownEntries, canInteract]);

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

  function runTypedCommand(raw: string) {
    const command = raw.trim();
    setInputValue("");
    setHistoryIndex(-1);
    if (command) setHistory((h) => [command, ...h]);

    if (command === "clear") {
      setUserInteracted(true);
      setVisibleEntries([]);
      return;
    }

    const outputs = runCommand(lines, command);
    setUserInteracted(true);
    setVisibleEntries((prev) => {
      // Reduced-motion mode renders from buildCompletedEntries until the first
      // typed command seeds real state from that completed transcript.
      const base = prev.length > 0 ? prev : buildCompletedEntries(lines);
      return [
        ...deactivatePrompts(base),
        { prompt: command, isPromptActive: false, outputs: [] },
      ];
    });
    outputs.forEach((text, i) => {
      timeoutIdsRef.current.push(
        setTimeout(() => {
          setVisibleEntries((prev) =>
            prev.map((entry, idx) =>
              idx === prev.length - 1
                ? { ...entry, outputs: [...entry.outputs, text] }
                : entry,
            ),
          );
        }, OUTPUT_INTERVAL_MS * (i + 1)),
      );
    });
  }

  function handleHistoryKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const next =
      e.key === "ArrowUp"
        ? Math.min(historyIndex + 1, history.length - 1)
        : Math.max(historyIndex - 1, -1);
    setHistoryIndex(next);
    setInputValue(next >= 0 ? history[next] : "");
  }

  const statusText = canInteract
    ? "ready — type below"
    : inView
      ? "thinking…"
      : "scroll into view to begin";

  return (
    <div
      ref={wrapperRef}
      onClick={() => canInteract && inputRef.current?.focus()}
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
          <span className={cn("h-1.5 w-1.5 rounded-full", canInteract || scriptDone ? "bg-emerald-400" : "bg-amber-400")} aria-hidden="true" />
          {canInteract || scriptDone ? "online" : "booting"}
        </span>
      </div>

      {/* Scrollable transcript */}
      <div
        ref={bodyRef}
        className="h-[420px] overflow-y-auto scroll-smooth p-4 font-mono text-[13px] leading-relaxed sm:h-[520px] sm:p-5 sm:text-sm"
      >
        <div aria-hidden="true">
          {/* Welcome panel with ASCII wordmark */}
          <div className="mb-5 rounded-lg border border-white/10 bg-white/[0.02] p-4">
            <pre className="overflow-x-auto text-[9px] leading-[1.15] text-cyan-300 sm:text-[11px]">{LOGO_ART}</pre>
            <p className="mt-3 text-slate-300">
              Welcome to the portfolio CLI — a short conversational detour. Ask about skills,
              services, or contact below; everything else here is one scroll away.
            </p>
            <p className="mt-2 text-[11px] text-slate-500">v1.0.0 · react · three.js · motion</p>
          </div>

          <div className="space-y-4">
            {shownEntries.map((entry, entryIndex) => (
              <div key={entryIndex}>
                {entry.prompt !== null && entry.prompt !== "" && (
                  <p className="flex items-baseline gap-2 text-slate-100">
                    <span className="shrink-0 font-bold text-cyan-300">{">_"}</span>
                    <span>{entry.prompt}</span>
                    {entry.isPromptActive && !canInteract && (
                      <span className="inline-block h-[1em] w-[0.55em] bg-cyan-300 align-[-0.12em] animate-pulse" />
                    )}
                  </p>
                )}
                {entry.prompt === "" && entry.isPromptActive && !canInteract && (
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

      {/* Pinned input + status bar — interactive mode only; scripted mode is animation-only */}
      {interactive && (
      <div className="space-y-2 border-t border-white/10 bg-white/[0.015] p-3 sm:p-4">
        {canInteract ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              runTypedCommand(inputValue);
            }}
            className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-3 py-2.5 transition-colors focus-within:border-cyan-300/60"
          >
            <span className="shrink-0 font-bold text-cyan-300" aria-hidden="true">{">_"}</span>
            <label className="sr-only" htmlFor="terminal-input">Type a command (try: help)</label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleHistoryKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="Ask something… try 'help'"
              className="w-full bg-transparent text-base text-slate-100 caret-cyan-300 outline-none placeholder:text-slate-600"
            />
            <kbd className="hidden shrink-0 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:block" aria-hidden="true">
              enter ↵
            </kbd>
          </form>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-slate-500" aria-hidden="true">
            <span className="shrink-0 font-bold text-cyan-300">{">_"}</span>
            <span className="text-sm">
              {inView ? "thinking…" : "scroll into view to begin"}
              <span className="ml-1 inline-block h-[1em] w-[0.55em] bg-cyan-300/70 align-[-0.12em] animate-pulse" />
            </span>
          </div>
        )}
        <div className="flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
          <span className="truncate">{title} · ~/portfolio</span>
          <span className="shrink-0">{statusText}</span>
        </div>
      </div>
      )}
    </div>
  );
}
