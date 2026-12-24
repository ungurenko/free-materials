import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/config/site";
import { pageCopy } from "@/content/leadmagnet";
import { CartridgeLinks, OrbitLinks, RobotLinks } from "./MoreLinks";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => createElement("img", { alt }) }));

describe("Additional material variants", () => {
  for (const Variant of [RobotLinks, CartridgeLinks, OrbitLinks]) {
    it(`${Variant.name} exposes each destination with its own description`, () => {
      const html = renderToStaticMarkup(createElement(Variant));
      expect(html).toContain(pageCopy.usefulLinks.title);
      expect(html).toContain('aria-labelledby="useful-links-title"');
      expect(html.match(/id="useful-links-title"/g)).toHaveLength(1);
      expect(html.match(/<a /g)).toHaveLength(3);
      const rows = html.split("<li ").slice(1);
      expect(rows).toHaveLength(3);
      for (const [i, key] of (["youtube", "ideaBot", "telegram"] as const).entries()) {
        const row = rows[i].split("</li>")[0];
        expect(row).toContain(`href="${siteConfig.socials[key].url}"`);
        expect(row).toContain('target="_blank"');
        expect(row).toContain('rel="noopener noreferrer"');
        expect(row).toContain(`aria-describedby="more-${key}"`);
        expect(row).toContain(`<p id="more-${key}">`);
      }
      expect(rows[0]).toContain("YouTube");
      expect(rows[1]).toMatch(/бот/i);
      expect(rows[1]).toMatch(/пять идей/i);
      expect(rows[2]).toMatch(/канал/i);
      expect(rows[2]).toMatch(/промпты/i);
    });
  }
});
