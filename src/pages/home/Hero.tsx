import { AppStoreButton } from "../../components/AppStoreButton";
import { Icon } from "../../components/Icon";
import { PhoneFrame, Screen } from "../../components/PhoneFrame";
import { useLanguage } from "../../i18n";
import { useParallax } from "../../lib/motion";

export function Hero() {
  const { t } = useLanguage();
  const h = t.home.hero;
  const scene = useParallax<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Soft brand glow, slowly drifting. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand/25 blur-3xl dark:bg-brand/30" />
        <div className="animate-blob absolute top-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-savings/20 blur-3xl [animation-delay:-6s]" />
        <div className="animate-blob absolute top-72 -left-40 h-[22rem] w-[22rem] rounded-full bg-income/15 blur-3xl [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-3 py-1 text-sm font-semibold text-brand shadow-sm backdrop-blur dark:border-brand/30 dark:bg-white/5 dark:text-indigo-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            {h.eyebrow}
          </p>
          <h1 className="hero-in mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-[4.1rem]" style={{ animationDelay: "80ms" }}>
            {h.title}{" "}
            <span className="bg-gradient-to-r from-brand via-savings to-fuchsia-500 bg-clip-text text-transparent">{h.highlight}</span>
          </h1>
          <p className="hero-in mx-auto mt-6 max-w-xl text-lg text-pretty text-gray-600 lg:mx-0 dark:text-gray-300" style={{ animationDelay: "160ms" }}>{h.subtitle}</p>
          <div className="hero-in mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start" style={{ animationDelay: "240ms" }}>
            <AppStoreButton />
            <a href="#automation" className="group inline-flex items-center gap-2 rounded-2xl px-4 py-3 font-semibold text-gray-700 transition hover:text-brand dark:text-gray-200">
              {h.secondary}
              <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
          <ul className="hero-in mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-600 lg:justify-start dark:text-gray-400" style={{ animationDelay: "320ms" }}>
            {h.badges.map((badge) => (
              <li key={badge} className="flex items-center gap-1.5">
                <Icon name="check" className="h-4 w-4 text-income" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div ref={scene} className="relative mx-auto w-full max-w-[17rem] sm:max-w-[19rem]">
          <div aria-hidden="true" className="absolute -inset-12 -z-10 rounded-full bg-gradient-to-tr from-brand/35 to-fuchsia-400/25 blur-3xl" />
          <div className="parallax-slow">
            <div className="hero-in" style={{ animationDelay: "200ms" }}>
              <PhoneFrame>
                <Screen slot="home" alt={h.screenshotAlt} eager />
              </PhoneFrame>
            </div>
          </div>

          {/* Floating cards: what Finly does around the home screen. */}
          <div className="parallax-fast pointer-events-none absolute -left-10 top-[17%] sm:-left-24" aria-hidden="true">
            <div className="hero-in animate-float" style={{ animationDelay: "500ms" }}>
              <div className="flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-2 text-sm shadow-xl ring-1 ring-black/5 backdrop-blur dark:bg-gray-900/90 dark:ring-white/10">
                <Icon name="bolt" className="h-4 w-4 text-brand" />
                <span className="font-medium">{h.chipQuickInput}</span>
                <Icon name="arrowRight" className="h-3.5 w-3.5 text-gray-400" />
                <span className="font-semibold text-expense">{h.chipQuickResult}</span>
              </div>
            </div>
          </div>
          <div className="parallax-fast pointer-events-none absolute -right-8 top-[44%] w-56 sm:-right-24 sm:w-64" aria-hidden="true">
            <div className="hero-in animate-float [animation-duration:7s]" style={{ animationDelay: "700ms" }}>
              <div className="rounded-2xl bg-white/90 p-3 text-left shadow-xl ring-1 ring-black/5 backdrop-blur dark:bg-gray-900/90 dark:ring-white/10">
                <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <img src="/assets/icon.png" alt="" className="h-4 w-4 rounded-[0.3rem]" />
                  <span className="font-semibold tracking-wide">FINLY</span>
                </div>
                <p className="mt-1 text-sm font-semibold">{h.chipBankTitle}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{h.chipBankBody}</p>
              </div>
            </div>
          </div>
          <div className="parallax-fast pointer-events-none absolute -left-6 bottom-[12%] hidden sm:-left-16 sm:block" aria-hidden="true">
            <div className="hero-in animate-float [animation-duration:8s]" style={{ animationDelay: "900ms" }}>
              <div className="w-48 rounded-2xl bg-white/90 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur dark:bg-gray-900/90 dark:ring-white/10">
                <p className="text-xs font-semibold">{h.chipLimit}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-warning" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
