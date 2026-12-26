"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { IconArrowRight, IconArrowUpRight, IconSpark } from "@/components/icons";
import { Mark } from "@/components/showcase/Examples";
import TrackedCourseLink from "@/components/TrackedCourseLink";
import { siteConfig } from "@/config/site";
import arcade from "./art/arcade.webp";
import pass from "./art/pass.webp";
import rocket from "./art/rocket.webp";
import summit from "./art/summit.webp";
import s from "./Course.module.css";

const promo = siteConfig.promoBanner;

function Offer() {
  return <div className={s.offer}>
    <div className={s.purchase}>
      <TrackedCourseLink placement="after_prompts" className={s.cta}>
        {promo.launch.buttonLabel} <IconArrowUpRight />
      </TrackedCourseLink>
      <div className={s.price}><strong>{promo.launch.price}</strong><span>{promo.launch.access}</span></div>
    </div>
    <p className={s.extra}>{promo.launch.extra}</p>
  </div>;
}

function Signature() {
  return <div className={s.author}>
    <Image src={siteConfig.author.photo} width={52} height={52} alt="" />
    <div><strong>{siteConfig.author.name}</strong><span>Лично отвечаю на вопросы в Telegram</span></div>
  </div>;
}

function Smile() {
  return <svg viewBox="0 0 20 16" aria-hidden fill="currentColor">
    <path d="M4 1h2v5H4zm10 0h2v5h-2zM0 8h2v2H0zm2 2h2v2H2zm2 2h2v2H4zm2 2h8v2H6zm8-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2z"/>
  </svg>;
}

function Cabinet() {
  const [calculator, setCalculator] = useState(false);
  const [count, setCount] = useState(2);
  const increase = useRef<HTMLButtonElement>(null);
  const decrease = useRef<HTMLButtonElement>(null);
  const openCalculator = () => {
    setCalculator(true);
    const target = count === 9 ? decrease : increase;
    requestAnimationFrame(() => target.current?.focus({ preventScroll: true }));
  };
  return <div className={s.demo}>
    <div className={s.machine}>
      <Image src={arcade} alt="Зелёный игровой автомат с джойстиком" sizes="(max-width: 760px) 86vw, 490px" />
      <div className={s.marquee} aria-hidden>
        <span>›››</span><Image src={promo.logo.src} alt="" width={640} height={339} /><span>‹‹‹</span>
      </div>
      <div className={s.glass} id="tour-example" role="group" aria-label="Пример проекта для клуба путешествий">
        <Image src={summit} alt="" sizes="270px" />
        {calculator ? <div className={s.cost}>
          <div>Цена похода</div><small>5.000₽ за человека</small>
          <div className={s.counter}>
            <button ref={decrease} type="button" aria-label="Убрать участника" disabled={count === 1} onClick={() => setCount(count - 1)}>−</button>
            <span>{count} чел.</span>
            <button ref={increase} type="button" aria-label="Добавить участника" disabled={count === 9} onClick={() => setCount(count + 1)}>+</button>
          </div>
          <output aria-live="polite">{count * 5}.000₽</output>
        </div> : <div className={s.trail}>
          <strong>В горы<br />на выходные</strong>
          <button type="button" onClick={openCalculator}>Цена похода <IconArrowRight /></button>
        </div>}
      </div>
      <button className={s.controls} onClick={() => setCalculator(!calculator)} type="button"
        aria-label={calculator ? "Вернуться к походу" : "Показать калькулятор похода"} aria-controls="tour-example" />
      <svg viewBox="0 0 65 62" className={s.rays} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden>
        <path d="M5 30 14 6M24 39 48 16M35 55 60 49"/>
      </svg>
    </div>
    <div className={s.switcher} role="group" aria-label="Примеры двух проектов">
      {["Лендинг","Веб-сервис"].map((item,i) => <button key={item} type="button" aria-controls="tour-example"
        aria-pressed={calculator === Boolean(i)} onClick={() => setCalculator(Boolean(i))}>
        <span>0{i + 1}</span> {item}
      </button>)}
    </div>
  </div>;
}

export function ArcadeCourse() {
  if (!promo.enabled) return null;
  return <section className={s.course + " " + s.arcade} aria-labelledby="promo-banner-title">
    <div className={s.frame}>
      <div className={s.intro}>
        <p className={s.kicker}><IconSpark />Видеокурс ВАЙБС</p>
        <h2 id="promo-banner-title">Запустите два<br /><Mark>своих проекта</Mark></h2>
        <p className={s.lead}>С помощью ИИ вы соберёте и опубликуете лендинг и веб‑сервис. Попробуйте оба на примере клуба путешествий.</p>
      </div>
      <Cabinet />
      <div className={s.end}><Signature /><Offer /></div>
    </div>
  </section>;
}

function TurnIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M21 7v5h-5m-13 5v-5h5M4 8a9 9 0 0 1 16.8 3m-17.6 2A9 9 0 0 0 20 16"/>
  </svg>;
}

function Badge() {
  const [back, flip] = useState(false);
  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    target.style.setProperty("--swing", (x * 9) + "deg");
    target.style.setProperty("--shine", 50 + x * 105 + "%");
  };
  return <div className={s.badge}>
    <button className={s.badgeAction} type="button" aria-expanded={back} aria-controls="pass-description"
      onPointerMove={tilt} onPointerLeave={e => {e.currentTarget.style.removeProperty("--swing");e.currentTarget.style.removeProperty("--shine");}}
      onClick={() => flip(!back)}>
      <span className={s.plastic} aria-hidden>
        <Image src={pass} alt="" sizes="(max-width: 760px) 86vw, 530px" />
        <span className={s.paper}>
          <span className={s.tag}>ПРОПУСК <IconSpark /> 01</span>
          <strong>ВАЙБС</strong>
          <span className={s.seal}><Smile /></span>
          <span className={s.bar}><i />∞</span>
        </span>
        <span className={s.back}>
          <strong>Внутри курса</strong>
          <span><b>40</b> промптов</span>
          <span><b>23</b> стиля для сайтов</span>
          <span><b>12</b> инструкций</span>
          <span><b>4</b> ИИ-помощника</span>
        </span>
      </span>
      <span className={s.flip}><TurnIcon />{back ? "Вернуть пропуск" : "Что входит в курс?"}</span>
    </button>
    <span className="sr-only" id="pass-description" aria-live="polite">{back && "40 промптов, 23 стиля для сайтов, 12 инструкций и 4 ИИ-помощника"}</span>
  </div>;
}

export function PassCourse() {
  if (!promo.enabled) return null;
  return <section className={s.course + " " + s.pass} aria-labelledby="promo-banner-title">
    <div className={s.frame}>
      <div className={s.intro}>
        <p className={s.kicker}><IconSpark />Курс ВАЙБС</p>
        <h2 id="promo-banner-title">Первый сайт?<br />Давайте <Mark>вместе</Mark></h2>
        <p className={s.lead}>Покажу, как объяснить ИИ свою идею, исправить ошибки и опубликовать проект. За курс вы запустите лендинг и веб‑сервис.</p>
      </div>
      <Badge />
      <div className={s.end}><Signature /><Offer /></div>
    </div>
  </section>;
}

const route = [
  ["Подготовка", "Настроим инструменты и вместе с ИИ-помощником составим задание для первого сайта."],
  ["Лендинг", "Когда ИИ соберёт первую версию страницы, покажу, как попросить его о правках."],
  ["Публикация", "Проверим сайт на телефоне и опубликуем его, чтобы вы могли отправить ссылку клиенту."],
  ["Веб-сервис", "Выберем задачу для сервиса. Разберём, какие данные введёт пользователь и что получит в ответ."],
  ["Запуск", "Настроим веб‑сервис и опубликуем его, чтобы им могли пользоваться другие люди."],
];

function Flight({ step }: { step: number }) {
  return <div className={s.sky} aria-hidden>
    <svg viewBox="0 0 540 500" fill="none" className={s.orbit}>
      <g stroke="currentColor" strokeWidth="1.3">
        <ellipse cx="268" cy="254" rx="340" ry="104" transform="rotate(-24 268 254)" />
        <ellipse cx="268" cy="254" rx="278" ry="220" transform="rotate(-24 268 254)" strokeDasharray="4 6" />
      </g>
      <g fill="currentColor">
        <circle cx="509" cy="77" r="7"/><circle cx="92" cy="429" r="4"/>
        <path d="M68 83q1 23 24 24-23 1-24 24-1-23-24-24 23-1 24-24M501 318q1 21 21 22-20 1-21 22-1-21-21-22 20-1 21-22M138 68q0 12 13 13-13 0-13 13-1-13-13-13 12-1 13-13"/>
      </g>
    </svg>
    <div className={s.ship} style={{ translate: (step * 3) + "% " + (-step * 2.6) + "%" }}>
      <div key={step} className={s.flame} />
      <Image src={rocket} alt="" sizes="(max-width: 760px) 68vw, 415px" />
      <span><Smile /></span>
    </div>
  </div>;
}

export function LaunchCourse() {
  const [step, select] = useState(0);
  if (!promo.enabled) return null;
  return <section id={promo.id} className={`promo-banner-section ${s.course} ${s.launch}`} aria-labelledby="promo-banner-title">
    <div className={s.frame}>
      <div className={s.intro}>
        <p className={s.kicker}><IconSpark />{promo.launch.eyebrow}</p>
        <h2 id="promo-banner-title">{promo.launch.title}</h2>
        <p className={s.lead}>{promo.launch.description}</p>
      </div>
      <Flight step={step} />
      <div className={s.end}><Offer /></div>
    </div>
    <div className={s.runway}>
      <div className={s.program}>
        <div className={s.stages} role="group" aria-label="Программа курса">
          {route.map(([name],i) => <button key={name} type="button" onClick={() => select(i)}
            aria-controls="lesson-summary" aria-pressed={i===step}>
            <span>0{i+1}</span><b>{name}</b>
          </button>)}
        </div>
        <p id="lesson-summary" aria-live="polite"><IconArrowRight /><span><b>{route[step][0]}</b>{route[step][1]}</span></p>
      </div>
    </div>
  </section>;
}
