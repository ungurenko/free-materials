import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { improvementPrompts, pageCopy } from "@/content/leadmagnet";
import { BoardPanel, KeyPanel, TapePanel } from "./Refinement";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("refinement previews", () => {
  for (const Panel of [KeyPanel, TapePanel, BoardPanel]) {
    it(`${Panel.name} opens on the first original prompt with five selectable steps`, () => {
      const html = renderToStaticMarkup(createElement(Panel));
      const first = improvementPrompts[0];
      expect(html).toContain('aria-labelledby="improvement-prompts-title"');
      expect(html).toContain('id="improvement-prompts-title"');
      expect(html.match(/aria-pressed=/g)).toHaveLength(improvementPrompts.length);
      expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
      expect(html).toContain(first.text);
      expect(html).toContain(pageCopy.improvementPrompts.copyLabel + " — " + first.title);
      expect(html).toContain('role="status"');
    });
  }

  it("keeps the checklist separate from copying and choosing a step", () => {
    const html = renderToStaticMarkup(createElement(BoardPanel));
    expect(html.match(/type="checkbox"/g)).toHaveLength(improvementPrompts.length);
    expect(html).not.toContain('checked=""');
    expect(html).toContain("Готово 0 из 5");
    expect(html).toContain("Отметить как готовое");
  });
});
