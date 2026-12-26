import Image from "next/image";
import type { ReactNode } from "react";
import { IconArrowUpRight, IconSpark, IconTelegram, IconYoutube } from "@/components/icons";
import { Mark } from "@/components/showcase/Examples";
import { siteConfig } from "@/config/site";
import { pageCopy } from "@/content/leadmagnet";
import robot from "./art/robot.webp";
import cartridge from "./art/cart.webp";
import satellite from "./art/satellite.webp";
import s from "./MoreLinks.module.css";

const destinations = [
  {
    key: "youtube", title: "Уроки и эфиры", platform: "YouTube",
    detail: "Бесплатные видео о вайб‑кодинге на YouTube",
    caption: "На уроках и в эфире показываю, как собираю сайты и ботов с ИИ.",
    subject: "Уроки и прямые эфиры", Symbol: IconYoutube,
  },
  {
    key: "ideaBot", title: "Пять идей для проекта", platform: "Бот в Telegram",
    detail: "Опишите свою нишу боту в Telegram",
    caption: "Расскажите боту, чем занимаетесь. Он предложит пять идей для проекта.",
    subject: "Пять идей для вашей ниши", Symbol: IconSpark,
  },
  {
    key: "telegram", title: "Промпты и разборы", platform: "Канал в Telegram",
    detail: "Telegram-канал Александра Унгуренко",
    caption: "Здесь я публикую новые промпты и разбираю проекты.",
    subject: "Новые промпты и разборы", Symbol: IconTelegram,
  },
] as const;

type Destination = (typeof destinations)[number];

function Heading({ children }: { children: ReactNode }) {
  return <header className={s.intro}>
    <p><IconSpark />{pageCopy.usefulLinks.title}</p>
    <h2 id="useful-links-title">{children}</h2>
  </header>;
}

function LinkTitle({ item, action }: { item: Destination; action?: boolean }) {
  return <h3>
    <a href={siteConfig.socials[item.key].url} target="_blank" rel="noopener noreferrer"
      aria-describedby={"more-" + item.key}>
      {action ? item.title : item.platform}<span className={s.arrow}><IconArrowUpRight /></span>
    </a>
  </h3>;
}

function Guide() {
  return <div className={s.guide} aria-hidden="true">
    <Image src={robot} alt="" sizes="(max-width: 800px) 57vw, 478px" />
    <svg className={s.visor} viewBox="0 0 42 21" fill="currentColor">
      <g className={s.greeting}>
        <path className={s.eyes} d="M11 2h3v7h-3zm17 0h3v7h-3z" />
        <path d="M7 11h3v2H7zm3 2h3v2h-3zm3 2h3v2h-3zm3 2h10v2H16zm10-2h3v2h-3zm3-2h3v2h-3zm3-2h3v2h-3zM2 5h1V3h1v2h2v1H4v2H3V6H1V5zM37 9h1V7h1v2h2v1h-2v2h-1v-2h-2V9z"/>
      </g>
      <path className={s.movie} d="M11 3h20v2h2v11h-2v2H11v-2H9V5h2zm2 2v1h-2v9h2v1h16v-1h2V6h-2V5zm5 2h2v1h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2z" fillRule="evenodd"/>
      <path className={s.ideas} d="M20 0h2v3h-2zm-6 2h2v3h-2zm12 0h2v3h-2zM9 8h4v2H9zm20 0h4v2h-4zM18 5h6v2h2v5h-2v2h-1v2h-4v-2h-1v-2h-2V7h2zm1 13h4v2h-4z"/>
      <path className={s.news} d="M8 9 33 1l-6 19-9-6 11-10-14 9z"/>
    </svg>
    <svg className={s.wave} viewBox="0 0 70 63" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="5">
      <path d="M8 33Q17 23 16 7M27 44 49 18M40 56Q54 55 63 48"/>
    </svg>
  </div>;
}

export function RobotLinks() {
  return <section className={s.more + " " + s.welcome} aria-labelledby="useful-links-title">
    <div className={s.frame}>
      <Heading>Куда <Mark>дальше?</Mark></Heading>
      <Guide />
      <ul className={s.directory}>
        {destinations.map(item => <li key={item.key} data-place={item.key}>
          <div className={s.icon}><item.Symbol /></div>
          <div>
            <LinkTitle item={item} action />
            <p id={"more-" + item.key}>{item.detail}</p>
          </div>
        </li>)}
      </ul>
    </div>
  </section>;
}

function CoverIcon({ name }: { name: Destination["key"] }) {
  return <svg viewBox="0 0 32 26" className={s.sprite} fill="#201a35">
    {name === "youtube" && <>
      <path d="M5 4h22v1h2v2h1v13h-1v2h-2v1H5v-1H3v-2H2V7h1V5h2Z"/>
      <path fill="#fa3534" d="M6 5h20v1h2v2h1v10h-1v2h-2v1H6v-1H4v-2H3V8h1V6h2Z"/>
      <path fill="#ff9982" d="M6 6h19v1H7v1H6v1H5V7h1Z"/>
      <path fill="#b10b30" d="M6 19h19v-1h2v-2h1v3h-2v1H6Z"/>
      <path fill="#fffdf3" d="M13 8h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1h-2v1h-2v1h-2Z"/>
    </>}
    {name === "ideaBot" && <>
      <path fill="#fff38a" d="M15 0h2v3h-2zM4 10h3v2H4zm21 0h3v2h-3zM6 3h2v1h1v2H7V5H6zm17 1h1V3h2v2h-1v1h-2zM5 18h2v-1h2v2H7v1H5zm18-1h2v1h2v2h-2v-1h-2z"/>
      <path d="M12 4h8v1h2v2h2v8h-2v2h-2v6h-2v2h-4v-2h-2v-6h-2v-2H8V7h2V5h2Z"/>
      <path fill="#ffad20" d="M13 5h6v1h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2H9V8h2V6h2Z"/>
      <path fill="#ffed4e" d="M13 5h6v1h2v7h-2v2h-6v1h-2v-2H9V8h2V6h2Z"/>
      <path fill="#fffbe4" d="M13 7h3v2h-3v2h-2V9h2Z"/>
      <path d="M13 12h2v2h2v-2h2v2h-1v1h-1v3h-2v-3h-1v-1h-1Z"/>
      <path fill="#dbcfff" d="M14 19h5v1h-5zm0 2h5v1h-5zm1 2h2v1h-2Z"/>
    </>}
    {name === "telegram" && <>
      <path d="M1 12 30 1l-6 24-8-6-5 5-3-8-7-2Z"/>
      <path fill="#f2ffff" d="M3 13 28 3l-5 19-9-6L26 5 10 15Z"/>
      <path fill="#68c7f7" d="m10 15 16-10-13 11-1 5Z"/>
      <path fill="#368acc" d="m12 21 1-5 3 2Z"/>
      <path fill="#b7e7fe" d="m14 16 13-11-4 17Z"/>
    </>}
  </svg>;
}

export function CartridgeLinks() {
  return <section id="additional-materials" className={s.more + " " + s.collection} aria-labelledby="useful-links-title">
    <div className={s.frame}>
      <Heading>Уроки, идеи <Mark>и разборы</Mark></Heading>
      <ul className={s.shelf}>
        {destinations.map((item, index) => <li key={item.key} data-place={item.key}>
          <div className={s.cart} aria-hidden="true">
            <Image src={cartridge} alt="" sizes="(max-width: 800px) 35vw, 320px" />
            <div className={s.label}><CoverIcon name={item.key}/><span>0{index + 1}</span></div>
          </div>
          <div className={s.caption}>
            <LinkTitle item={item} />
            <p id={"more-" + item.key}>{item.caption}</p>
          </div>
        </li>)}
      </ul>
    </div>
  </section>;
}

function Sky() {
  return <div className={s.space} aria-hidden="true">
    <svg viewBox="0 0 620 372" fill="none" className={s.track}>
      <g stroke="currentColor" strokeWidth="1.25" transform="rotate(-16 310 186)">
        <ellipse cx="310" cy="186" rx="395" ry="115" strokeDasharray="5 7" opacity=".8"/>
        <ellipse cx="310" cy="186" rx="425" ry="152" opacity=".32"/>
      </g>
      <g fill="currentColor">
        <circle cx="595" cy="185" r="4"/>
        <path d="M79 69Q80 87 98 88Q80 89 79 107Q78 89 60 88Q78 87 79 69M474 22Q475 32 485 33Q475 34 474 44Q473 34 463 33Q473 32 474 22M558 246Q559 261 574 262Q559 263 558 278Q557 263 542 262Q557 261 558 246"/>
      </g>
    </svg>
    <div className={s.probe}>
      <Image src={satellite} alt="" sizes="(max-width: 800px) 76vw, 550px" />
      <svg viewBox="0 0 100 85" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4" className={s.signal}>
        <path d="M54 76Q55 56 74 53"/><path d="M32 76Q34 35 75 31"/><path d="M10 76Q13 13 76 9"/>
      </svg>
    </div>
  </div>;
}

export function OrbitLinks() {
  return <section className={s.more + " " + s.orbit} aria-labelledby="useful-links-title">
    <div className={s.frame}>
      <Heading>Остаёмся<br/><Mark>на связи</Mark></Heading>
      <Sky />
      <ul className={s.stations}>
        {destinations.map(item => <li key={item.key} data-place={item.key}>
          <div className={s.icon}><item.Symbol /></div>
          <div>
            <LinkTitle item={item} />
            <p id={"more-" + item.key}>{item.subject}</p>
          </div>
        </li>)}
      </ul>
    </div>
  </section>;
}
