import Image from "next/image";
import { siteConfig } from "@/config/site";
import { pageCopy } from "@/content/leadmagnet";
import { IconArrowUpRight, IconSpark, IconTelegram } from "@/components/icons";
import TrackedCourseLink from "@/components/TrackedCourseLink";
import css from "./Common.module.css";

export function Topbar() {
  return (
    <header className={css.topbar}>
      <a href="#main" className={css.brand}>
        <span><IconSpark /></span>
        {pageCopy.header.brand}
      </a>
      <nav aria-label="Материалы">
        <a href="#projects">Проекты</a>
        <a href="#improvement-prompts-title">Доработка</a>
        <TrackedCourseLink placement="hero" className={css.course}>
          <span><span className={css.coursePrefix}>Курс </span>ВАЙБС</span> <IconArrowUpRight />
        </TrackedCourseLink>
      </nav>
      <a className={css.telegram} href={siteConfig.socials.telegram.url} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
        <IconTelegram /><span>Telegram</span>
      </a>
    </header>
  );
}

export function Byline() {
  return (
    <span className={css.byline}>
      <Image src={siteConfig.author.photo} width={36} height={36} alt="" />
      {siteConfig.author.name}
    </span>
  );
}

const symbols: Record<string, [string, string]> = {
  "project-page": ["Лендинг", "M4 3.5h16q2 0 2 2v13q0 2-2 2H4q-2 0-2-2v-13q0-2 2-2ZM2 9h20M6 6.3h.1m3 0h.1M6 13h5m-5 3.5h9"],
  calculator: ["Калькулятор", "M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v3H8zM8 13h.1m3.9 0h.1m3.9 0h.1M8 17.5h.1m3.9 0h.1m3.9 0h.1"],
  quiz: ["Квиз", "M6 4H4q-1 0-1 2v14q0 2 2 2h14q2 0 2-2V6q0-2-2-2h-1M8 2h8v5H8zM7 14l3.3 3.2L17 11"],
  "idea-generator": ["Идеи", "M9 17c0-3-4-3.5-4-8a7 7 0 1 1 14 0c0 4.5-4 5-4 8ZM10 21h4m-2-4v-5l-2-2m2 2 2-2"],
  "habit-tracker": ["Трекер", "M3 19V9m6 10V4m6 15v-7m6 7V6"],
  "telegram-bot": ["Telegram-бот", "M21.5 3 2 10.5l8 3.5 3.5 8 8-19ZM10 14 21.5 3"],
};

export function ProjectSymbol({ id }: { id: string }) {
  const [label, path] = symbols[id];
  return (
    <>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={path} />
      </svg>
      <span>{label}</span>
    </>
  );
}
