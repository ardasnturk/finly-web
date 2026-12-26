# Finly website

Landing page, privacy policy, terms of use and support page for the Finly app
(iPhone and Apple Watch), in English, Turkish, German, Italian, Spanish, Japanese
and Simplified Chinese.

Live at **https://kumbi.ardasnturk.com**

- `/` – landing page
- `/privacy/` – privacy policy (linked from the app and App Store Connect)
- `/terms/` – terms of use
- `/support/` – support page (App Store support URL)

## Development

```bash
npm install
npm run dev
```

Texts shared by every page (header, footer, privacy, terms, support) live in
`src/i18n/<language>.ts`; the landing page copy lives in `src/i18n/home/<language>.ts`
(types in `src/i18n/types.ts`). The language is picked from `?lang=`, the saved choice,
then the browser language.

The landing page sections are in `src/pages/home/`. Motion is plain CSS plus a few hooks
in `src/lib/motion.ts` (reveal on scroll, parallax, counters, looping demo steps); all of
it is switched off for `prefers-reduced-motion`.

### Screenshots

Screenshots in `public/screens/<language>/` are raw, unframed screen captures from the
iOS app's screenshot tests (`ios-native/Scripts/capture_screenshots.sh`); the site draws
the device frame. Which file goes where is set in `SCREENS` in `src/config.ts`. A slot set
to `null` shows a built-in HTML mock of that screen (bank message, statement import,
Siri & widgets). To use a real screenshot instead, add `<name>.png` to each language
folder and set the slot to `"<name>"`; a missing language falls back to English, then
to the mock.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
(`.github/workflows/deploy.yml`). The custom domain is set by `public/CNAME`; DNS is
a `CNAME finly → ardasnturk.github.io` record on Cloudflare.
