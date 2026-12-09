import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Eyebrow({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-accent-soft",
        className,
      )}
    >
      <span className="text-slate-500">{index}</span>
      <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
      {label}
    </span>
  );
}

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  blurb?: string;
}

export function SectionHeader({ index, eyebrow, title, blurb }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 max-w-2xl sm:mb-16">
      <Eyebrow index={index} label={eyebrow} className="mb-4" />
      <h2 className="font-display text-4xl font-bold uppercase leading-[1.05] tracking-wide text-slate-50 sm:text-5xl">
        {title}
      </h2>
      {blurb && <p className="mt-4 leading-relaxed text-mist">{blurb}</p>}
    </Reveal>
  );
}
