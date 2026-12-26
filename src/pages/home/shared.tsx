import type { ReactNode } from "react";
import { Reveal } from "../../components/Reveal";
import type { DemoEntry } from "../../i18n";

export function SectionHeading({ eyebrow, title, text, align = "center", dark = false }: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className={`text-sm font-semibold uppercase tracking-[0.14em] ${dark ? "text-orange-300" : "text-brand dark:text-orange-300"}`}>{eyebrow}</p>
      )}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className={`mt-5 text-lg text-pretty ${dark ? "text-gray-300" : "text-gray-600 dark:text-gray-400"}`}>{text}</p>}
    </Reveal>
  );
}

export function ProBadge({ label = "Pro", className = "" }: { label?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-gradient-to-r from-brand to-[#a62405] px-2 py-0.5 text-[0.68rem] font-bold uppercase tracking-wider text-white ${className}`}>
      {label}
    </span>
  );
}

/** A transaction row styled like the app's list rows. */
export function EntryRow({ entry, skippedLabel, className = "" }: { entry: DemoEntry; skippedLabel?: string; className?: string }) {
  const skipped = entry.kind === "skip";
  const sign = entry.kind === "income" ? "+" : entry.kind === "expense" ? "−" : "";
  const color = skipped ? "text-gray-400 line-through" : entry.kind === "income" ? "text-income" : "text-expense";
  return (
    <div className={`flex items-center gap-3 ${skipped ? "opacity-60" : ""} ${className}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-lg dark:bg-white/10" aria-hidden="true">{entry.emoji}</span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[0.9rem] font-semibold ${skipped ? "line-through" : ""}`}>{entry.name}</span>
        <span className="block truncate text-xs text-gray-500 dark:text-gray-400">
          {entry.category}
          {skipped && skippedLabel ? ` · ${skippedLabel}` : ""}
        </span>
      </span>
      <span className={`shrink-0 text-[0.9rem] font-semibold tabular-nums ${color}`}>{sign}{entry.amount}</span>
    </div>
  );
}

/** A white rounded card like the app's grouped sections. */
export function MockCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl bg-white p-3.5 shadow-sm dark:bg-ios-card-dark ${className}`}>{children}</div>;
}

/** Top of a mock iPhone screen: status bar and a large title. */
export function MockScreen({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="flex h-full flex-col px-3.5 pb-4 text-gray-950 dark:text-white">
      <div className="flex h-[7%] shrink-0 items-end justify-between px-3 pb-1 text-[0.7rem] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2 w-3 rounded-[2px] bg-current opacity-90" />
          <span className="h-2.5 w-5 rounded-[3px] border border-current p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-current" /></span>
        </span>
      </div>
      {title && <p className="mt-4 px-1 text-[1.45rem] font-bold leading-tight tracking-tight">{title}</p>}
      <div className="mt-3 flex min-h-0 flex-1 flex-col gap-2.5">{children}</div>
    </div>
  );
}
