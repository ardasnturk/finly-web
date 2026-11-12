import { useState } from "react";
import { AppStoreButton } from "../../components/AppStoreButton";
import { Icon, type IconName } from "../../components/Icon";
import { Reveal } from "../../components/Reveal";
import { screenshot, SCREENS } from "../../config";
import { useLanguage } from "../../i18n";
import { useParallax } from "../../lib/motion";
import { SectionHeading } from "./shared";

const MORE_ICONS: IconName[] = ["wallet", "target", "coins", "cloud", "family", "faceid", "lock", "export"];

export function More() {
  const { t } = useLanguage();
  const m = t.home.more;
  return (
    <section className="border-t border-gray-200/80 bg-gray-50/60 py-24 sm:py-28 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading title={m.title} text={m.subtitle} />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {m.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 4) * 80}>
              <article className="group h-full rounded-3xl border border-gray-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/10 text-brand transition duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white dark:bg-brand/20 dark:text-indigo-300">
                  <Icon name={MORE_ICONS[index] ?? "check"} />
                </span>
                <h3 className="mt-5 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Watch() {
  const { t, language } = useLanguage();
  const w = t.home.watch;
  const [missing, setMissing] = useState(false);
  const scene = useParallax<HTMLDivElement>();
  return (
    <section id="watch" className="scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div ref={scene} className="order-2 flex justify-center lg:order-1">
          <div className="parallax-slow relative">
            <div aria-hidden="true" className="absolute -inset-16 rounded-full bg-gradient-to-tr from-brand/30 to-income/20 blur-3xl" />
            <Reveal variant="scale">
              <div className="relative rounded-[3.2rem] bg-gradient-to-b from-gray-700 to-gray-950 p-3 shadow-2xl ring-1 ring-white/10">
                <span aria-hidden="true" className="absolute -right-2 top-[22%] h-12 w-2.5 rounded-r-md bg-gray-600" />
                <span aria-hidden="true" className="absolute -right-1.5 top-[50%] h-16 w-1.5 rounded-r-md bg-gray-700" />
                {missing || !SCREENS.watch ? (
                  <div className="flex aspect-[416/496] w-56 items-center justify-center rounded-[2.6rem] bg-black sm:w-64">
                    <img src="/assets/icon.png" alt="" className="h-24 w-24 rounded-[1.6rem]" />
                  </div>
                ) : (
                  <img src={screenshot(language, SCREENS.watch)} alt={w.screenshotAlt} width={416} height={496} loading="lazy"
                    onError={() => setMissing(true)} className="block w-56 rounded-[2.6rem] bg-black sm:w-64" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading eyebrow={w.eyebrow} title={w.title} text={w.text} align="left" />
          <ul className="mt-8 space-y-3">
            {w.points.map((point, index) => (
              <Reveal as="li" key={point} delay={index * 90} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand dark:text-indigo-300">
                  <Icon name="check" className="h-4 w-4" />
                </span>
                <span className="text-gray-700 dark:text-gray-200">{point}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const PRIVACY_ICONS: IconName[] = ["phone", "shield", "cloud", "lock"];

export function Privacy() {
  const { t } = useLanguage();
  const p = t.home.privacy;
  return (
    <section id="privacy" className="scroll-mt-20 bg-gradient-to-b from-emerald-50/70 to-white py-24 sm:py-32 dark:from-emerald-500/[0.07] dark:to-gray-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-600 dark:text-emerald-400">{p.eyebrow}</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{p.title}</h2>
              <p className="mt-5 text-lg text-pretty text-gray-600 dark:text-gray-400">{p.text}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {p.points.map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <div className="h-full rounded-3xl bg-white/80 p-5 ring-1 ring-emerald-100 dark:bg-white/[0.04] dark:ring-emerald-500/20">
                    <Icon name={PRIVACY_ICONS[index] ?? "check"} className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="mt-3 font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <a href="/privacy/" className="group inline-flex items-center gap-2 font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
                {p.link}
                <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
          <Reveal variant="scale" delay={150}>
            <PrivacyDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** iPhone at the center, your iCloud linked, Finly's servers crossed out. */
function PrivacyDiagram() {
  const { t } = useLanguage();
  const p = t.home.privacy;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full border border-dashed border-emerald-300/70 dark:border-emerald-500/30" />
      <div className="absolute inset-[22%] rounded-full border border-emerald-300/70 dark:border-emerald-500/30" />
      <div className="absolute inset-[34%] animate-pulse rounded-full bg-emerald-400/20 blur-2xl" />
      {/* Center: iPhone */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <div className="flex h-28 w-16 items-center justify-center rounded-[1.1rem] bg-gray-950 shadow-xl ring-4 ring-white dark:ring-gray-800">
          <img src="/assets/icon.png" alt="" className="h-10 w-10 rounded-xl" />
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-sm font-semibold shadow dark:bg-gray-900">{p.diagramPhone}</span>
      </div>
      {/* Top: your iCloud */}
      <div className="absolute left-1/2 top-[1%] flex -translate-x-1/2 flex-col items-center gap-1.5">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-500 shadow-lg dark:bg-gray-900">
          <Icon name="cloud" />
        </span>
        <span className="whitespace-nowrap rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium shadow-sm dark:bg-gray-900/90">{p.diagramCloud}</span>
      </div>
      {/* Bottom right: no Finly servers */}
      <div className="absolute bottom-[4%] right-[2%] flex flex-col items-center gap-1.5">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-lg dark:bg-gray-900">
          <Icon name="server" />
          <span className="absolute h-0.5 w-14 rotate-45 rounded bg-expense" />
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-center text-xs font-medium shadow-sm dark:bg-gray-900/90">
          {p.diagramServer}<br /><span className="text-expense">{p.diagramServerNote}</span>
        </span>
      </div>
      {/* Bottom left: no bank login */}
      <div className="absolute bottom-[4%] left-[2%] flex flex-col items-center gap-1.5">
        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-gray-400 shadow-lg dark:bg-gray-900">
          <Icon name="bank" />
          <span className="absolute h-0.5 w-14 -rotate-45 rounded bg-expense" />
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-center text-xs font-medium shadow-sm dark:bg-gray-900/90">{t.home.hero.badges[0]}</span>
      </div>
      {/* iPhone ↔ iCloud link */}
      <span className="absolute left-1/2 top-[19%] h-[11%] w-0 -translate-x-1/2 border-l-2 border-dashed border-sky-400/70" />
    </div>
  );
}

export function Pro() {
  const { t } = useLanguage();
  const p = t.home.pro;
  return (
    <section id="pro" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} text={p.subtitle} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal variant="left">
            <div className="h-full rounded-[2rem] border border-gray-200 bg-white p-8 dark:border-white/10 dark:bg-white/[0.04]">
              <h3 className="text-xl font-bold">{p.freeTitle}</h3>
              <ul className="mt-6 space-y-3">
                {p.free.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-income" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <div className="relative h-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-indigo-600 to-savings p-8 text-white shadow-2xl shadow-brand/30">
              <div aria-hidden="true" className="animate-blob absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
              <div aria-hidden="true" className="animate-blob absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-fuchsia-400/30 blur-2xl [animation-delay:-8s]" />
              <h3 className="relative flex items-center gap-2 text-xl font-bold">
                <Icon name="sparkles" className="h-5 w-5" />
                {p.proTitle}
              </h3>
              <ul className="relative mt-6 space-y-3">
                {p.proItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-indigo-100" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-gray-600 dark:text-gray-400">{p.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useLanguage();
  const f = t.home.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="scroll-mt-20 border-t border-gray-200/80 py-24 sm:py-32 dark:border-white/10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading title={f.title} />
        <Reveal className="mt-12">
          <div className="divide-y divide-gray-200 rounded-[2rem] border border-gray-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
            {f.items.map((item, index) => {
              const expanded = open === index;
              return (
                <div key={item.q}>
                  <h3>
                    <button type="button" id={`faq-q-${index}`} aria-expanded={expanded} aria-controls={`faq-${index}`}
                      onClick={() => setOpen(expanded ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold transition hover:text-brand">
                      {item.q}
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition duration-300 ${expanded ? "rotate-180 bg-brand text-white" : "bg-gray-100 text-gray-500 dark:bg-white/10 dark:text-gray-400"}`}>
                        <Icon name="chevron" className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-${index}`} role="region" aria-labelledby={`faq-q-${index}`}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden" inert={!expanded}>
                      <p className="px-6 pb-6 text-gray-600 dark:text-gray-400">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CallToAction() {
  const { t } = useLanguage();
  const c = t.home.cta;
  return (
    <section className="px-4 pb-24 sm:px-6">
      <Reveal variant="scale">
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-indigo-600 to-savings px-6 py-16 text-center text-white shadow-2xl shadow-brand/30">
          <div aria-hidden="true" className="animate-blob absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden="true" className="animate-blob absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-fuchsia-400/30 blur-2xl [animation-delay:-7s]" />
          <img src="/assets/icon.png" alt="" className="animate-float relative h-20 w-20 rounded-[1.4rem] shadow-xl" />
          <h2 className="relative text-3xl font-bold tracking-tight text-balance sm:text-4xl">{c.title}</h2>
          <p className="relative max-w-xl text-lg text-indigo-100">{c.text}</p>
          <div className="relative">
            <AppStoreButton inverted />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
