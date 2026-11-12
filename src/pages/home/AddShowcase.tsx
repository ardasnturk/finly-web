import { useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { Icon, type IconName } from "../../components/Icon";
import { PhoneFrame, Screen } from "../../components/PhoneFrame";
import { Reveal } from "../../components/Reveal";
import { screenshot, SCREENS } from "../../config";
import { useLanguage, type AddTabId, type Language } from "../../i18n";
import { useInView, useReducedMotion } from "../../lib/motion";
import { EntryRow, MockCard, MockScreen, ProBadge, SectionHeading } from "./shared";

const TABS: { id: AddTabId; icon: IconName }[] = [
  { id: "quick", icon: "bolt" },
  { id: "messages", icon: "message" },
  { id: "statement", icon: "document" },
  { id: "shortcuts", icon: "mic" },
  { id: "watch", icon: "watch" },
];
const AUTO_ADVANCE_MS = 7000;
const HTML_LOCALE: Record<Language, string> = { en: "en-US", tr: "tr-TR", de: "de-DE", it: "it-IT", es: "es-ES", ja: "ja-JP", zh: "zh-CN" };

export function AddShowcase() {
  const { t } = useLanguage();
  const a = t.home.add;
  const reduced = useReducedMotion();
  const [active, setActive] = useState<AddTabId>("quick");
  const [userPicked, setUserPicked] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 });
  const autoplay = inView && !userPicked && !reduced;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => {
      const index = TABS.findIndex((tab) => tab.id === active);
      setActive(TABS[(index + 1) % TABS.length].id);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  const pick = (id: AddTabId) => {
    setUserPicked(true);
    setActive(id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = TABS.findIndex((tab) => tab.id === active);
    const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const id = TABS[(next + TABS.length) % TABS.length].id;
    pick(id);
    document.getElementById(`add-tab-${id}`)?.focus();
  };

  return (
    <section id="features" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} text={a.subtitle} />

        <div ref={ref} className="mt-12">
          <Reveal>
            <div role="tablist" aria-label={a.eyebrow} onKeyDown={onKeyDown}
              className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {TABS.map((tab) => {
                const selected = tab.id === active;
                return (
                  <button key={tab.id} id={`add-tab-${tab.id}`} type="button" role="tab" aria-selected={selected}
                    aria-controls="add-panel" tabIndex={selected ? 0 : -1} onClick={() => pick(tab.id)}
                    className={`relative flex shrink-0 snap-start items-center gap-2 overflow-hidden rounded-full px-4 py-2.5 text-sm font-semibold transition duration-300 ${
                      selected
                        ? "bg-gray-950 text-white shadow-lg dark:bg-white dark:text-gray-950"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-300 dark:hover:bg-white/10"
                    }`}>
                    <Icon name={tab.icon} className="h-4 w-4" />
                    {a.tabs[tab.id].label}
                    {selected && autoplay && (
                      <span key={`${active}`} aria-hidden="true" className="tab-progress absolute inset-x-0 bottom-0 h-0.5 bg-brand"
                        style={{ "--duration": `${AUTO_ADVANCE_MS}ms` } as CSSProperties} />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div id="add-panel" role="tabpanel" aria-labelledby={`add-tab-${active}`}
            className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Text: the active tab fades and slides in. */}
            <div className="relative order-2 grid min-w-0 grid-cols-1 lg:order-1">
              {TABS.map((tab) => {
                const content = a.tabs[tab.id];
                const selected = tab.id === active;
                return (
                  <div key={tab.id} aria-hidden={!selected}
                    className={`col-start-1 row-start-1 transition-all duration-500 ease-out ${selected ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:bg-brand/20 dark:text-indigo-300">
                        <Icon name={tab.icon} />
                      </span>
                      {content.pro && <ProBadge label={t.home.pro.badge} />}
                    </div>
                    <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">{content.title}</h3>
                    <p className="mt-4 text-lg text-pretty text-gray-600 dark:text-gray-400">{content.text}</p>
                    <ul className="mt-6 space-y-3">
                      {content.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-income/15 text-income">
                            <Icon name="check" className="h-3.5 w-3.5" />
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Device: all visuals stacked, cross-faded. */}
            <div className="relative order-1 mx-auto w-full max-w-[15rem] sm:max-w-[18.5rem] lg:order-2">
              <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-gradient-to-tr from-brand/25 to-income/20 blur-3xl" />
              <div className="grid grid-cols-1">
                {TABS.map((tab) => {
                  const selected = tab.id === active;
                  return (
                    <div key={tab.id} aria-hidden={!selected}
                      className={`col-start-1 row-start-1 transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${selected ? "scale-100 opacity-100 blur-0" : "pointer-events-none scale-95 opacity-0 blur-sm"}`}>
                      <TabVisual id={tab.id} active={selected && inView} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TabVisual({ id, active }: { id: AddTabId; active: boolean }) {
  const { t } = useLanguage();
  switch (id) {
    case "quick":
      return (
        <PhoneFrame>
          <Screen slot="home" alt={t.home.hero.screenshotAlt} />
          <QuickAddOverlay active={active} />
        </PhoneFrame>
      );
    case "messages":
      return (
        <PhoneFrame>
          <Screen slot="bankMessage" alt={t.home.add.messageScreenTitle} fallback={<MessageMock active={active} />} />
        </PhoneFrame>
      );
    case "statement":
      return (
        <PhoneFrame>
          <Screen slot="statement" alt={t.home.automation.statement.title} fallback={<StatementMock active={active} />} />
        </PhoneFrame>
      );
    case "shortcuts":
      return (
        <PhoneFrame>
          <Screen slot="shortcuts" alt={t.home.add.tabs.shortcuts.title} fallback={<ShortcutsMock active={active} />} />
        </PhoneFrame>
      );
    case "watch":
      return <WatchVisual />;
  }
}

/** Types the quick-add example into the field on the home screenshot, then shows the result row. */
function QuickAddOverlay({ active }: { active: boolean }) {
  const { t } = useLanguage();
  const reduced = useReducedMotion();
  const text = t.home.add.quickTyped;
  const [count, setCount] = useState(reduced ? text.length : 0);

  useEffect(() => {
    if (reduced) {
      setCount(text.length);
      return;
    }
    if (!active) {
      setCount(0);
      return;
    }
    if (count < text.length) {
      const timer = window.setTimeout(() => setCount((value) => value + 1), count === 0 ? 700 : 110);
      return () => window.clearTimeout(timer);
    }
  }, [active, count, reduced, text]);

  // Positions match the quick-add field on the raw home screenshot (603 × 1310).
  if (!SCREENS.home) return null;
  const done = count >= text.length;
  return (
    <div aria-hidden="true">
      <div className="absolute left-[3.6%] right-[3.6%] top-[19.2%] flex h-[4.8%] items-center gap-[2.5%] rounded-full bg-white px-[4%] text-[0.82rem] text-gray-950 shadow-[0_0_0_2px_rgba(99,102,241,0.35)]">
        <Icon name="bolt" className="h-3.5 w-3.5 shrink-0 fill-brand text-brand" />
        <span className="truncate">{text.slice(0, count)}</span>
        <span className="caret -ml-1" />
        <span className={`ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white transition ${done ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}>
          <Icon name="arrowRight" className="h-3 w-3 -rotate-90" />
        </span>
      </div>
      <div className={`absolute left-[5%] right-[5%] top-[25.2%] flex items-center justify-between rounded-xl bg-ios-bg/95 px-2 py-1 text-[0.72rem] text-gray-950 transition duration-500 ${done ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>
        <span className="font-medium">☕️ {t.home.add.quickCategory}</span>
        <span className="font-semibold text-expense">{t.home.add.quickAmount}</span>
      </div>
    </div>
  );
}

function Staggered({ active, index, children, className = "" }: { active: boolean; index: number; children: ReactNode; className?: string }) {
  return (
    <div className={`transition-all duration-500 ease-out ${active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${className}`}
      style={{ transitionDelay: active ? `${200 + index * 140}ms` : "0ms" }}>
      {children}
    </div>
  );
}

function MessageMock({ active }: { active: boolean }) {
  const { t } = useLanguage();
  const a = t.home.add;
  const reduced = useReducedMotion();
  const show = active || reduced;
  return (
    <MockScreen title={a.messageScreenTitle}>
      <MockCard className="text-[0.75rem] leading-snug text-gray-700 dark:text-gray-300">
        <span className="mb-1 flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wide text-gray-400">
          <Icon name="message" className="h-3 w-3" />SMS
        </span>
        {a.messagePasted}
      </MockCard>
      <MockCard className="divide-y divide-gray-100 py-1 dark:divide-white/10">
        {a.messageFields.map((field, index) => (
          <Staggered key={field.label} active={show} index={index}>
            <div className="flex items-center justify-between gap-2 py-2 text-[0.78rem]">
              <span className="text-gray-500 dark:text-gray-400">{field.label}</span>
              <span className={`truncate font-semibold ${index === 0 ? "text-expense" : ""}`}>{field.value}</span>
            </div>
          </Staggered>
        ))}
      </MockCard>
      <Staggered active={show} index={a.messageFields.length} className="mt-auto">
        <div className="rounded-2xl bg-brand py-2.5 text-center text-[0.82rem] font-semibold text-white">{a.messageSave}</div>
      </Staggered>
    </MockScreen>
  );
}

function StatementMock({ active }: { active: boolean }) {
  const { t } = useLanguage();
  const s = t.home.automation.statement;
  const reduced = useReducedMotion();
  const show = active || reduced;
  const kept = s.rows.filter((row) => row.kind !== "skip").length;
  return (
    <MockScreen title={t.home.add.tabs.statement.label}>
      <MockCard className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-expense/10 text-[0.6rem] font-bold text-expense">PDF</span>
        <span className="min-w-0">
          <span className="block truncate text-[0.8rem] font-semibold">{s.fileName}</span>
          <span className="block text-[0.7rem] text-income">{s.found.replace("{count}", String(kept))}</span>
        </span>
      </MockCard>
      <MockCard className="space-y-2.5">
        {s.rows.map((row, index) => (
          <Staggered key={row.name} active={show} index={index}>
            <EntryRow entry={row} skippedLabel={s.skipped} />
          </Staggered>
        ))}
      </MockCard>
    </MockScreen>
  );
}

function ShortcutsMock({ active }: { active: boolean }) {
  const { t, language } = useLanguage();
  const a = t.home.add;
  const reduced = useReducedMotion();
  const show = active || reduced;
  const date = new Intl.DateTimeFormat(HTML_LOCALE[language], { weekday: "long", day: "numeric", month: "long" }).format(new Date(2026, 10, 12));
  return (
    <div className="relative flex h-full flex-col bg-gradient-to-b from-indigo-500 via-violet-500 to-fuchsia-500 px-4 pt-[16%] text-white">
      <p className="text-center text-[0.8rem] font-semibold opacity-80">{date}</p>
      <p className="text-center text-[3.4rem] font-bold leading-none tracking-tight">9:41</p>
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-white/20 p-3 backdrop-blur">
          <p className="text-[0.65rem] leading-tight font-semibold uppercase opacity-80">{a.widgetToday}</p>
          <p className="mt-1 text-lg font-bold tabular-nums">{a.widgetTodayAmount}</p>
        </div>
        <div className="rounded-2xl bg-white/20 p-3 backdrop-blur">
          <p className="text-[0.65rem] leading-tight font-semibold uppercase opacity-80">{a.widgetLeft}</p>
          <p className="mt-1 text-lg font-bold tabular-nums">{a.widgetLeftAmount}</p>
        </div>
      </div>
      <div className="mt-auto mb-[12%] space-y-2.5">
        <Staggered active={show} index={0}>
          <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-white/25 px-3 py-2 text-[0.8rem] font-medium backdrop-blur">{a.siriPhrase}</div>
        </Staggered>
        <Staggered active={show} index={3}>
          <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-[0.8rem] text-gray-950 shadow-lg">
            <img src="/assets/icon.png" alt="" className="h-6 w-6 rounded-md" />
            <span className="font-semibold">{a.siriReply}</span>
          </div>
        </Staggered>
        <div className="flex justify-center pt-2">
          <span className={`h-12 w-12 rounded-full bg-[conic-gradient(from_0deg,#22d3ee,#6366f1,#ec4899,#f59e0b,#22d3ee)] blur-[1px] transition duration-700 ${show ? "scale-100 opacity-100" : "scale-75 opacity-60"}`} />
        </div>
      </div>
    </div>
  );
}

function WatchVisual() {
  const { t, language } = useLanguage();
  const [missing, setMissing] = useState(false);
  return (
    <div className="flex aspect-[1206/2622] w-full items-center justify-center">
      <div className="relative w-[96%] rounded-[2.6rem] bg-gradient-to-b from-gray-700 to-gray-950 p-2.5 shadow-2xl ring-1 ring-white/10">
        <span aria-hidden="true" className="absolute -right-2 top-[22%] h-10 w-2 rounded-r-md bg-gray-600" />
        <span aria-hidden="true" className="absolute -right-1.5 top-[48%] h-14 w-1.5 rounded-r-md bg-gray-700" />
        {missing || !SCREENS.watch ? (
          <div className="flex aspect-[416/496] items-center justify-center rounded-[2.1rem] bg-black">
            <img src="/assets/icon.png" alt="" className="h-20 w-20 rounded-[1.4rem]" />
          </div>
        ) : (
          <img src={screenshot(language, SCREENS.watch)} alt={t.home.watch.screenshotAlt} width={416} height={496} loading="lazy"
            onError={() => setMissing(true)} className="block aspect-[416/496] w-full rounded-[2.1rem] bg-black object-cover" />
        )}
      </div>
    </div>
  );
}
