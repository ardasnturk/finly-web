import type { ReactNode } from "react";
import { Icon, type IconName } from "../../components/Icon";
import { PhoneFrame, Screen } from "../../components/PhoneFrame";
import { Reveal } from "../../components/Reveal";
import type { ScreenSlot } from "../../config";
import { useLanguage } from "../../i18n";
import { useInView } from "../../lib/motion";
import { ProBadge, SectionHeading } from "./shared";

export function Control() {
  const { t } = useLanguage();
  const c = t.home.control;
  return (
    <section id="insights" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} text={c.subtitle} />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <Reveal className="lg:col-span-2"><Limits /></Reveal>
          <Reveal delay={120}><Forecast /></Reveal>
          <Reveal><Reports /></Reveal>
          <Reveal delay={120}><Subscriptions /></Reveal>
          <Reveal delay={240}>
            <Tile icon="chart" title={c.analytics.title} text={c.analytics.text}>
              <CroppedScreen slot="analytics" alt={c.analytics.screenshotAlt} />
            </Tile>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Tile({ icon, title, text, pro, children, className = "" }: {
  icon: IconName;
  title: string;
  text: string;
  pro?: boolean;
  children?: ReactNode;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-[2rem] border border-gray-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 dark:border-white/10 dark:bg-white/[0.04] ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand/10 text-brand dark:bg-brand/20 dark:text-orange-300">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        {pro && <ProBadge label={t.home.pro.badge} />}
      </div>
      <h3 className="mt-4 text-xl font-bold tracking-tight">{title}</h3>
      <p className="mt-2 text-pretty text-gray-600 dark:text-gray-400">{text}</p>
      {children && <div className="mt-6 flex flex-1 flex-col justify-end">{children}</div>}
    </article>
  );
}

function Limits() {
  const { t } = useLanguage();
  const l = t.home.control.limits;
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.3 });
  return (
    <Tile icon="gauge" title={l.title} text={l.text} pro>
      <div ref={ref} className="relative grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="space-y-4">
          {l.rows.map((row, index) => {
            const over = row.percent > 100;
            const near = row.percent >= 80 && !over;
            const color = over ? "bg-expense" : near ? "bg-warning" : "bg-income";
            return (
              <div key={row.name}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-center gap-2 font-semibold">
                    <span aria-hidden="true">{row.emoji}</span>
                    <span className="truncate">{row.name}</span>
                  </span>
                  <span className="shrink-0 tabular-nums text-gray-500 dark:text-gray-400">
                    <span className={over ? "font-semibold text-expense" : "text-gray-900 dark:text-gray-100"}>{row.spent}</span> / {row.limit}
                  </span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-white/10">
                  <div className={`h-full rounded-full ${color} transition-[width] duration-[1400ms] ease-[cubic-bezier(.2,.7,.2,1)]`}
                    style={{ width: inView ? `${Math.min(100, row.percent)}%` : "0%", transitionDelay: `${index * 180}ms` }} />
                </div>
              </div>
            );
          })}
        </div>
        <div className={`rounded-2xl bg-gray-50 p-3.5 shadow-lg ring-1 ring-black/5 transition-all duration-700 ease-[cubic-bezier(.34,1.4,.5,1)] sm:w-64 dark:bg-gray-900 dark:ring-white/10 ${inView ? "translate-y-0 opacity-100 delay-[1400ms]" : "translate-y-6 opacity-0"}`}>
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <img src="/assets/icon.png" alt="" className="h-4 w-4 rounded-[0.3rem]" />
            <span className="font-semibold tracking-wide">KUMBI</span>
          </div>
          <p className="mt-1.5 text-sm font-semibold">⚠️ {l.alertTitle}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{l.alertBody}</p>
        </div>
      </div>
    </Tile>
  );
}

function Forecast() {
  const { t } = useLanguage();
  const f = t.home.control.forecast;
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.3 });
  return (
    <Tile icon="calendar" title={f.title} text={f.text} pro>
      <div ref={ref} className="rounded-2xl bg-gradient-to-br from-brand to-[#8a1f05] p-5 text-white">
        <p className="text-sm text-orange-100">{f.label}</p>
        <p className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums">{f.amount}</p>
        <p className="text-sm text-orange-100">{f.note}</p>
        <svg viewBox="0 0 200 60" className="mt-3 h-14 w-full" aria-hidden="true">
          <path d="M0 50 L30 44 L60 46 L90 34 L120 30" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            pathLength={1} strokeDasharray="1" strokeDashoffset={inView ? 0 : 1} className="transition-[stroke-dashoffset] duration-[1200ms] ease-out" />
          <path d="M120 30 L150 22 L200 12" fill="none" stroke="white" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 7"
            className={`transition-opacity delay-[1100ms] duration-700 ${inView ? "opacity-100" : "opacity-0"}`} />
          <circle cx="200" cy="12" r="5" fill="white" className={`transition-opacity delay-[1600ms] duration-500 ${inView ? "opacity-100" : "opacity-0"}`} />
        </svg>
      </div>
    </Tile>
  );
}

const REPORT_BARS = [52, 70, 38, 84, 46, 62, 30];

function Reports() {
  const { t } = useLanguage();
  const r = t.home.control.reports;
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.3 });
  return (
    <Tile icon="sparkles" title={r.title} text={r.text} pro>
      <div ref={ref} className="rounded-2xl bg-gray-50 p-4 dark:bg-white/5">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{r.period} · {r.spent}</p>
            <p className="text-2xl font-bold tabular-nums">{r.spentAmount}</p>
          </div>
          <span className="whitespace-nowrap rounded-full bg-income/15 px-2 py-1 text-xs font-semibold text-income">{r.change}</span>
        </div>
        <div className="mt-3 flex h-16 items-end gap-1.5" aria-hidden="true">
          {REPORT_BARS.map((height, index) => (
            <span key={index} className="flex-1 rounded-t-md bg-brand/70 transition-[height] duration-700 ease-out dark:bg-brand"
              style={{ height: inView ? `${height}%` : "4%", transitionDelay: `${index * 70}ms` }} />
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-gradient-to-r from-brand/40 via-orange-400/40 to-warning/40 p-[1.5px]">
          <div className="rounded-[0.65rem] bg-white p-3 dark:bg-gray-900">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-brand dark:text-orange-300">
              <Icon name="sparkles" className="h-3.5 w-3.5" />{r.aiLabel}
            </p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{r.aiText}</p>
          </div>
        </div>
      </div>
    </Tile>
  );
}

function Subscriptions() {
  const { t } = useLanguage();
  const s = t.home.control.subscriptions;
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.4 });
  return (
    <Tile icon="repeat" title={s.title} text={s.text}>
      <div ref={ref} className="relative">
        <CroppedScreen slot="subscriptions" alt="" />
        <div className={`absolute inset-x-2 bottom-3 rounded-2xl bg-white/95 p-3.5 shadow-xl ring-1 ring-black/5 backdrop-blur transition-all duration-700 ease-[cubic-bezier(.34,1.4,.5,1)] dark:bg-gray-900/95 dark:ring-white/10 ${inView ? "translate-y-0 opacity-100 delay-500" : "translate-y-6 opacity-0"}`}>
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            <Icon name="sparkles" className="h-4 w-4 text-brand" />{s.suggestion}
          </p>
          <p className="mt-0.5 text-sm text-gray-600 dark:text-gray-300">{s.suggestionDetail}</p>
          <div className="mt-3 flex gap-2 text-sm font-semibold">
            <span className="flex-1 rounded-xl bg-brand py-1.5 text-center text-white">{s.track}</span>
            <span className="flex-1 rounded-xl bg-gray-100 py-1.5 text-center text-gray-700 dark:bg-white/10 dark:text-gray-200">{s.dismiss}</span>
          </div>
        </div>
      </div>
    </Tile>
  );
}

/** Top part of a phone with a screenshot, faded out at the bottom. */
function CroppedScreen({ slot, alt }: { slot: ScreenSlot; alt: string }) {
  return (
    <div className="relative -mb-7 h-72 overflow-hidden sm:-mb-8">
      <PhoneFrame className="mx-auto w-56">
        <Screen slot={slot} alt={alt} />
      </PhoneFrame>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent dark:from-gray-950" />
    </div>
  );
}
