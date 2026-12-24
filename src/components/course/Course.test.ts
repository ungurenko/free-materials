import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/config/site";
import { ArcadeCourse, LaunchCourse, PassCourse } from "./Course";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("VIBES banner variants", () => {
  for (const Variant of [ArcadeCourse, PassCourse, LaunchCourse]) {
    it(`${Variant.name} presents the offer before interacting with the illustration`, () => {
      const html = renderToStaticMarkup(createElement(Variant));
      expect(html).toContain('aria-labelledby="promo-banner-title"');
      expect(html.match(/id="promo-banner-title"/g)).toHaveLength(1);
      expect(html).toContain("ВАЙБС");
      expect(html).toContain("лендинг");
      expect(html).toContain("веб‑сервис");
      expect(html).toContain("9.990₽");
      expect(html).toContain("Доступ навсегда");
      expect(html).toContain("Подписка на ИИ оплачивается отдельно");
      expect(html.match(/<a /g)).toHaveLength(1);
      expect(html).toContain(`href="${siteConfig.promoBanner.url}"`);
      expect(html).toContain('rel="noopener noreferrer"');
    });
  }

  it("offers two example projects and an initial price action", () => {
    const html = renderToStaticMarkup(createElement(ArcadeCourse));
    expect(html.match(/aria-pressed=/g)).toHaveLength(2);
    expect(html).toContain("Цена похода");
  });

  it("starts on the badge front", () => {
    const html = renderToStaticMarkup(createElement(PassCourse));
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("Что входит в курс?");
  });

  it("shows a five-step program with one current lesson", () => {
    const html = renderToStaticMarkup(createElement(LaunchCourse));
    expect(html.match(/aria-pressed=/g)).toHaveLength(5);
    expect(html.match(/aria-pressed="true"/g)).toHaveLength(1);
    expect(html).toContain('id="lesson-summary"');
  });
});
