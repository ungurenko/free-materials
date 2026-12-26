"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { IconArrowRight, IconCheck, IconCopy } from "@/components/icons";
import type { ExpertSection } from "@/content/expertBase";
import { sparkBurst } from "@/lib/celebrate";
import { copyText } from "@/lib/copy";

const COPIED = "Скопировано. Вставь в чат и заполни «Обо мне»";
const INSTRUCTION_COPIED = "Скопировано. Вставь текст в инструкции проекта";
const COPY_FAILED = "Не удалось скопировать. Выдели текст и скопируй вручную";

// Вкладка хранится в адресе: /expert#zayavki открывает «Заявки», ссылкой можно поделиться.
const subscribeHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

export default function ExpertPrompts({ sections }: { sections: ExpertSection[] }) {
  const hash = useSyncExternalStore(subscribeHash, () => window.location.hash.slice(1), () => "");
  const [openNumbers, setOpenNumbers] = useState<number[]>([]);
  const [copiedNumber, setCopiedNumber] = useState(0);
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const active = sections.find((s) => s.id === hash) ?? sections[0];
  const isAssistant = active.id === "pomoshnik";
  const label = isAssistant ? "инструкцию" : "промпт";

  useEffect(() => {
    const sectionId = window.location.hash.slice(1);
    if (sections.some((s) => s.id === sectionId)) {
      document.getElementById(`tab-${sectionId}`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "instant" });
      document.getElementById("prompts")?.scrollIntoView();
    }
    return () => window.clearTimeout(timer.current);
  }, [sections]);

  const selectTab = (id: string) => {
    window.history.replaceState(null, "", `#${id}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const toggle = (number: number) =>
    setOpenNumbers((open) => (open.includes(number) ? open.filter((n) => n !== number) : [...open, number]));

  const handleCopy = async (number: number, text: string, trigger: HTMLElement) => {
    const copied = await copyText(text);
    if (copied) sparkBurst(trigger);
    else setOpenNumbers((open) => (open.includes(number) ? open : [...open, number]));
    setCopiedNumber(copied ? number : 0);
    setStatus(copied ? (isAssistant ? INSTRUCTION_COPIED : COPIED) : COPY_FAILED);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setStatus("");
      setCopiedNumber(0);
    }, 2400);
  };

  return (
    <section id="prompts" className="container-x scroll-mt-24 pt-12 sm:pt-16" aria-labelledby="prompts-title">
      <h2 id="prompts-title" className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-[2.15rem]">
        Выбери задачу
      </h2>

      <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Разделы базы">
        <div className="flex w-max gap-2">
          {sections.map((s) => {
            const selected = s.id === active.id;
            return (
              <button
                key={s.id}
                id={`tab-${s.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${s.id}`}
                onClick={() => selectTab(s.id)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition ${selected ? "border-moss-950 bg-moss-950 text-on-dark dark:border-lime-400" : "border-line bg-paper text-ink hover:border-lime-400 hover:bg-lime-100"}`}
              >
                {s.title}
                <span className={`ms-2 font-mono text-xs ${selected ? "text-lime-300" : "text-ink-faint"}`}>{s.prompts.length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div id={`panel-${active.id}`} role="tabpanel" aria-labelledby={`tab-${active.id}`} className="mt-6">
        {active.intro && <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft sm:text-base">{active.intro}</p>}

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {active.prompts.map((p) => {
            const open = openNumbers.includes(p.number);
            const copied = copiedNumber === p.number;
            return (
              <article key={p.number} className="flex min-w-0 flex-col rounded-2xl border border-line bg-paper p-5 shadow-[0_18px_42px_-34px_rgba(38,40,31,0.45)] sm:p-6">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-lime-200 font-mono text-[0.6875rem] font-semibold text-on-accent" aria-hidden>
                    {String(p.number).padStart(2, "0")}
                  </span>
                  <h3 className="min-w-0 font-display text-[1.0625rem] font-semibold leading-snug text-ink">{p.title}</h3>
                </div>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {p.when}
                </p>
                {p.howToUse && (
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
                    {p.howToUse}
                  </p>
                )}

                {open && (
                  <pre id={`prompt-${p.number}`} className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-lime-200 bg-milk p-4 font-sans text-sm leading-relaxed text-ink">
                    {p.text}
                  </pre>
                )}

                <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                  <button
                    type="button"
                    onClick={(event) => handleCopy(p.number, p.text, event.currentTarget)}
                    aria-label={`Скопировать ${label}: ${p.title}`}
                    className="btn-primary h-auto min-h-11 w-full px-5 py-2.5 text-sm sm:w-fit"
                  >
                    {copied ? <IconCheck className="size-4" /> : <IconCopy className="size-4" />}
                    {copied ? "Скопировано" : "Скопировать"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggle(p.number)}
                    aria-expanded={open}
                    aria-controls={`prompt-${p.number}`}
                    className="btn-ghost h-auto min-h-11 w-full px-5 py-2.5 text-sm sm:w-fit"
                  >
                    {open ? "Скрыть" : "Показать"} {label}
                    <IconArrowRight className={`size-4 shrink-0 transition-transform ${open ? "-rotate-90" : "rotate-90"}`} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <p className={`fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-moss-950 px-4 py-2.5 text-center text-sm text-on-dark shadow-xl transition ${status ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`} role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
