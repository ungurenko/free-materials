"use client";

import Image from "next/image";
import { useRef } from "react";
import { IconArrowRight, IconArrowUpRight } from "@/components/icons";
import { projects, improvementPrompts } from "@/content/leadmagnet";
import { Byline, ProjectSymbol, Topbar } from "./hero/Common";
import computer from "./hero/computer.webp";
import common from "./hero/Common.module.css";
import s from "./hero/Computer.module.css";

export default function Hero() {
  const previous = useRef("");
  const pickProject = () => {
    const pool = projects.filter(({ id }) => id !== previous.current);
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    previous.current = chosen.id;
    window.location.hash = chosen.id;
  };

  return (
    <section className={common.hero + " " + s.studio} aria-labelledby="screen-title">
      <Topbar />
      <div className={s.stage}>
        <div className={s.intro}>
          <Byline />
          <h1 id="screen-title">Вайб-кодинг <br /><span>с нуля<svg viewBox="0 0 310 20" fill="none" preserveAspectRatio="none" aria-hidden>
            <path d="M5 15Q104 -6 277 8Q292 9 304 11L258 16" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg></span></h1>
          <p>Я собрал {projects.length + improvementPrompts.length} готовых промптов для&nbsp;сайтов, приложений и&nbsp;ботов. На&nbsp;примерах покажу, что написать ИИ и&nbsp;где он может ошибиться.</p>
        </div>
        <div className={s.actions}>
          <a href="#projects">Выбрать проект <IconArrowRight /></a>
          <button type="button" onClick={pickProject}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <g transform="rotate(-13 12 12)"><rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M8 8h.1m3.9 4h.1m3.9 4h.1" strokeLinecap="round" strokeWidth="2.8" />
              </g>
            </svg>
            Случайный проект
          </button>
        </div>
        <div className={s.visual}>
          <button type="button" onClick={pickProject} aria-label="Открыть случайный проект">
            <Image src={computer} alt="Полупрозрачный зелёный компьютер с улыбкой на экране" preload />
          </button>
          <svg className={s.pointer} viewBox="0 0 62 72" aria-hidden>
            <path d="M6 4v56l14-13 11 22 12-6-11-21h20Z" fill="#192116" stroke="#fff" strokeWidth="6" strokeLinejoin="round"/>
          </svg>
          <svg className={s.rays} viewBox="0 0 85 80" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" aria-hidden>
            <path d="M9 35Q16 17 17 6M33 46Q50 25 61 19M46 69L78 62" />
          </svg>
        </div>
      </div>
      <nav className={s.rail} aria-label="Открыть промпт проекта">
        {projects.map(({ id, cardTitle }) => (
          <a key={id} href={"#" + id} aria-label={"Открыть промпт — " + cardTitle}>
            <ProjectSymbol id={id} /><IconArrowUpRight />
          </a>
        ))}
      </nav>
    </section>
  );
}
