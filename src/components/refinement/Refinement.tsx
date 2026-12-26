"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { IconArrowRight, IconCheck, IconCopy, IconSpark } from "@/components/icons";
import { Mark } from "@/components/showcase/Examples";
import { improvementPrompts as prompts, pageCopy } from "@/content/leadmagnet";
import { copyText } from "@/lib/copy";
import { parseChecklistState } from "@/lib/leadmagnet-state";
import { sparkBurst } from "@/lib/celebrate";
import keycap from "./art/key.webp";
import cassette from "./art/tape.webp";
import board from "./art/board.webp";
import s from "./Refinement.module.css";

const copy = pageCopy.improvementPrompts;
const short = ["Ошибки", "Телефон", "Дизайн", "Простота", "Финал"];
const names = ["Исправить ошибки", "Адаптировать под телефон", "Улучшить дизайн", "Упростить интерфейс", "Проверить результат"];
const number = (i: number) => String(i + 1).padStart(2, "0");
const checklistKey = "vibeCodingRefinements:v1";
const instructions = "Отправляйте промпты по одному в тот же чат. После каждой правки проверяйте, не сломалось ли что-нибудь. Даже если вы всего лишь попросили перекрасить кнопку «Рассчитать», нажмите на неё и сверьте сумму.";

function StepIcon({ index }: { index: number }) {
  const paths = [
    "M8 8a4 4 0 0 1 8 0M9 5 7 3m8 2 2-2M6 9h12v6a6 6 0 0 1-12 0V9ZM3 6l3 4m15-4-3 4M2 14h4m12 0h4M3 21l4-4m14 4-4-4m-5-4v8",
    "M7 2h10q1.5 0 1.5 2v16q0 2-1.5 2H7q-1.5 0-1.5-2V4q0-2 1.5-2ZM10 5h4m-3 14h2",
    "M11 21a9 9 0 1 1 10-9c0 3-2 4-4 4h-2c-2 0-2 1-1 2.5 1 2-1 2.5-3 2.5ZM6 12h.2M9 7.5h.2m4.5-1h.2M17 10h.2",
    "M4 5h16M4 12h10M4 19h6m4-1 2 2 5-6",
    "M5 22V4m0 0c5-5 9 4 15-1v11c-6 5-10-4-15 1",
  ];
  return <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden><path d={paths[index]} /></svg>;
}

function useSteps() {
  const [index, select] = useState(0);
  const [copied, setCopied] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ index: number; ok: boolean } | null>(null);
  const attempt = useRef(0);
  const current = prompts[index];
  const choose = (next: number) => {
    if (next === index || next < 0 || next >= prompts.length) return;
    select(next);
    setFeedback(null);
  };
  const duplicate = async (trigger: HTMLButtonElement) => {
    const request = ++attempt.current;
    const ok = await copyText(current.text);
    if (!trigger.isConnected || request !== attempt.current) return;
    if (ok) {
      setCopied(previous => previous.includes(index) ? previous : [...previous, index]);
      sparkBurst(trigger);
    }
    setFeedback({ index, ok });
  };
  return { index, choose, copied, duplicate, current, feedback: feedback?.index === index ? feedback : null };
}

type Steps = ReturnType<typeof useSteps>;

function Heading({ children }: { children: ReactNode }) {
  return <header className={s.head}>
    <span className={s.eyebrow}><IconSpark />{copy.eyebrow}</span>
    <h2 id="improvement-prompts-title">{children}</h2>
    <p>{instructions}</p>
  </header>;
}

function Prompt({ steps, next = true }: { steps: Steps; next?: boolean }) {
  const { current, index, choose, duplicate, feedback, copied } = steps;
  return <article className={s.detail} aria-labelledby="selected-improvement">
    <div className={s.progress}>
      <span>Шаг {index + 1} из {prompts.length}</span>
      {copied.includes(index) && <span className={s.copied}><IconCheck />Скопировано</span>}
    </div>
    <div aria-live="polite">
      <h3 id="selected-improvement">{current.title}</h3>
      <p className={s.content} key={current.id}>{current.text}</p>
    </div>
    <div className={s.actions}>
      <button type="button" className={s.copy} onClick={event => duplicate(event.currentTarget)}
        aria-label={copy.copyLabel + " — " + current.title}>
        {feedback?.ok ? <IconCheck /> : <IconCopy />}{copy.copyLabel}
      </button>
      {next && <button className={s.forward} type="button" onClick={() => choose((index + 1) % prompts.length)}>
        {index + 1 === prompts.length ? "К началу" : "Следующий шаг"} <IconArrowRight />
      </button>}
    </div>
    <div role="status" aria-live="polite" className={feedback && !feedback.ok ? s.error : "sr-only"}>
      {feedback && (feedback.ok ? copy.copiedStatus : "Не удалось скопировать. Выделите текст промпта и скопируйте вручную.")}
    </div>
  </article>;
}

export function KeyPanel() {
  const steps = useSteps();
  const keyboard = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const position: Record<string, number> = {
      ArrowLeft: (steps.index + prompts.length - 1) % prompts.length,
      ArrowRight: (steps.index + 1) % prompts.length, Home: 0, End: prompts.length - 1,
    };
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const i = /^[1-5]$/.test(e.key) ? +e.key - 1 : position[e.key];
    if (i === undefined) return;
    e.preventDefault();
    steps.choose(i);
    keyboard.current?.querySelectorAll("button")[i]?.focus({ preventScroll: true });
  };
  return <section className={s.section + " " + s.keys} aria-labelledby="improvement-prompts-title" onKeyDown={onKey}>
    <div className={s.center}>
      <Heading>Что <Mark>доработать?</Mark></Heading>
      <div className={s.keyboard} ref={keyboard} role="group" aria-label="Пять промптов для доработки">
        {prompts.map((prompt, i) => <button type="button" key={prompt.id} aria-pressed={i === steps.index}
          aria-label={number(i) + " " + prompt.title + (steps.copied.includes(i) ? ". Скопировано" : "")}
          onClick={() => steps.choose(i)}>
          <span className={s.key}>
            <Image src={keycap} alt="" sizes="(max-width: 700px) 17vw, 145px" />
            <StepIcon index={i} /><b>{i + 1}</b>
          </span>
          <span className={s.keyName}>{short[i]}{steps.copied.includes(i) && <IconCheck />}</span>
        </button>)}
      </div>
      <Prompt steps={steps} />
    </div>
  </section>;
}

function Tape({ steps }: { steps: Steps }) {
  const { index, choose } = steps;
  return <div className={s.player}>
    <div className={s.tape}>
      <Image src={cassette} alt="" sizes="(max-width: 760px) 85vw, 505px" />
      <div className={s.tapeLabel}><b>{number(index)}</b><strong>{names[index]}</strong></div>
      {[0, 1].map(side => <span className={s.spool} key={side} aria-hidden style={{ transform: "rotate(" + index * 255 + "deg)" }}>
        <Image src={cassette} alt="" sizes="(max-width: 760px) 85vw, 505px" />
      </span>)}
    </div>
    <div className={s.controls}>
      <button type="button" disabled={index === 0} onClick={() => choose(index - 1)} aria-label="Предыдущий промпт"><IconArrowRight /></button>
      <div className={s.stops} role="group" aria-label="Перейти к промпту">
        {prompts.map((p, i) => <button key={p.id} type="button" aria-pressed={i === index} aria-label={number(i) + " " + p.title + (steps.copied.includes(i) ? ". Скопировано" : "")}
          onClick={() => choose(i)}>{number(i)}{steps.copied.includes(i) && <IconCheck />}</button>)}
      </div>
      <button type="button" disabled={index === prompts.length - 1} onClick={() => choose(index + 1)} aria-label="Следующий промпт"><IconArrowRight /></button>
    </div>
  </div>;
}

export function TapePanel() {
  const steps = useSteps();
  return <section className={s.section + " " + s.deck} aria-labelledby="improvement-prompts-title">
    <div className={s.layout}>
      <Heading>Пять промптов<br /> для <Mark>доработки</Mark></Heading>
      <Tape steps={steps} />
      <Prompt steps={steps} next={false} />
    </div>
  </section>;
}

function readChecklist() {
  try { return localStorage.getItem(checklistKey) ?? "[]"; }
  catch { return null; }
}

function subscribeChecklist(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(checklistKey, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(checklistKey, notify);
  };
}

export function BoardPanel() {
  const steps = useSteps();
  const stored = useSyncExternalStore(subscribeChecklist, readChecklist, () => "[]");
  const [fallback, setFallback] = useState<number[] | null>(null);
  const memory = stored !== null && fallback === null;
  const done = fallback ?? parseChecklistState(stored, prompts.length);
  const toggle = (index: number) => {
    const updated = done.includes(index) ? done.filter(i => i !== index) : [...done, index];
    if (!memory) return setFallback(updated);
    try {
      localStorage.setItem(checklistKey, JSON.stringify(updated));
      window.dispatchEvent(new Event(checklistKey));
    } catch { setFallback(updated); }
  };
  const next = prompts.findIndex((_, i) => !done.includes(i));
  return <section className={s.section + " " + s.tasks} aria-labelledby="improvement-prompts-title">
    <div className={s.layout}>
      <Heading>Доработка <Mark>по шагам</Mark></Heading>
      <div className={s.board}>
        <Image src={board} alt="" sizes="(max-width: 820px) 98vw, 620px" />
        <div className={s.sheet}>
          <div className={s.log}><strong>План доработки</strong><span aria-live="polite">Готово {done.length} из {prompts.length}</span></div>
          <ul>{prompts.map((p,i) => <li key={p.id} data-complete={done.includes(i)} data-selected={steps.index === i}>
            <label>
              <input type="checkbox" checked={done.includes(i)} onChange={() => toggle(i)} aria-label={"Готово — " + names[i]} />
              <IconCheck />
            </label>
            <button type="button" aria-pressed={steps.index === i} onClick={() => steps.choose(i)}>
              <span>{names[i]}</span>{steps.index === i ? <IconArrowRight /> : steps.copied.includes(i) && <IconCopy />}
            </button>
          </li>)}</ul>
        </div>
      </div>
      <div className={s.notes}>
        <Prompt steps={steps} next={false} />
        <div className={s.reminder}>
          {next === -1 ? <span><IconCheck />Все пять шагов отмечены</span> :
            done.includes(steps.index) ? <button type="button" onClick={() => steps.choose(next)}>К следующему заданию <IconArrowRight /></button> :
              <button type="button" onClick={() => toggle(steps.index)}><IconCheck />Отметить как готовое</button>}
          <small>{memory ? "Отметки сохраняются в этом браузере." : "Отметки сохранятся только до перезагрузки."}</small>
        </div>
      </div>
    </div>
  </section>;
}
