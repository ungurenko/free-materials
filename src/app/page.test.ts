import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/config/site";
import HomePage from "./page";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("home page layout", () => {
  it("shows a single six-project console directly after the hero", () => {
    const html = renderToStaticMarkup(createElement(HomePage));
    const sections = Array.from(html.matchAll(/<section\b[^>]*aria-labelledby="([^"]+)"/g), match => match[1]);
    expect(sections.slice(0, 3)).toEqual(["screen-title", "projects-title", "improvement-prompts-title"]);
    expect(html.match(/id="projects"/g)).toHaveLength(1);
    expect(html.match(/role="tab" id="choice-/g)).toHaveLength(6);
    expect(html).not.toContain('id="printer"');
    expect(html).not.toContain("project-grid");
  });

  it("offers a single five-key panel for refinement", () => {
    const html = renderToStaticMarkup(createElement(HomePage));
    expect(html.match(/id="improvement-prompts-title"/g)).toHaveLength(1);
    const panel = html.match(/<section[^>]*aria-labelledby="improvement-prompts-title"[^>]*>(.*?)<\/section>/s)?.[1];
    expect(panel).toContain('role="group" aria-label="Пять промптов для доработки"');
    expect(panel?.match(/aria-pressed=/g)).toHaveLength(5);
    expect(panel?.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(panel).toContain("Следующий шаг");
  });

  it("places the five-step VIBES program fourth, directly before the additional links", () => {
    const html = renderToStaticMarkup(createElement(HomePage));
    const sections = Array.from(html.matchAll(/<section\b[^>]*aria-labelledby="([^"]+)"/g), match => match[1]);
    expect(sections.slice(3, 5)).toEqual(["promo-banner-title", "useful-links-title"]);
    expect(sections).not.toContain("resources-title");
    expect(html.match(/id="promo-banner-title"/g)).toHaveLength(1);
    const course = html.match(/<section[^>]*aria-labelledby="promo-banner-title"[^>]*>(.*?)<\/section>/s)?.[1];
    expect(course).toContain('aria-label="Программа курса"');
    expect(course?.match(/aria-controls="lesson-summary"/g)).toHaveLength(5);
    expect(course?.match(/aria-pressed="true"/g)).toHaveLength(1);
  });

  it("links directly to the launch section and keeps one course action alongside the price", () => {
    const html = renderToStaticMarkup(createElement(HomePage));
    const { id, url, launch } = siteConfig.promoBanner;
    const course = html.split(`<section id="${id}"`)[1]?.split("</section>")[0];
    expect(course).toContain("promo-banner-section");
    expect(course?.match(/<a /g)).toHaveLength(1);
    expect(course).toContain(`href="${url}"`);
    expect(course).toContain(launch.buttonLabel);
    expect(course).toContain(launch.price);
    expect(course).toContain(launch.extra);
  });

  it("shows the three cartridges once without the standalone Telegram CTA", () => {
    const pageSource = readFileSync(new URL("./page.tsx", import.meta.url), "utf8");

    const html = renderToStaticMarkup(createElement(HomePage));
    expect(html.match(/id="useful-links-title"/g)).toHaveLength(1);
    const shelf = html.split('<section id="additional-materials"')[1]?.split("</section>")[0];
    expect(shelf?.match(/<img /g)).toHaveLength(3);
    expect(shelf?.match(/<a /g)).toHaveLength(3);
    expect(shelf).toContain("Уроки, идеи");
    expect(pageSource).not.toContain("<CtaTelegram");
  });
});
