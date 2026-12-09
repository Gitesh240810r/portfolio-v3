/** Tech-stack chips, optionally capped with a "+N more" chip. Shared by cards and the dialog. */
export function TechChips({ tech, limit }: { tech: string[]; limit?: number }) {
  const shown = limit === undefined ? tech : tech.slice(0, limit);
  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((t) => (
        <span
          key={t}
          className="rounded border border-line/10 bg-fill/[0.04] px-2.5 py-1 font-mono text-[11px] text-mist"
        >
          {t}
        </span>
      ))}
      {limit !== undefined && tech.length > limit && (
        <span className="rounded border border-line/10 px-2.5 py-1 font-mono text-[11px] text-muted">
          +{tech.length - limit}
        </span>
      )}
    </div>
  );
}
