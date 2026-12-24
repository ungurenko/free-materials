import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { projects } from "@/content/leadmagnet";
import { ConsolePicker, DiskLibrary, ProjectTimer, stops, withinTime } from "./Catalog";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("project catalogs", () => {
  it.each([DiskLibrary, ProjectTimer])("links all projects directly to their own prompt in %s", Layout => {
    const html = renderToStaticMarkup(createElement(Layout));
    expect(html).toContain('id="projects"');
    for (const p of projects) {
      expect(html).toContain('href="#' + p.id + '"');
      expect(html).toContain(p.time);
    }
  });

  it("pairs every console tab with one display and starts on the landing page", () => {
    const html = renderToStaticMarkup(createElement(ConsolePicker));
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(html).toContain('href="#project-page"');
    for (const p of projects) {
      expect(html).toContain('aria-controls="sample-' + p.id + '"');
      expect(html).toContain('id="sample-' + p.id + '"');
    }
  });

  it("uses the upper estimate and keeps the original project order", () => {
    expect(stops).toEqual([40, 50, 60, 70, 90]);
    expect(stops.map(t => withinTime(t).length)).toEqual([1, 2, 4, 5, 6]);
    expect(withinTime(59)).toEqual(projects.slice(0, 2));
    expect(withinTime(90)).toEqual(projects);
  });
});
