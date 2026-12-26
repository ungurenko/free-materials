"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { IconArrowRight, IconArrowUpRight, IconSpark } from "@/components/icons";
import { ProjectSymbol } from "@/components/hero/Common";
import { Mark, Result } from "@/components/showcase/Examples";
import { projects, pageCopy, type Project } from "@/content/leadmagnet";
import disk from "./art/disk.webp";
import handheld from "./art/console.webp";
import timer from "./art/timer.webp";
import s from "./Catalog.module.css";

const labels: Record<string, [string, string, string]> = {
  "project-page": ["Лендинг", "для услуги", "Расскажите об услуге и пригласите на запись"],
  calculator: ["Калькулятор", "стоимости", "Рассчитайте цену по параметрам клиента"],
  quiz: ["Квиз", "для клиента", "Подберите услугу по пяти ответам"],
  "idea-generator": ["Генератор", "идей", "Найдите темы для своего блога"],
  "habit-tracker": ["Трекер", "прогресса", "Отмечайте привычки и следите за целью"],
  "telegram-bot": ["Telegram-бот", "для заявок", "Собирайте заявки в Telegram"],
};

const projectName = (p: Project) => labels[p.id].slice(0, 2).join(" ");
const duration = (p: Project) => p.time.replace("минут", "мин");
const openLabel = (p: Project) => [pageCopy.projectModal.openLabel + " — " + p.cardTitle, p.level, p.time, p.isNew && pageCopy.projects.newLabel].filter(Boolean).join(". ");

function Stage() {
  return <div className={s.stage}><IconSpark />{pageCopy.projects.eyebrow}</div>;
}

function SymbolIcon({ id }: { id: string }) {
  return <span aria-hidden className={s.symbol}><ProjectSymbol id={id} /></span>;
}

export function DiskLibrary() {
  return (
    <section id="projects" aria-labelledby="projects-title" className={s.catalog + " " + s.library}>
      <Stage />
      <h2 id="projects-title">Выберите <Mark>проект</Mark></h2>
      <p>Нажмите на дискету, чтобы открыть промпт</p>
      <ul className={s.disks}>
        {projects.map((p, index) => (
          <li key={p.id}>
            <a href={"#" + p.id} className={s.disk} aria-label={openLabel(p)}>
              <Image src={disk} alt="" sizes="(max-width: 640px) 46vw, 270px" />
              <span className={s.label}>
                <span className={s.labelHead}><SymbolIcon id={p.id} /><span>0{index + 1}</span><IconArrowUpRight /></span>
                <strong>{labels[p.id][0]}<br />{labels[p.id][1]}</strong>
              </span>
              <span className={s.spec}><span>{p.level}</span><span>{duration(p)}</span></span>
              {p.isNew && <span className={s.sticker}>Новинка</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ResetIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" aria-hidden>
    <path d="M3 11a9 9 0 1 1 2.8 7.5M3 4v7h7"/>
  </svg>;
}

export function ConsolePicker() {
  const [selected, setSelected] = useState(0);
  const [restart, setRestart] = useState(0);
  const current = projects[selected];
  const shift = (offset: number) => (selected + projects.length + offset) % projects.length;
  const navigate = (event: KeyboardEvent<HTMLButtonElement>) => {
    const stride = window.matchMedia("(max-width: 780px)").matches ? 2 : 1;
    const targets: Record<string, number> = {
      ArrowDown: shift(stride), ArrowUp: shift(-stride),
      ArrowLeft: shift(-1), ArrowRight: shift(1),
      Home: 0, End: projects.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    document.getElementById("choice-" + projects[targets[event.key]].id)?.focus({ preventScroll: true });
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className={s.catalog + " " + s.arcade}>
      <div className={s.station}>
        <div className={s.heading}>
          <Stage />
          <h2 id="projects-title">Что <Mark>соберём?</Mark></h2>
          <p aria-live="polite">{current.cardDescription}</p>
        </div>
        <div className={s.menu} role="tablist" aria-label="Примеры проектов" aria-orientation="vertical">
          {projects.map((p, index) =>
            <button type="button" key={p.id} role="tab" id={"choice-" + p.id} aria-selected={selected === index}
              aria-controls={"sample-" + p.id} tabIndex={selected === index ? 0 : -1}
              onFocus={() => setSelected(index)} onClick={() => setSelected(index)} onKeyDown={navigate}>
              <SymbolIcon id={p.id} /><strong>{projectName(p)}</strong>
              {p.isNew && <i aria-label="Новинка">✦</i>}
              <small>{duration(p)}</small><IconArrowRight />
            </button>
          )}
        </div>
        <div className={s.right}>
          <div className={s.device}>
            <Image src={handheld} sizes="(max-width: 850px) 100vw, 50vw" alt="" />
            {projects.map((p, index) => (
              <div key={p.id} role="tabpanel" className={s.screen} aria-labelledby={"choice-" + p.id}
                hidden={index !== selected} id={"sample-" + p.id}>
                {index === selected && <Result key={restart} id={p.id} live />}
              </div>
            ))}
            <button className={s.prev} type="button" onClick={() => setSelected(shift(-1))} aria-label="Предыдущий пример"><IconArrowRight /></button>
            <button className={s.next} type="button" onClick={() => setSelected(shift(1))} aria-label="Следующий пример"><IconArrowRight /></button>
            <button className={s.reset} type="button" onClick={() => setRestart(n => n + 1)} aria-label="Начать пример заново"><ResetIcon /></button>
          </div>
          <div className={s.under}>
            <div aria-live="polite"><strong>{projectName(current)}</strong><small>{current.level} · {duration(current)}</small></div>
            <a href={"#" + current.id}>{pageCopy.projects.openLabel} <IconArrowUpRight /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Each stop adds at least one project, using the longer estimate in the catalog.
const estimate = (p: Project) => Number(p.time.match(/\d+/g)?.at(-1));
export const stops = Array.from(new Set(projects.map(estimate))).sort((a,b) => a - b);
export const withinTime = (minutes: number) => projects.filter(p => estimate(p) <= minutes);

const bars = ["M3 1H17","M19 3V16","M19 20V33","M3 35H17","M1 20V33","M1 3V16","M3 18H17"];
const digits = ["012345","12","01643","01236","5612","05623","056432","012","0123456","012356"];

function Display({ minutes }: { minutes: number }) {
  const parts = [Math.floor(minutes / 60), minutes % 60].map(n => String(n).padStart(2, "0"));
  return <output className={s.display} aria-live="polite" aria-label="Доступное время">
    <span className="sr-only">{minutes} минут</span>
    <svg viewBox="0 0 114 38" stroke="currentColor" strokeWidth="3.3" strokeLinecap="square" aria-hidden>
      {parts.join("").split("").map((d,i) => <g key={i} transform={"translate(" + (i*27 + (i > 1 ? 9 : 2)) + " 1)"}>
        {bars.map((bar,n) => <path key={n} d={bar} opacity={digits[+d].includes(String(n)) ? 1 : .065} />)}
      </g>)}
      <path d="M57 12v1M57 25v1"/>
    </svg>
    <span aria-hidden>часы</span><span aria-hidden>минуты</span>
  </output>;
}

export function ProjectTimer() {
  const last = stops.length - 1;
  const [position, setPosition] = useState(last);
  const matches = withinTime(stops[position]);
  return (
    <section id="projects" aria-labelledby="projects-title" className={s.catalog + " " + s.timed}>
      <div className={s.desk}>
        <div className={s.intro}>
          <Stage />
          <h2 id="projects-title">Сколько есть<br /> <Mark>времени?</Mark></h2>
          <p>Укажите время кнопками − и +, чтобы увидеть подходящие проекты.</p>
          <div className={s.clock}>
            <Image src={timer} alt="" sizes="(max-width: 600px) 80vw, 400px" />
            <Display minutes={stops[position]} />
            <button type="button" disabled={position === 0} onClick={() => setPosition(position - 1)} aria-label="Уменьшить время">−</button>
            <button type="button" disabled={position === last} onClick={() => setPosition(position + 1)} aria-label="Увеличить время">+</button>
            <button type="button" onClick={() => setPosition(last)} aria-label="Сбросить время и показать все проекты"><ResetIcon /></button>
          </div>
        </div>
        <div className={s.list}>
          <div className={s.legend}>
            <span aria-live="polite">Проекты · {matches.length} из {projects.length}</span>
            {position === last ? <span>Открыть промпт <IconArrowUpRight /></span> : <button type="button" onClick={() => setPosition(last)}>Показать все</button>}
          </div>
          <ul className={matches.length <= 2 ? s.shortlist : undefined}>{matches.map(p => (
            <li key={p.id}>
              <a href={"#" + p.id} aria-label={openLabel(p)}>
                <SymbolIcon id={p.id} />
                <span><strong>{projectName(p)}{p.isNew && <i aria-label="Новинка"> ✦</i>}</strong>
                  <span>{labels[p.id][2]}</span></span>
                <span className={s.data}><b>{duration(p)}</b>{p.level}</span>
                <IconArrowUpRight />
              </a>
              {matches.length <= 2 && <div className={s.example} aria-hidden><Result id={p.id} /></div>}
            </li>
          ))}</ul>
        </div>
      </div>
    </section>
  );
}
