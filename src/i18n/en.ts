import type { BaseDictionary } from "./types";

export const en: BaseDictionary = {
  meta: {
    title: "Kumbi – Expense Tracker & Budget for iPhone and Apple Watch",
    description:
      "Type “coffee 85”, paste a bank SMS or import a statement: Kumbi records it all on your iPhone. Budgets, limits, reports and subscriptions. No bank login, no ads.",
  },
  nav: {
    features: "Features",
    automation: "Automation",
    privacy: "Privacy",
    pro: "Pro",
    faq: "FAQ",
    download: "Download",
    language: "Language",
    menu: "Menu",
    skip: "Skip to content",
  },
  appStore: { small: "Download on the", large: "App Store" },
  footer: {
    tagline: "The simple, private budget tracker for iPhone and Apple Watch.",
    product: "Product",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    support: "Support",
    rights: "All rights reserved.",
  },
  legal: {
    updated: "Last updated: December 29, 2026",
    back: "Back to home",
    privacyTitle: "Privacy Policy",
    privacyIntro:
      "This policy explains how the Kumbi app (formerly Finly) for iPhone and Apple Watch (“Kumbi”, “the app”), developed by Arda Sentürk, handles your information. In short: Kumbi does not collect your personal data.",
    privacySections: [
      { title: "1. Data we collect", paragraphs: ["We do not collect your personal data. There are no user accounts, no advertising and no tracking, and we never receive your entries, budgets, goals, categories, notes, bank messages, statements or any other content you create in the app.", "To learn which features are used, Kumbi sends anonymous usage statistics to Mixpanel, stored in the EU: the name of an action (for example “statement imported” or “Pro screen shown”), coarse labels such as “expense” or “PDF”, counts, the app version and whether Pro is active. They are tied to a random identifier created when the app is installed; it is not your Apple Account, device or advertising identifier, and it resets when you reinstall. No amounts, titles, merchants, messages, files, device model, operating system or location are sent, and Mixpanel is told not to derive a location from your IP address. The statistics are not linked to your identity and are not used for advertising or tracking.", "You can turn this off at any time in Settings › Security › Share anonymous usage. Turning it off also deletes the identifier and any statistics not yet sent."] },
      { title: "2. Data stored on your device", paragraphs: ["Everything you enter is stored locally on your iPhone and, if you use the Apple Watch app, sent directly between your iPhone and your Apple Watch. You can delete all data at any time in the app or by deleting the app."] },
      { title: "3. iCloud sync and family sharing (optional)", paragraphs: ["If you turn on iCloud sync, your data is stored in your private iCloud database provided by Apple. Only devices signed in to your Apple Account can read it; the developer has no access.", "If you use family sharing, the entries and goals you choose to share are stored in your iCloud and are visible to the people you invite. You can stop sharing at any time. Apple's privacy policy applies to iCloud."] },
      { title: "4. Exchange rates", paragraphs: ["To convert currencies, Kumbi downloads a public table of daily exchange rates from the Frankfurter service (api.frankfurter.dev), which publishes European Central Bank rates. The request contains no information about you or your entries. As with any internet request, the provider can see your IP address. You can switch to manual rates to turn this off.", "From version 3.1, if you use investments, Kumbi also downloads prices of gold, silver, platinum and coins from Gold-API (api.gold-api.com) and Frankfurter. The current prices are always requested together, whatever you own. For a price chart or the what-if calculator, the request to Frankfurter contains the asset shown or the day you choose, and your main currency. Amounts and holdings are never sent. These providers can see your IP address; manual rates turn these requests off too."] },
      { title: "5. Bank logos (from version 3.1)", paragraphs: ["To show the logo of a bank you add, Kumbi loads the picture from the Logo.dev service (img.logo.dev). The request contains the bank's public web address, for example “deutsche-bank.de”. Your IBAN, account details, amounts and any name you type are never sent. Logo.dev also receives your IP address and the time of the request, so it can see that this IP address asked for that bank's logo.", "From version 3.2, Kumbi loads the logos of well-known subscriptions, such as Netflix, in the same way. A name you type is compared on your device with a list inside the app; only if the service is on it is its public web address sent, for example “netflix.com”. Logo.dev can then see that this IP address asked for that service's logo. The same setting turns both kinds of logos off.", "According to its privacy policy, Logo.dev deletes request logs within 120 days, keeps security logs for up to 400 days, uses them to run, secure and improve its service, does not sell personal data, and may process data in the USA: https://www.logo.dev/privacy. You can turn logos off at any time in Settings › Appearance › Bank logos; Kumbi then shows initials and sends no such requests."] },
      { title: "6. Camera, Face ID and notifications", paragraphs: ["The camera is only used when you scan a receipt; the image is processed on your device and is not stored or uploaded. Face ID is handled by iOS — Kumbi only learns whether authentication succeeded. Reminders are local notifications scheduled on your device."] },
      { title: "7. On-device intelligence", paragraphs: ["Receipt recognition, the assistant and category suggestions use Apple's on-device frameworks. Your data is not sent to us or to third-party AI services.", "Bank messages you paste, share or pass from a Shortcuts automation, and statements you import (PDF, CSV, screenshots), are read on your device. Their contents are never uploaded."] },
      { title: "8. Purchases", paragraphs: ["Subscriptions and purchases are processed by Apple. We do not receive your name, payment details or Apple Account information; Kumbi only learns what is described below.", "To unlock Pro and restore purchases, Kumbi uses RevenueCat. It receives your purchase history in Kumbi, a random identifier and the country derived from your IP address, plus, where allowed, a token from Apple that shows whether an Apple Ads campaign led to the install. It receives no names, payment details or entries. We use this to run subscriptions and to see how many are sold."] },
      { title: "9. Backups and export", paragraphs: ["Backup and export files are created on your device and saved or shared only where you choose. Password-protected backups are encrypted with AES-256-GCM; we cannot recover a forgotten password."] },
      { title: "10. Children", paragraphs: ["Kumbi is not directed at children under 13 and does not knowingly collect any data from them — or from anyone else.", "From version 3.2: where a law requires it, Kumbi asks Apple for your age group (under 13, 13–15, 16–17, or 18 and over), never your date of birth. It is stored only on your device, not in iCloud or backups, and is not shared with anyone. Until the answer arrives, usage statistics and the attribution of purchases to Apple Ads stay off; under 18 they stay off for good, and under 13 no bank logos are requested either."] },
      { title: "11. Changes and contact", paragraphs: ["If this policy changes, we will update this page and the date above. Questions? Write to support@ardasnturk.com."] },
    ],
    termsTitle: "Terms of Use",
    termsIntro:
      "Kumbi is licensed to you under Apple's Standard Licensed Application End User License Agreement (EULA), together with the following terms.",
    termsSections: [
      { title: "1. License", paragraphs: ["Your use of Kumbi is governed by Apple's Standard EULA: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Kumbi Pro subscriptions", paragraphs: ["Kumbi Pro is available as an auto-renewing subscription (monthly, quarterly or yearly) or as a one-time lifetime purchase. Payment is charged to your Apple Account when you confirm the purchase, or when a free trial ends.", "Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current period. You can manage or cancel subscriptions in your Apple Account settings. Any unused part of a free trial is forfeited when you buy a subscription. Refunds are handled by Apple."] },
      { title: "3. No financial advice", paragraphs: ["Kumbi helps you record and understand your own spending. It does not provide financial, tax or investment advice. Exchange rates are informational and may differ from the rates your bank uses."] },
      { title: "4. Your data", paragraphs: ["Your data belongs to you. You are responsible for keeping backups, for example with iCloud sync or the export and backup features."] },
      { title: "5. Contact", paragraphs: ["Questions about these terms: support@ardasnturk.com."] },
    ],
  },
  support: {
    title: "Support",
    intro: "Something not working, or an idea to make Kumbi better? We'd love to hear from you.",
    emailLabel: "Email us",
    emailHint: "Please include your iPhone model and iOS version if you are reporting a problem. Never send passwords or bank details.",
    topics: [
      { title: "Restore purchases", text: "Open Settings › Kumbi Pro in the app and tap “Restore purchases”. Use the same Apple Account you bought Pro with." },
      { title: "iCloud sync", text: "Make sure you are signed in to iCloud on every device. Turn on sync in Kumbi › Settings › iCloud Sync on every device." },
      { title: "Apple Watch", text: "Open Kumbi on your iPhone once after installing so the watch receives your currency and categories." },
      { title: "Moving to a new iPhone", text: "Use iCloud sync, or create a backup in Settings › Backup and open the file on your new iPhone." },
    ],
  },
};
