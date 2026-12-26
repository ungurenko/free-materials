import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import ExpertPrompts from "@/components/expert/ExpertPrompts";
import { IconArrowRight, IconArrowUpRight, IconTelegram } from "@/components/icons";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/config/site";
import { parseExpertBase } from "@/content/expertBase";

const TITLE = "30 промптов для эксперта — GPT-6 и Claude";
const DESCRIPTION = "30 бесплатных промптов для ChatGPT и Claude. Преврати голосовую заметку в пост, подготовь сценарий рилс или подбери ответ клиенту на «дорого».";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/expert" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/expert" },
  twitter: { title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  { title: "Скопируй промпт № 2", text: "Он в разделе «Контент». Вставь его в чат и в строке «Обо мне» напиши, чем занимаешься." },
  { title: "Добавь расшифровку", text: "В строку «Мои сырые мысли» вставь текст голосового со всеми повторами и оговорками. Отправь сообщение." },
  { title: "Ответь на три вопроса", text: "Можешь выбрать вариант или ответить своими словами. Когда получишь пост, загляни в список «Что я убрал» под ним." },
];

export default function ExpertPage() {
  const markdown = readFileSync(path.join(process.cwd(), "src/content/expert-base.md"), "utf8");
  const sections = parseExpertBase(markdown);
  const { author, socials } = siteConfig;

  return (
    <>
      <section className="relative overflow-hidden pb-4 pt-8 sm:pt-14 lg:pt-20">
        <div className="pointer-events-none absolute -left-32 top-40 size-80 rounded-full bg-lime-200/50 blur-3xl" aria-hidden />
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal className="relative z-10 min-w-0 max-w-2xl">
            <p className="pill w-fit border border-lime-300/70 bg-lime-100 px-3.5 py-2 text-lime-700">
              <span className="anim-pulse-dot size-1.5 rounded-full bg-lime-600" aria-hidden />
              Бесплатно · октябрь 2026
            </p>
            <h1 className="mt-5 min-w-0 break-words font-display text-[clamp(2rem,7vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
              База промптов <span className="text-lime-700">для эксперта</span>
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] font-medium leading-relaxed text-ink-soft sm:text-[1.2rem]">
              Когда ИИ делает пост из&nbsp;голосовой заметки, я&nbsp;прошу его показать, что он вырезал. Вдруг там как раз та&nbsp;фраза, ради которой ты всё это наговорил?
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#prompts" className="btn-primary h-auto min-h-12 w-full px-6 py-3 text-[0.9375rem] sm:w-fit">
                Все 30 промптов
                <IconArrowRight className="size-4 shrink-0" />
              </a>
            </div>
            <div className="mt-6 flex items-start gap-2.5 border-t border-line pt-4 text-[0.8125rem] leading-snug text-ink-soft">
              <span className="font-semibold text-lime-600" aria-hidden>✓</span>
              <p>В&nbsp;пяти разделах — промпты для блога и&nbsp;работы с&nbsp;клиентами. Начать можно в&nbsp;бесплатном ChatGPT или в&nbsp;Claude.</p>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto hidden w-full max-w-[420px] lg:block">
            <figure className="relative rotate-[1.2deg] rounded-[34px] border border-line bg-paper p-3 pb-12 shadow-[0_32px_76px_-38px_rgba(38,40,31,0.44)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-milk">
                <Image src={author.photo} alt={author.photoAlt} fill priority sizes="420px" className="object-cover object-center" />
              </div>
              <figcaption className="absolute -bottom-5 start-8 end-8 rounded-2xl border border-line bg-paper px-5 py-4 shadow-[0_18px_44px_-22px_rgba(38,40,31,0.35)]">
                <span className="block text-[0.9375rem] font-semibold text-ink">{author.name}</span>
                <span className="mt-0.5 block text-xs text-ink-soft">Собираю ИИ-помощников для блога, видео и&nbsp;работы с&nbsp;клиентами</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="container-x pt-12 sm:pt-16" aria-labelledby="how-title">
        <h2 id="how-title" className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-[2.15rem]">
          Попробуй на&nbsp;своей заметке
        </h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-lime-300/80 bg-lime-100 p-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.13em] text-lime-700">Шаг {index + 1}</span>
              <p className="mt-2 font-display text-[1.0625rem] font-semibold text-ink">{step.title}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <ExpertPrompts sections={sections} />

      <section className="container-x pt-16 sm:pt-20" aria-labelledby="next-title">
        <div className="grid gap-4 rounded-[26px] bg-moss-950 p-6 text-on-dark sm:p-10 lg:grid-cols-2 lg:gap-10">
          <div>
            <h2 id="next-title" className="font-display text-[1.5rem] font-semibold leading-tight sm:text-[2rem]">
              Если заявки приходят каждый день
            </h2>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-on-dark/80 sm:text-base">
              Я&nbsp;собираю ИИ-помощников для экспертов и&nbsp;малого бизнеса. Такой помощник может объяснить клиенту, что входит в&nbsp;цену и&nbsp;как пройдёт первая встреча. Напиши мне, о&nbsp;чём тебя чаще всего спрашивают.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end lg:justify-center">
            <a href="https://t.me/ungurenko" target="_blank" rel="noopener noreferrer" className="btn-primary h-auto min-h-12 w-full px-6 py-3 text-[0.9375rem] lg:w-fit">
              Написать Александру
              <IconArrowUpRight className="size-[1.125rem] shrink-0" />
            </a>
            <a href={socials.telegram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-on-dark/30 px-6 py-3 text-[0.9375rem] font-semibold transition hover:bg-on-dark/10 lg:w-fit">
              <IconTelegram className="size-[1.125rem]" />
              Новые промпты в Telegram-канале
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
