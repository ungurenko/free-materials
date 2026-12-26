import { describe, expect, it } from "vitest";
import {
  checklistItems,
  howToUseSteps,
  improvementPrompts,
  pageCopy,
  projects,
  safetyRules,
  services,
} from "./leadmagnet";

describe("leadmagnet content", () => {
  it("uses the approved concise copy on the first screen", () => {
    expect(pageCopy.header.brand).toBe("Бесплатные материалы");
    expect(pageCopy.hero.eyebrow).toBe("Бесплатный стартовый набор");
    expect(pageCopy.hero.lead).toBe(
      "11 готовых промптов, чтобы без опыта в\u00A0коде собрать первый сайт, веб-приложение или Telegram-бота и\u00A0довести его до\u00A0рабочей версии.",
    );
    expect(pageCopy.hero.paragraphs).toEqual([
      "Выберите один из\u00A0шести проектов, скопируйте промпт в\u00A0ИИ-сервис, а\u00A0затем доведите результат пятью короткими промптами.",
    ]);
    expect(pageCopy.hero.primaryAction).toBe("Выбрать проект");
    expect(pageCopy.hero.courseAction).toBe("Собрать свой проект на\u00A0ВАЙБС");
    expect(pageCopy.projects.eyebrow).toBe("Этап 1 из\u00A02");
    expect(pageCopy.projects.title).toBe("Выберите один из\u00A0шести проектов");
    expect(pageCopy.projects.description).toBe(
      "Начните с\u00A0задачи, которая пригодится вам, клиентам или бизнесу. Внутри каждой карточки — готовый промпт и\u00A0примеры адаптации.",
    );
    expect(pageCopy.resources.title).toBe("Материалы для первого запуска");
    expect(pageCopy.resources.description).toBe(
      "Откройте сервисы, чек-лист или правила безопасности, когда они понадобятся.",
    );
    expect(pageCopy.resources.servicesRecommendation).toBe(
      "Если не\u00A0знаете, что выбрать, начните с\u00A0Google AI Studio.",
    );
    expect(pageCopy.telegram).toEqual({
      title: "Новые промпты и\u00A0разборы проектов — в\u00A0Telegram",
      text: "В\u00A0канале я\u00A0публикую новые промпты и\u00A0показываю, как с\u00A0помощью ИИ создавать сайты, приложения, Telegram-ботов и\u00A0веб-сервисы.",
      note: "Собрали проект? Пришлите ссылку, скриншот или запись экрана — часть работ разберу в\u00A0канале.",
      buttonLabel: "Открыть Telegram-канал",
    });
    expect(pageCopy.footer.note).toBe("Возможности и\u00A0лимиты нейросетей могут меняться.");
  });

  it("contains exactly six source projects with complete modal content", () => {
    expect(projects).toHaveLength(6);
    expect(projects.map((project) => project.id)).toEqual([
      "project-page",
      "calculator",
      "quiz",
      "idea-generator",
      "habit-tracker",
      "telegram-bot",
    ]);
    expect(projects.map((project) => project.cardTitle)).toEqual([
      "Лендинг для услуги",
      "Калькулятор стоимости",
      "Квиз для клиента",
      "Генератор идей для\u00A0ниши",
      "Трекер прогресса",
      "Telegram-бот для\u00A0заявок",
    ]);
    expect(projects.map((project) => project.coverImage)).toEqual([
      "/images/project-covers/project-page.webp?v=20260817",
      "/images/project-covers/calculator.webp?v=20260817",
      "/images/project-covers/quiz.webp?v=20260817",
      "/images/project-covers/idea-generator.webp?v=20260817",
      "/images/project-covers/habit-tracker.webp?v=20260817",
      "/images/project-covers/telegram-bot.webp?v=20260925",
    ]);
    expect(new Set(projects.map((project) => project.coverImage)).size).toBe(projects.length);

    for (const project of projects) {
      expect(project.cardDescription.length).toBeGreaterThan(20);
      expect(project.description.length).toBeGreaterThan(40);
      expect(project.prompt.length).toBeGreaterThan(1_000);
      expect(project.services).toEqual(["Qwen", "Google AI Studio", "GLM"]);
      expect(project.coverImage.split("?")[0].endsWith(".webp")).toBe(true);
    }
  });

  it("contains six projects and compact launch resources", () => {
    expect(services.map((service) => service.name)).toEqual(["Google AI Studio", "Qwen", "GLM"]);
    expect(services.map((service) => service.url)).toEqual([
      "https://aistudio.google.com/",
      "https://qwen.ai/qwenchat",
      "https://chat.z.ai/",
    ]);
    expect(improvementPrompts).toHaveLength(5);
    expect(improvementPrompts.every((prompt) => prompt.text.length > 100)).toBe(true);
    expect(checklistItems).toHaveLength(10);
    expect(checklistItems[7]).toBe("в\u00A0проекте нет технических заглушек");
    expect(checklistItems[9]).toBe("результат можно показать другому человеку");
    expect(safetyRules.items).toHaveLength(8);
    expect(safetyRules.items.at(-1)).toBe("сведения, публикация которых может причинить вред.");
  });

  it("gives each project a distinct check between setup and troubleshooting", () => {
    const checks = projects.map((project) => {
      const steps = howToUseSteps(project);
      expect(steps).toHaveLength(3);
      expect(steps[1]).toEqual(project.check);
      expect(steps[1].trim()).not.toBe("");
      return steps[1];
    });
    expect(new Set(checks).size).toBe(projects.length);
  });

  it("presents improvement prompts as a dedicated next step", () => {
    expect(pageCopy.improvementPrompts).toEqual({
      eyebrow: "Этап 2 из\u00A02",
      title: "Доведите результат пятью промптами",
      description:
        "Отправляйте промпты в\u00A0том же диалоге по\u00A0одному: сначала проверьте работу приложения, затем мобильную версию, дизайн и\u00A0понятность интерфейса.",
      copyLabel: "Скопировать промпт",
      copiedStatus: "Промпт скопирован",
      copyErrorStatus: "Не удалось скопировать промпт",
    });
  });

  it("provides compact Hero copy for phone screens", () => {
    expect(pageCopy.hero.mobile).toEqual({
      eyebrow: "Бесплатный стартовый набор",
      meta: "6 проектов · 5 промптов для доводки · бесплатно",
    });
  });

  it("provides compact copy for the three secondary resources", () => {
    expect(pageCopy.usefulLinks).toEqual({
      eyebrow: "Ещё можно открыть",
      title: "Дополнительные материалы",
      description:
        "Уроки, идеи для вашей ниши и\u00A0новые разборы — если хотите продолжить самостоятельно.",
      youtube: {
        metaLabel: "Бесплатно · YouTube",
        title: "Бесплатные уроки и\u00A0прямые эфиры о\u00A0вайб-кодинге",
        description:
          "На\u00A0YouTube я\u00A0показываю, как создавать сайты, приложения и\u00A0Telegram-ботов с\u00A0помощью ИИ, и\u00A0провожу прямые эфиры по\u00A0вайб-кодингу.",
        buttonLabel: "Перейти на\u00A0YouTube",
      },
      ideaBot: {
        metaLabel: "Telegram-бот",
        title: "Пять идей для вашей ниши",
        description: "Опишите свою нишу, и\u00A0бот предложит пять проектов для старта.",
        buttonLabel: "Получить идеи в\u00A0Telegram",
      },
      telegram: {
        metaLabel: "Telegram",
        title: "Новые промпты и\u00A0разборы",
        description:
          "В\u00A0канале я\u00A0показываю, как с\u00A0помощью ИИ создавать сайты, приложения, ботов и\u00A0сервисы.",
        buttonLabel: "Открыть канал",
      },
    });
  });

  it("keeps modal labels and completion copy in the shared dictionary", () => {
    expect(pageCopy.projectModal).toEqual(
      expect.objectContaining({
        openLabel: "Открыть промпт",
        copyLabel: "Скопировать промпт",
        copiedStatus: "Промпт скопирован",
        copyErrorStatus: "Не удалось скопировать промпт",
      }),
    );
    expect(pageCopy.resources.completeStatus).toBe(
      "Готово: вы\u00A0проверили первый проект по\u00A0всем пунктам.",
    );
  });

  it("keeps user-facing copy free from rejected typography and terminology", () => {
    const collectText = (value: unknown): string[] => {
      if (typeof value === "string") return [value];
      if (Array.isArray(value)) return value.flatMap(collectText);
      if (value && typeof value === "object") return Object.values(value).flatMap(collectText);
      return [];
    };
    const allCopy = collectText({
      pageCopy,
      services,
      projects,
      improvementPrompts,
      safetyRules,
      checklistItems,
      howToUseSteps: projects.map(howToUseSteps),
    }).join("\n");

    expect(allCopy).not.toMatch(/\bпромт(?:а|е|ом|у|ы|ов|ами|ах)?\b/iu);
    expect(allCopy).not.toContain("...");
    expect(allCopy).not.toMatch(/\s-\s/u);
    expect(pageCopy.hero.mobile.meta).not.toContain("30–60");
  });

  it("replaces subjective prompt wording with observable requirements", () => {
    const prompts = Object.fromEntries(projects.map((project) => [project.id, project.prompt]));
    const allPrompts = projects.map((project) => project.prompt).join("\n");

    expect(prompts["project-page"]).toContain("одно целевое действие");
    expect(prompts["project-page"]).toContain("Не выдумывай отзывы, цифры, кейсы и гарантии");
    expect(prompts.calculator).toContain("кнопки «Рассчитать»");
    expect(prompts.calculator).toContain("формулу, которая соответствует выбранной теме");
    expect(prompts.quiz).toContain(
      "стартовый экран с\u00A0названием, короткой инструкцией и\u00A0кнопкой «Начать»",
    );
    expect(prompts["habit-tracker"]).toContain(
      "уведомления, которые называют выполненное действие или объясняют, как исправить ошибку",
    );
    expect(allPrompts).not.toMatch(
      /красивый стартовый экран|современный и удобный дизайн|понятная кнопка расчёта|аккуратные уведомления|разумная формула/iu,
    );
  });

  it("gives every web project a professional role and protection from template AI design", () => {
    const webProjects = projects.filter((project) => project.id !== "telegram-bot");
    const prompts = Object.fromEntries(webProjects.map((project) => [project.id, project.prompt]));

    for (const prompt of Object.values(prompts)) {
      const sectionPositions = [
        "Роль и навыки",
        "Специализация",
        "Задача",
        "Визуальное направление",
        "Функции",
        "Ограничения",
        "Проверка",
      ].map((section) => prompt.indexOf(section));

      expect(sectionPositions.every((position) => position >= 0)).toBe(true);
      expect(sectionPositions).toEqual([...sectionPositions].sort((a, b) => a - b));
      expect(prompt).toContain("Работай как автономная продуктовая команда");
      expect(prompt).toContain(
        "продуктовый разработчик, UX/UI-дизайнер, редактор интерфейсов и тестировщик",
      );
      expect(prompt).toContain("Не останавливайся после описания концепции");
      expect(prompt).toContain("Выбери одну визуальную идею, связанную с темой проекта");
      expect(prompt).toContain("Избегай шаблонного AI-дизайна");
      expect(prompt).toContain("фиолетово-синих свечений");
      expect(prompt).toContain("большого пустого первого экрана");
    }

    expect(prompts["project-page"]).toContain("сформулировать ясный оффер");
    expect(prompts.calculator).toContain("граничные значения");
    expect(prompts.quiz).toContain("прозрачную систему подсчёта");
    expect(prompts["idea-generator"]).toContain("логику категорий");
    expect(prompts["habit-tracker"]).toContain("логику дат и этапов");
  });

  it("gives the Telegram bot prompt a safe beginner-friendly Python setup", () => {
    const prompt = projects.find((project) => project.id === "telegram-bot")?.prompt ?? "";
    const sectionPositions = [
      "Роль и навыки",
      "Специализация",
      "Задача",
      "Сценарий диалога",
      "Функции",
      "Ограничения",
      "Запуск",
      "Проверка",
    ].map((section) => prompt.indexOf(section));

    expect(sectionPositions.every((position) => position >= 0)).toBe(true);
    expect(sectionPositions).toEqual([...sectionPositions].sort((a, b) => a - b));
    expect(prompt).toContain("aiogram 3");
    expect(prompt).toContain("BOT_TOKEN и ADMIN_ID");
    expect(prompt).toContain("@BotFather");
    expect(prompt).toContain("Никогда не вписывай токен прямо в код");
    expect(prompt).toContain("Не выдумывай цены, адреса, отзывы и гарантии");
    expect(prompt).toContain("пока на компьютере открыто окно терминала");
  });

  it("keeps project ids unique and replacement markers source-accurate", () => {
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
    expect(projects.map((project) => project.replace)).toEqual([
      "[ОПИШИТЕ, ЧТО ВЫ ПРЕДЛАГАЕТЕ, КОМУ И КАКОЕ ДЕЙСТВИЕ НУЖНО СОВЕРШИТЬ]",
      "[ВПИШИТЕ, ЧТО ОН ДОЛЖЕН РАССЧИТЫВАТЬ]",
      "[ВПИШИТЕ ТЕМУ ТЕСТА]",
      "[ВПИШИТЕ ТЕМУ]",
      "[ОПИШИТЕ ПРОГРАММУ, ЦЕЛЬ И\u00A0ДЕЙСТВИЯ ДЛЯ ОТМЕТКИ]",
      "[ОПИШИТЕ УСЛУГУ, КОМУ ОНА НУЖНА И\u00A0КАКИЕ ДАННЫЕ СОБРАТЬ В\u00A0ЗАЯВКЕ]",
    ]);
  });

  it("packages six project prompts and five improvement prompts as one starter kit", () => {
    expect(projects).toHaveLength(6);
    expect(improvementPrompts).toHaveLength(5);
    expect(pageCopy.hero.lead).toContain("11 готовых промптов");
    expect(pageCopy.hero.mobile.meta).toContain("6 проектов · 5 промптов");
  });
});
