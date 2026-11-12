import type { ReactNode } from "react";
import { Icon, type IconName } from "../../components/Icon";
import { Reveal } from "../../components/Reveal";
import { useLanguage } from "../../i18n";
import { useCountUp, useInView, useStepLoop } from "../../lib/motion";
import { EntryRow, ProBadge, SectionHeading } from "./shared";

// ms per step. SMS: idle, SMS arrives, Finly notification, tap Expense, recorded.
const SMS_STEPS = [900, 1700, 1900, 1100, 3200];
// Statement: file appears, reading, rows listed, rest.
const STATEMENT_STEPS = [900, 1900, 4600, 700];

export function Automation() {
  const { t } = useLanguage();
  const a = t.home.automation;
  return (
    <section id="automation" className="relative scroll-mt-20 overflow-hidden bg-gray-950 py-24 text-white sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-blob absolute -top-32 left-[10%] h-[30rem] w-[30rem] rounded-full bg-brand/30 blur-3xl" />
        <div className="animate-blob absolute bottom-0 right-[5%] h-[26rem] w-[26rem] rounded-full bg-savings/25 blur-3xl [animation-delay:-9s]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} text={a.subtitle} dark />
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <SmsStory />
          </Reveal>
          <Reveal delay={150}>
            <StatementStory />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function StoryCard({ icon, title, text, pro, children }: { icon: IconName; title: string; text: string; pro: string; children: ReactNode }) {
  return (
    <article className="flex h-full flex-col rounded-[2rem] bg-white/[0.06] p-6 ring-1 ring-white/10 backdrop-blur sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-indigo-200">
          <Icon name={icon} />
        </span>
        <ProBadge label={pro} />
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight">{title}</h3>
      <p className="mt-3 text-pretty text-gray-300">{text}</p>
      {children}
    </article>
  );
}

function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="mt-6 grid gap-2 sm:grid-cols-3">
      {steps.map((step, index) => {
        const on = index === current;
        const done = index < current;
        return (
          <li key={step} className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors duration-500 ${on ? "bg-white/15 text-white" : done ? "text-gray-300" : "text-gray-500"}`}>
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors duration-500 ${on ? "bg-brand text-white" : done ? "bg-income/80 text-white" : "bg-white/10"}`}>
              {done ? <Icon name="check" className="h-3.5 w-3.5" /> : index + 1}
            </span>
            <span className="leading-snug">{step}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Appear({ show, children, from = "top", className = "" }: { show: boolean; children: ReactNode; from?: "top" | "bottom"; className?: string }) {
  const hidden = from === "top" ? "-translate-y-4" : "translate-y-4";
  return (
    <div className={`transition-all duration-500 ease-[cubic-bezier(.34,1.4,.5,1)] ${show ? "translate-y-0 scale-100 opacity-100" : `${hidden} scale-95 opacity-0`} ${className}`}>
      {children}
    </div>
  );
}

function SmsStory() {
  const { t } = useLanguage();
  const s = t.home.automation.sms;
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const step = useStepLoop(SMS_STEPS, inView, 4);
  const stage = step <= 1 ? 0 : step === 2 ? 1 : 2;

  return (
    <StoryCard icon="message" title={s.title} text={s.text} pro={t.home.pro.badge}>
      <Steps steps={s.steps} current={step === 0 ? -1 : stage} />
      <div ref={ref} aria-hidden="true"
        className="relative mt-6 flex min-h-[23rem] flex-col gap-2.5 overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-indigo-900/80 via-violet-900/60 to-fuchsia-900/50 p-4 ring-1 ring-white/10 sm:p-5">
        <p className="text-center text-4xl font-bold tracking-tight text-white/90">9:41</p>
        <Appear show={step >= 1}>
          <div className="rounded-2xl bg-white/85 p-3 text-gray-950 shadow-lg backdrop-blur dark:bg-gray-800/85 dark:text-white">
            <div className="flex items-center gap-2 text-xs">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-income text-white"><Icon name="message" className="h-3 w-3" /></span>
              <span className="font-semibold uppercase tracking-wide">{s.sender}</span>
              <span className="ml-auto text-gray-500">{s.now}</span>
            </div>
            <p className="mt-1.5 text-[0.82rem] leading-snug">{s.message}</p>
          </div>
        </Appear>
        <Appear show={step >= 2}>
          <div className="rounded-2xl bg-white/90 p-3 text-gray-950 shadow-lg backdrop-blur dark:bg-gray-800/90 dark:text-white">
            <div className="flex items-center gap-2 text-xs">
              <img src="/assets/icon.png" alt="" className="h-5 w-5 rounded-md" />
              <span className="font-semibold tracking-wide">FINLY</span>
              <span className="ml-auto text-gray-500">{s.now}</span>
            </div>
            <p className="mt-1.5 text-[0.85rem] font-semibold">{s.notificationTitle}</p>
            <p className="text-[0.82rem] text-gray-600 dark:text-gray-300">{s.notificationBody}</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-[0.82rem] font-semibold">
              <span className={`rounded-xl py-2 text-center transition duration-300 ${step >= 3 ? "scale-[0.97] bg-expense text-white" : "bg-gray-100 text-expense dark:bg-white/10"}`}>{s.expense}</span>
              <span className="rounded-xl bg-gray-100 py-2 text-center text-income dark:bg-white/10">{s.income}</span>
            </div>
          </div>
        </Appear>
        <Appear show={step >= 4} from="bottom" className="mt-auto">
          <div className="rounded-2xl bg-white p-3 text-gray-950 shadow-xl dark:bg-gray-900 dark:text-white">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-income">
              <Icon name="check" className="h-3.5 w-3.5" />{s.recorded}
            </p>
            <EntryRow entry={s.entry} />
          </div>
        </Appear>
      </div>
    </StoryCard>
  );
}

function FoundCounter({ template, count, start }: { template: string; count: number; start: boolean }) {
  const value = useCountUp(count, start, 0, 2400);
  const [before, after = ""] = template.split("{count}");
  return (
    <span>
      {before}
      <span className="tabular-nums">{value}</span>
      {after}
    </span>
  );
}

function StatementStory() {
  const { t } = useLanguage();
  const s = t.home.automation.statement;
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  const step = useStepLoop(STATEMENT_STEPS, inView, 2);
  const kept = s.rows.filter((row) => row.kind !== "skip").length;
  const listing = step >= 2;

  return (
    <StoryCard icon="document" title={s.title} text={s.text} pro={t.home.pro.badge}>
      <Steps steps={s.steps} current={step === 0 ? 0 : step === 1 ? 1 : 2} />
      <div ref={ref} aria-hidden="true" className="relative mt-6 min-h-[23rem] overflow-hidden rounded-[1.6rem] bg-white p-4 text-gray-950 ring-1 ring-white/10 sm:p-5 dark:bg-gray-900 dark:text-white">
        <div className={`flex items-center gap-3 transition-all duration-500 ${step === 3 ? "opacity-60" : "opacity-100"}`}>
          <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/5">
            <span className="absolute left-1.5 right-1.5 top-2 h-0.5 rounded bg-gray-300 dark:bg-white/20" />
            <span className="absolute left-1.5 right-3 top-4 h-0.5 rounded bg-gray-300 dark:bg-white/20" />
            <span className="absolute left-1.5 right-2 top-6 h-0.5 rounded bg-gray-300 dark:bg-white/20" />
            <span className="absolute left-1.5 right-4 top-8 h-0.5 rounded bg-gray-300 dark:bg-white/20" />
            <span className="absolute bottom-0 inset-x-0 bg-expense py-0.5 text-center text-[0.5rem] font-bold text-white">PDF</span>
            {step === 1 && <span className="scan-line absolute inset-x-0 h-0.5 bg-brand shadow-[0_0_12px_2px_rgba(99,102,241,0.7)]" />}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{s.fileName}</p>
            <p className={`text-sm transition-colors ${listing ? "font-semibold text-income" : "text-gray-500 dark:text-gray-400"}`}>
              {listing ? <FoundCounter key="on" template={s.found} count={kept} start /> : step === 1 ? s.scanning : "PDF · CSV · PNG"}
            </p>
          </div>
        </div>
        <div className="mt-4 space-y-3 border-t border-gray-100 pt-4 dark:border-white/10">
          {s.rows.map((row, index) => (
            <div key={row.name}
              className={`transition-all duration-500 ease-out ${listing ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
              style={{ transitionDelay: listing ? `${index * 330}ms` : "0ms" }}>
              <EntryRow entry={row} skippedLabel={s.skipped} />
            </div>
          ))}
        </div>
      </div>
      <p className="mt-5 flex items-start gap-2 text-sm text-gray-300">
        <Icon name="share" className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
        {s.share}
      </p>
    </StoryCard>
  );
}
