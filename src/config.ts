export const APP_STORE_URL = "https://apps.apple.com/app/id6747941491";
export const SUPPORT_EMAIL = "support@ardasnturk.com";
export const SITE_URL = "https://finly.ardasnturk.com";

/**
 * Screenshot slots used on the landing page.
 *
 * Each slot names a raw (unframed) iPhone screenshot in `public/screens/<language>/<name>.png`
 * (or the Apple Watch screen for `watch`). The site draws the device frame itself, so use the
 * plain screen captures from `ios-native/Scripts/capture_screenshots.sh`, not the composed
 * App Store images with headlines.
 *
 * `null` means "no screenshot yet": the page shows a live HTML mock of that screen instead.
 * To swap in a new screenshot, drop `<name>.png` into every language folder (a missing language
 * falls back to English, then to the mock) and set the slot to `"<name>"`.
 */
export const SCREENS: Record<ScreenSlot, string | null> = {
  /** Hero phone and the "Quick add" tab (the typing animation is drawn on top of it). */
  home: "home",
  /** "Bank messages" tab: the Add from bank message screen. */
  bankMessage: "bankMessage",
  /** "Statements" tab: the Import statement review list. */
  statement: "statement",
  /** "Siri & widgets" tab. */
  shortcuts: null,
  /** Analytics card in "Staying on track". */
  analytics: "analytics",
  /** Subscriptions card in "Staying on track". */
  subscriptions: "subscriptions",
  /** Apple Watch screen (416 × 496). */
  watch: "watch",
};

export type ScreenSlot = "home" | "bankMessage" | "statement" | "shortcuts" | "analytics" | "subscriptions" | "watch";

/** Localized screenshot shown on the site (generated from the iOS app). */
export function screenshot(language: string, name: string): string {
  return `/screens/${language}/${name}.png`;
}
