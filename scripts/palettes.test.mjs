import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PALETTES, PALETTE_IDS } from "../src/lib/palettes.ts";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");
const css = readFileSync(new URL("src/index.css", root), "utf8");
const hook = readFileSync(new URL("src/hooks/usePalette.tsx", root), "utf8");

function blockBody(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const m = css.match(new RegExp(`${escaped} \\{([^}]*)\\}`));
  assert.ok(m, `CSS block missing: ${selector}`);
  return m[1];
}

function pageVarHex(body) {
  const m = body.match(/--c-page:\s*(\d+) (\d+) (\d+)/);
  assert.ok(m, "--c-page missing in block");
  return "#" + m.slice(1).map((n) => (+n).toString(16).padStart(2, "0")).join("");
}

test("every palette is named in the pre-paint script and storage keys agree", () => {
  for (const id of PALETTE_IDS) {
    assert.ok(html.includes(`"${id}"`), `index.html names list missing ${id}`);
  }
  assert.ok(html.includes("portfolio-v3-palette"), "index.html palette storage key missing");
  assert.ok(hook.includes("portfolio-v3-palette"), "usePalette storage key must match index.html");
});

test("pre-paint page colours match the CSS --c-page values (no drift)", () => {
  const bgMap = html.match(/var bg = \{([\s\S]*?)\}\[p\]/);
  assert.ok(bgMap, "bg map not found in index.html");
  const baseLight = blockBody(":root");
  const baseDark = blockBody(".dark");
  for (const { id } of PALETTES) {
    const entry = bgMap[1].match(new RegExp(`${id}: \\["(#[0-9a-f]{6})", "(#[0-9a-f]{6})"\\]`));
    assert.ok(entry, `bg map entry missing for ${id}`);
    const light = id === "cyan" ? pageVarHex(baseLight) : pageVarHex(blockBody(`:root[data-palette="${id}"]`));
    const dark = id === "cyan" ? pageVarHex(baseDark) : pageVarHex(blockBody(`.dark[data-palette="${id}"]`));
    assert.equal(entry[1], light, `${id} light page colour drifted`);
    assert.equal(entry[2], dark, `${id} dark page colour drifted`);
  }
});

test("every palette defines a terminal accent", () => {
  assert.ok(blockBody(":root").includes("--c-terminal-accent"), "base :root missing terminal accent");
  for (const { id } of PALETTES) {
    if (id === "cyan") continue;
    assert.ok(
      blockBody(`:root[data-palette="${id}"]`).includes("--c-terminal-accent"),
      `${id} missing --c-terminal-accent (terminal would fall back to cyan)`,
    );
  }
});
