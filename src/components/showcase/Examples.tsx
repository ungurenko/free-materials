"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/content/leadmagnet";
import { IconArrowRight } from "@/components/icons";
import alpine from "./art/alpine.webp";
import camera from "./art/camera.webp";
import s from "./Examples.module.css";

const briefs = {
  "project-page": "Сделай сайт для походов выходного дня. Покажи горы, ближайший маршрут и его длину.",
  calculator: "Сделай калькулятор фотосъёмки. Час стоит 5.000₽, аренда студии — ещё 2.000₽ за всю съёмку.",
  quiz: "Помоги выбрать маршрут. Задай пять вопросов и предложи подходящий поход.",
  "idea-generator": "Придумай темы для блога фотографа. Показывай по одной идее и дай сохранить лучшие.",
  "habit-tracker": "Сделай трекер прогулок. Дай отмечать дни и покажи, сколько осталось до недельной цели.",
  "telegram-bot": "Собери Telegram-бота для записи на фотосессию. Предложи выбрать формат и удобное время.",
};

export const samples = projects.map((project) => ({
  ...project,
  brief: briefs[project.id as keyof typeof briefs],
}));

export function useExample(initial: string) {
  const [index, setIndex] = useState(() => samples.findIndex(item => item.id === initial));
  const move = (offset: number) => setIndex(current => (current + offset + samples.length) % samples.length);
  return { index, item: samples[index], move };
}

export function Selector({ example }: { example: ReturnType<typeof useExample> }) {
  const { item, index, move } = example;
  return (
    <div className={s.selector}>
      <button type="button" aria-label="Предыдущий проект" onClick={() => move(-1)}><IconArrowRight /></button>
      <span aria-live="polite" aria-atomic="true"><small>{index + 1} / {samples.length}</small>{item.cardTitle}</span>
      <button type="button" aria-label="Следующий проект" onClick={() => move(1)}><IconArrowRight /></button>
    </div>
  );
}

export function PromptLink({ id }: { id: string }) {
  return <a className={s.action} href={"#" + id}>Открыть полный промпт <IconArrowRight /></a>;
}

export function Mark({ children }: { children: string }) {
  return <span className={s.mark}>{children}<svg viewBox="0 0 310 20" fill="none" preserveAspectRatio="none" aria-hidden>
    <path d="M5 15Q104 -6 277 8Q292 9 304 11L258 16" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg></span>;
}

function Landing() {
  const [open, setOpen] = useState(false);
  return (
    <div className={s.landing}>
      <Image src={alpine} alt="" fill sizes="100vw" />
      <div className={s.mast}>
        <strong><svg viewBox="0 0 38 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden><path d="m2 22 12-19 12 19H2m13 0 11-16 10 16H15" /></svg>Тропа</strong>
        <span>Клуб путешествий</span>
      </div>
      <div className={s.pitch}>
        {open ? <>
          <strong>Долина озёр</strong>
          <p>Суббота · 8 км · Для новичков</p>
          <button onClick={() => setOpen(false)}>Назад к походам</button>
        </> : <>
          <strong>В горы на<br />выходные</strong>
          <p>Долина озёр · Суббота · 8 км</p>
          <button onClick={() => setOpen(true)}>Выбрать поход <IconArrowRight /></button>
        </>}
      </div>
    </div>
  );
}

export const priceFor = (hours: number, studio: boolean) => hours * 5000 + (studio ? 2000 : 0);
const amount = (n: number) => n.toLocaleString("ru-RU").replace(/\s/g,".") + "₽";

function Calculator() {
  const [hours, setHours] = useState(3);
  const [studio, setStudio] = useState(true);
  return (
    <div className={s.calculator}>
      <div className={s.calcHead}>
        <strong>Стоимость<br />фотосъёмки</strong>
        <Image src={camera} alt="" width={210} height={140} />
      </div>
      <div className={s.row}><span>Длительность</span><b>{hours} ч</b></div>
      <input type="range" min="1" max="8" value={hours} onChange={e => setHours(+e.target.value)} aria-label="Длительность съёмки в часах" />
      <label className={s.row}><span>Аренда студии</span><span>+2.000₽ <input type="checkbox" checked={studio} onChange={e => setStudio(e.target.checked)} /></span></label>
      <div className={s.bill}>Итого<output aria-live="polite">{amount(priceFor(hours, studio))}</output></div>
    </div>
  );
}

const questions = [
  ["Куда хочется?", "К озеру", "В лес", "На вершину"],
  ["Сколько есть времени?", "Пара часов", "Весь день", "Два дня"],
  ["Какой у вас опыт?", "Первый раз", "Хожу летом", "Хожу круглый год"],
  ["Что возьмёте с собой?", "Термос", "Рюкзак", "Палатку"],
  ["Какой темп нравится?", "Спокойный", "Средний", "Быстрый"],
];

function Quiz() {
  const [answers, setAnswers] = useState<number[]>([]);
  const n = answers.length;
  const score = answers.reduce((sum, a) => sum + a, 0);
  return <div className={s.sampleBody}>
    <small>{n === 5 ? "Ваш маршрут" : "Вопрос " + (n + 1) + " из 5"}</small>
    {n === 5 ? <>
      <strong>{score < 4 ? "Долина озёр" : score < 7 ? "Лесная тропа" : "Горный перевал"}</strong>
      <p>{score < 4 ? "Лёгкая прогулка вдоль берега на два часа." : score < 7 ? "Маршрут на весь день по хвойному лесу." : "Два дня в горах с ночёвкой в палатке."}</p>
      <button onClick={() => setAnswers([])}>Пройти ещё раз</button>
    </> : <>
      <strong>{questions[n][0]}</strong>
      <div>{questions[n].slice(1).map((text, i) => <button key={text} onClick={() => setAnswers([...answers, i])}>{text}</button>)}</div>
    </>}
  </div>;
}

const ideas = ["Как снять портрет у окна без студийного света", "Одна улица на рассвете и после заката", "Почему я храню первые неудачные кадры", "Пять ракурсов для одного букета"];
function Ideas() {
  const [index, setIndex] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const has = saved.includes(index);
  return <div className={s.sampleBody}>
    <small>Блог фотографа · Идея {index + 1}</small>
    <strong>{ideas[index]}</strong>
    <div><button onClick={() => setIndex((index + 1) % ideas.length)}>Ещё идея</button>
      <button aria-pressed={has} onClick={() => setSaved(has ? saved.filter(i => i !== index) : [...saved, index])}>{has ? "В избранном" : "Сохранить"} ♡</button></div>
  </div>;
}

function Tracker() {
  const [done, setDone] = useState([true, true, false, true, true, false, false]);
  const remaining = done.filter(d => !d).length;
  return <div className={s.sampleBody}>
    <small>Прогулки · 30 минут в день</small>
    <strong>{remaining === 0 ? "Цель достигнута!" : "До цели " + remaining + (remaining === 1 ? " день" : remaining < 5 ? " дня" : " дней")}</strong>
    <div className={s.week}>{["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map((day,i) =>
      <button key={day} aria-pressed={done[i]} onClick={() => setDone(done.map((v,j) => i === j ? !v : v))}>{day}</button>)}</div>
  </div>;
}

function Bot() {
  const [picks, setPicks] = useState<string[]>([]);
  const n = picks.length;
  const choices = [["Портрет", "Семейная"], ["Утро", "Вечер"]];
  return <div className={s.sampleBody}>
    <small>Бот фотостудии · Демо</small>
    <strong>{["Какую съёмку выберете?", "Когда вам удобно?", picks.join(" · ")][n]}</strong>
    {n === 2 ? <><p>Это пример. Заявка не отправлена.</p><button onClick={() => setPicks([])}>Начать заново</button></>
      : <div>{choices[n].map(choice => <button key={choice} onClick={() => setPicks([...picks,choice])}>{choice}</button>)}</div>}
  </div>;
}

const examples = {
  "project-page": Landing, calculator: Calculator, quiz: Quiz,
  "idea-generator": Ideas, "habit-tracker": Tracker, "telegram-bot": Bot,
};

export function Result({ id, live = false, sketch = false }: { id: string; live?: boolean; sketch?: boolean }) {
  const Demo = examples[id as keyof typeof examples];
  return <div className={s.example} inert={!live} data-sketch={sketch} data-live={live}><Demo /></div>;
}
