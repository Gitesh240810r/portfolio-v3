import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, Palette } from "lucide-react";
import { PALETTES, type PaletteName } from "@/lib/palettes";
import { usePalette } from "@/hooks/usePalette";

/** Omarchy-style palette menu: one click restyles the whole site. */
export function PaletteSwitcher() {
  const { palette, setPalette } = usePalette();
  const active = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          aria-label={`Color palette: ${active.label}. Change palette`}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-line/15 bg-fill/5 text-fg transition-colors hover:border-accent/60 hover:text-accent-soft"
        >
          <Palette className="h-5 w-5" aria-hidden="true" />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          sideOffset={8}
          align="end"
          className="z-50 min-w-[190px] rounded-lg border border-line/10 bg-panel p-1.5 shadow-float-lg"
        >
          <DropdownMenu.Label className="px-2.5 pb-1 pt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Palette
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup
            value={palette}
            onValueChange={(v) => setPalette(v as PaletteName)}
          >
            {PALETTES.map((p) => (
              <DropdownMenu.RadioItem
                key={p.id}
                value={p.id}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-fg outline-none data-[highlighted]:bg-fill/5"
              >
                <span className="flex -space-x-1" aria-hidden="true">
                  {p.swatches.map((c) => (
                    <span
                      key={c}
                      className="h-3.5 w-3.5 rounded-full border border-line/20"
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </span>
                <span className="flex-1">{p.label}</span>
                <DropdownMenu.ItemIndicator>
                  <Check className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
          <p className="px-2.5 pb-1.5 pt-2 font-mono text-[10px] text-muted">
            press T to cycle
          </p>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
