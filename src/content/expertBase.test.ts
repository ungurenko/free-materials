import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseExpertBase } from "./expertBase";

const markdown = readFileSync(new URL("./expert-base.md", import.meta.url), "utf8");

describe("expert prompt base", () => {
  it("keeps all 30 prompts in 5 sections, numbered in order", () => {
    const sections = parseExpertBase(markdown);
    const numbers = sections.flatMap((s) => s.prompts.map((p) => p.number));

    expect(sections.map((s) => s.id)).toEqual(["kontent", "zayavki", "instrumenty", "biznes", "pomoshnik"]);
    expect(numbers).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });

  it("gives every prompt a full text without leaking markdown fences or the author footer", () => {
    const prompts = parseExpertBase(markdown).flatMap((s) => s.prompts);

    for (const prompt of prompts) {
      expect(prompt.text.length).toBeGreaterThan(200);
      expect(prompt.text).not.toContain("```");
      expect(prompt.text).not.toContain("Собрал Александр");
    }
  });

  it("fails loudly on an unknown section instead of dropping prompts", () => {
    expect(() => parseExpertBase("## Новый раздел\n")).toThrow("Неизвестный раздел");
  });
});
