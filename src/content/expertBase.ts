// Разбор «Базы промптов для эксперта» из expert-base.md.
// Текст правится только в markdown-файле, страница /expert собирается из него при сборке.

export interface ExpertPrompt {
  number: number;
  title: string;
  when: string;
  howToUse?: string;
  text: string;
}

export interface ExpertSection {
  id: string;
  title: string;
  intro: string;
  prompts: ExpertPrompt[];
}

// Короткие адреса вкладок для ссылок вида /expert#zayavki.
const SECTION_IDS: Record<string, string> = {
  "Контент": "kontent",
  "Заявки и клиенты": "zayavki",
  "Мини-инструменты в чате": "instrumenty",
  "Бизнес": "biznes",
  "Свой помощник": "pomoshnik",
};

export function parseExpertBase(markdown: string): ExpertSection[] {
  const sections: ExpertSection[] = [];
  let section: ExpertSection | undefined;
  let prompt: ExpertPrompt | undefined;
  let codeLines: string[] | undefined;

  for (const line of markdown.split("\n")) {
    if (codeLines) {
      if (line.trim() === "```") {
        if (!prompt) throw new Error("Блок промпта без заголовка ###");
        prompt.text = codeLines.join("\n").trim();
        codeLines = undefined;
      } else {
        codeLines.push(line);
      }
      continue;
    }

    if (line.trim() === "---") break; // подпись автора в конце файла

    const sectionMatch = line.match(/^## (.+)$/);
    if (sectionMatch) {
      const title = sectionMatch[1].trim();
      const id = SECTION_IDS[title];
      if (!id) throw new Error(`Неизвестный раздел: ${title}`);
      section = { id, title, intro: "", prompts: [] };
      sections.push(section);
      prompt = undefined;
      continue;
    }

    const promptMatch = line.match(/^### (\d+)\. (.+)$/);
    if (promptMatch) {
      if (!section) throw new Error(`Промпт вне раздела: ${line}`);
      prompt = { number: Number(promptMatch[1]), title: promptMatch[2].trim(), when: "", text: "" };
      section.prompts.push(prompt);
      continue;
    }

    if (line.startsWith("```")) {
      codeLines = [];
      continue;
    }

    if (prompt && line.startsWith("Когда нужен:")) {
      prompt.when = line.slice("Когда нужен:".length).trim();
    } else if (prompt && line.startsWith("Как использовать:")) {
      prompt.howToUse = line.slice("Как использовать:".length).trim();
    } else if (section && !prompt && line.trim()) {
      section.intro = section.intro ? `${section.intro} ${line.trim()}` : line.trim();
    }
  }

  for (const s of sections) {
    for (const p of s.prompts) {
      if (!p.text || !p.when) throw new Error(`Промпт ${p.number} без текста или «Когда нужен»`);
    }
  }
  return sections;
}
