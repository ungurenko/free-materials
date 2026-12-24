import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { projects, improvementPrompts } from "@/content/leadmagnet";
import Hero from "./Hero";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("homepage hero", () => {
  it("introduces the author, computer and actual number of prompts", () => {
    const html = renderToStaticMarkup(createElement(Hero));
    expect(html).toContain("Александр Унгуренко");
    expect(html.replace(/<[^>]+>/g, "")).toContain("Вайб-кодинг с нуля");
    expect(html).toContain("зелёный компьютер");
    expect(html).toContain(`${projects.length + improvementPrompts.length} готовых промптов`);
  });

  it("links to the catalog, project prompts, course and Telegram", () => {
    const html = renderToStaticMarkup(createElement(Hero));
    expect(html).toContain('href="#projects"');
    for (const project of projects) expect(html).toContain(`href="#${project.id}"`);
    expect(html).toContain("Открыть случайный проект");
    expect(html).toContain('href="https://vibes.ungurenko.ru"');
    expect(html).toContain('aria-label="Telegram"');
  });
});
