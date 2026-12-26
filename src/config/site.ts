// ============================================================
//  КОНФИГУРАЦИЯ САЙТА
//  Здесь меняются: автор, соцсети, SEO, аналитика.
// ============================================================

interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

interface AnalyticsConfig {
  cloudflare: {
    enabled: boolean;
    token: string;
  };
  umami: {
    enabled: boolean;
    websiteId?: string;
    src: string;
  };
}
interface PromoMedia {
  src: string;
  alt: string;
}

interface PromoBannerConfig {
  enabled: boolean;
  id: string;
  launch: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    price: string;
    access: string;
    extra: string;
  };
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  buttonLabel: string;
  url: string;
  logo: PromoMedia;
  image: PromoMedia;
}

interface SiteConfig {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  socialPreviewImage: string;
  socialPreviewAlt: string;
  author: {
    name: string;
    role: string;
    initials: string;
    heroIntro: string;
    photo: string;
    photoAlt: string;
  };
  promoBanner: PromoBannerConfig;
  socials: {
    telegram: SocialLink;
    instagram: SocialLink;
    youtube: SocialLink;
    ideaBot: SocialLink;
  };
  analytics: AnalyticsConfig;
}

export const siteConfig: SiteConfig = {
  siteName: "Стартовый набор для вайб-кодинга",
  siteDescription:
    "Попробуйте шесть проектов прямо на странице. Для каждого я подготовил промпт, по которому ИИ соберёт первую версию. Ещё пять пригодятся для доработки.",
  siteUrl: "https://free.ungurenko.ru",
  socialPreviewImage: "/social-preview.png",
  socialPreviewAlt:
    "Стартовый набор для вайб-кодинга — 10 готовых промптов от Александра Унгуренко",

  author: {
    name: "Александр Унгуренко",
    role: "Показываю, как создавать сайты, приложения и\u00A0ИИ-агентов",
    initials: "АУ",
    heroIntro:
      "Я Александр Унгуренко. Пришёл в AI-разработку без классического опыта программирования и показываю, как с помощью ИИ создавать сайты, приложения, Telegram-ботов и цифровые сервисы.",
    photo: "/images/author.webp",
    photoAlt: "Александр Унгуренко",
  },

  promoBanner: {
    enabled: true,
    id: "vibes-course",
    launch: {
      eyebrow: "Курс по вайб-кодингу с нуля",
      title: "ВАЙБС",
      description: "На курсе вы с помощью ИИ запустите два проекта. Сначала свой лендинг, потом веб‑сервис. Если застрянете, пишите мне в Telegram. Отвечаю сам.",
      buttonLabel: "Посмотреть курс",
      price: "9.990₽",
      access: "Доступ навсегда",
      extra: "Подписка на ИИ оплачивается отдельно, до 20 $ в месяц.",
    },
    eyebrow: "Следующий шаг — ВАЙБС",
    title: "Пройдите тот же путь на\u00A0двух своих проектах",
    description:
      "Стартовый набор помогает попробовать процесс на\u00A0готовом промпте. На\u00A0ВАЙБС вы\u00A0соберёте и\u00A0опубликуете свой лендинг и\u00A0веб-сервис — с\u00A0уроками, готовыми инструментами и\u00A0поддержкой.",
    meta: "Старт сразу · два проекта · от\u00A09\u202F990\u00A0₽ · доступ навсегда",
    buttonLabel: "Посмотреть программу курса",
    url: "https://vibes.ungurenko.ru",
    logo: {
      src: "/images/vibes-logo.webp",
      alt: "ВАЙБС",
    },
    image: {
      src: "/images/vibes-platform.webp",
      alt: "Учебная платформа курса ВАЙБС",
    },
  },

  socials: {
    telegram: {
      label: "Telegram",
      handle: "@ungurenko_adout_digital",
      url: "https://t.me/ungurenko_adout_digital",
    },
    instagram: {
      label: "Instagram",
      handle: "@ungurenko",
      url: "https://www.instagram.com/ungurenko",
    },
    youtube: {
      label: "YouTube",
      handle: "@ungurenkos",
      url: "https://www.youtube.com/@ungurenkos",
    },
    ideaBot: {
      label: "Бот с идеями",
      handle: "@Vibecoding_Ideas_Bot",
      url: "https://t.me/Vibecoding_Ideas_Bot",
    },
  },

  analytics: {
    cloudflare: {
      enabled: true,
      token: "9986d96ba3bb4bc38ff5359411de7533",
    },
    umami: {
      enabled: false,
      websiteId: undefined,
      src: "https://cloud.umami.is/script.js",
    },
  },
};
