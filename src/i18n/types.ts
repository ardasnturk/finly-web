export const LANGUAGES = ["en", "tr", "de", "it", "es", "ja", "zh"] as const;
export type Language = (typeof LANGUAGES)[number];

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  tr: "Türkçe",
  de: "Deutsch",
  it: "Italiano",
  es: "Español",
  ja: "日本語",
  zh: "简体中文",
};

export interface Item {
  title: string;
  text: string;
}

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

/** Texts shared by every page: header, footer, legal and support pages. Lives in `src/i18n/<language>.ts`. */
export interface BaseDictionary {
  meta: { title: string; description: string };
  nav: {
    features: string;
    automation: string;
    privacy: string;
    pro: string;
    faq: string;
    download: string;
    language: string;
    menu: string;
    skip: string;
  };
  appStore: { small: string; large: string };
  footer: { tagline: string; product: string; legal: string; privacy: string; terms: string; support: string; rights: string };
  legal: {
    updated: string;
    back: string;
    privacyTitle: string;
    privacyIntro: string;
    privacySections: LegalSection[];
    termsTitle: string;
    termsIntro: string;
    termsSections: LegalSection[];
  };
  support: {
    title: string;
    intro: string;
    emailLabel: string;
    emailHint: string;
    topics: Item[];
  };
}

/** The ways to add an entry, shown as tabs in the "Add" showcase. */
export type AddTabId = "quick" | "messages" | "statement" | "shortcuts" | "watch";

export interface DemoEntry {
  /** Emoji shown in the category bubble. */
  emoji: string;
  /** Merchant or title. */
  name: string;
  category: string;
  /** Already formatted for the language, without sign (e.g. "$42.90", "₺742,50"). */
  amount: string;
  /** "skip" = left out on import (card bill payment, currency exchange). */
  kind: "expense" | "income" | "skip";
}

/** Texts of the landing page. Lives in `src/i18n/home/<language>.ts`. */
export interface HomeDictionary {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    secondary: string;
    badges: string[];
    screenshotAlt: string;
    /** Floating cards around the phone. */
    chipQuickInput: string;
    chipQuickResult: string;
    chipBankTitle: string;
    chipBankBody: string;
    chipLimit: string;
  };
  /** Animated counters under the hero. */
  stats: { value: number; prefix?: string; suffix?: string; label: string }[];
  add: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: Record<AddTabId, { label: string; title: string; text: string; points: string[]; pro?: boolean }>;
    /** Text typed into the quick-add field in the demo, and what it resolves to. */
    quickTyped: string;
    quickCategory: string;
    quickAmount: string;
    /** Mock screen for "add from bank message". */
    messageScreenTitle: string;
    messagePasted: string;
    messageFields: { label: string; value: string }[];
    messageSave: string;
    /** Mock for Siri / widgets / Shortcuts. */
    siriPhrase: string;
    siriReply: string;
    widgetToday: string;
    widgetTodayAmount: string;
    widgetLeft: string;
    widgetLeftAmount: string;
  };
  automation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sms: {
      title: string;
      text: string;
      steps: [string, string, string];
      sender: string;
      now: string;
      message: string;
      notificationTitle: string;
      notificationBody: string;
      expense: string;
      income: string;
      recorded: string;
      entry: DemoEntry;
    };
    statement: {
      title: string;
      text: string;
      steps: [string, string, string];
      fileName: string;
      scanning: string;
      /** "{count}" is replaced with the animated number. */
      found: string;
      skipped: string;
      rows: DemoEntry[];
      share: string;
    };
  };
  control: {
    eyebrow: string;
    title: string;
    subtitle: string;
    limits: {
      title: string;
      text: string;
      rows: { emoji: string; name: string; spent: string; limit: string; percent: number }[];
      alertTitle: string;
      alertBody: string;
    };
    reports: {
      title: string;
      text: string;
      period: string;
      spent: string;
      spentAmount: string;
      change: string;
      aiLabel: string;
      aiText: string;
    };
    forecast: { title: string; text: string; label: string; amount: string; note: string };
    subscriptions: {
      title: string;
      text: string;
      suggestion: string;
      suggestionDetail: string;
      track: string;
      dismiss: string;
    };
    analytics: { title: string; text: string; screenshotAlt: string };
  };
  more: { title: string; subtitle: string; items: Item[] };
  watch: { eyebrow: string; title: string; text: string; points: string[]; screenshotAlt: string };
  privacy: {
    eyebrow: string;
    title: string;
    text: string;
    points: Item[];
    link: string;
    diagramPhone: string;
    diagramCloud: string;
    diagramServer: string;
    diagramServerNote: string;
  };
  pro: {
    eyebrow: string;
    title: string;
    subtitle: string;
    freeTitle: string;
    free: string[];
    proTitle: string;
    proItems: string[];
    note: string;
    badge: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string; text: string };
}

export interface Dictionary extends BaseDictionary {
  home: HomeDictionary;
}
