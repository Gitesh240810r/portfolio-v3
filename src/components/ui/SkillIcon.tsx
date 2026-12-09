import { Atom, Braces, Boxes, Palette, Server, Workflow, type LucideIcon } from "lucide-react";
import type { SkillIcon as SkillIconName } from "@/data/content";

export const skillIcons: Record<SkillIconName, LucideIcon> = {
  atom: Atom,
  braces: Braces,
  palette: Palette,
  boxes: Boxes,
  server: Server,
  workflow: Workflow,
};
