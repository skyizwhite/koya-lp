# koya-lp

The landing page of [koya](https://github.com/skyizwhite/koya), a small self-hosted headless CMS. English is at `/` and Japanese at `/ja`.

## Development

Node comes from [mise](https://mise.jdx.dev/) (`mise.toml`).

```sh
mise install
npm install
npm run dev
```

`npm run build` makes the static pages and `npm run start` serves them. Canonical links and the social image point to https://koya.skyizwhite.dev; set `NEXT_PUBLIC_SITE_URL` when building for another URL.

Coolify deploys it with Nixpacks, which takes the Node version from `engines` in `package.json`. Keep that and `mise.toml` the same, and on a version [Nixpacks has](https://nixpacks.com/docs/providers/node): it falls back to Node 18 without an error for the ones it does not.

## Where things are

- `src/content.ts`: all copy, in both languages
- `src/components/landing.tsx`: the page
- `src/components/snippets.ts`: the code shown on the page
- `src/assets/en/`, `src/assets/ja/`: screenshots of koya 1.4.0's admin UI in each language, taken at 2x. Those in `phone/` are the same screens in a 390px window, at 3x, and take their place on a narrow screen
- `src/components/screenshots.ts`: which screenshots each language shows
- `public/og-en.png`, `public/og-ja.png`: the social images, 1200x630 captures of each hero without its screenshot

## Photographs

The journal in the screenshots is fictional. Its photographs are from Unsplash, by Aleksi Tappura, Ales Krivec, Alexander Shustov, Andrea Boldizsar, Angelina Odemchuk, Carli Jean, Christopher Sardegna, Elaine Li, Emanuele Pinna, Jonas Lavoie-Levesque, Linh Nguyen, Nicola Perantoni, Paul Jarvis, Stephy Pariande and Tony Naccarato.

## Lisp logo

`src/assets/lisp.svg` is Conrad Barski's [public domain Lisp logo](http://www.lisperati.com/logo.html), cropped to the drawing and with its text turned into outlines (Libre Franklin in place of Franklin Gothic).
