# DRIVE — JUMPRIFF

Complete V0.4.0 Night Circuit JavaScript source. One responsive interface for mobile and desktop.
No HTML source files are included in this repository. All UI markup and styles live in JavaScript.

## Run locally

Install Node.js 22 or newer. No external dependencies are required.

```sh
npm test
npm run dev
```

Open http://localhost:4173 in your browser.

## Upload to GitHub

1. Extract the ZIP.
2. Upload the contents of this project folder to your repository root, including package.json, src, scripts, tests and drive.js.
3. For static hosting with a build step, use `npm run build` as the build command and `dist` as the output directory.

Browsers require a document entrypoint. The build command generates a minimal index.html inside dist at deployment time; the source repository remains HTML-file-free.

Already have a website? The root drive.js is the complete standalone browser bundle. Load it on a dedicated game page with a deferred script tag. It mounts the entire UI and responsive styling automatically. It is designed for a standalone page, not to be inserted into an existing styled page without integration work.

## Source modules

- `src/bootstrap.js`: DOM mount, viewport and game initialization.
- `src/layout.js`: game UI markup in JavaScript.
- `src/styles.js`: responsive desktop/mobile theme in JavaScript.
- `src/fonts.js`: embedded Inter and Barlow Condensed subsets with SIL Open Font License notices.
- `src/engine.js`: weighted RNG, game state, settlement, progression and replay.
- `src/sound.js`: optional synthesized audio cues and stored preference.
- `src/ui.js`: speedometer, betting panels, menu, rules, and interactions.
- `scripts/build.cjs`: zero-dependency JavaScript bundler.
- `scripts/serve.cjs`: local demo server.
- `tests/`: engine and audio behavior tests.
- `drive.js`: prebuilt single-file JavaScript game.

When changing source files, regenerate the root standalone bundle with `npm run bundle`.

## Responsive layout

Desktop uses the full viewport without a fixed-width wrapper. Above 680px the speedometer stays on the left and the controls and session stay on the right. At 680px and below the speedometer sits above side-by-side direction cards. Extremely short windows scroll vertically to keep the controls readable. On desktop the session history scrolls independently. The canvas fits and redraws whenever the viewport changes.

## Game mechanics and scope

- Dual-direction bets: amber REVERSE and electric-blue DRIVE.
- Easy, Medium and Hard difficulty.
- First BET begins the entry countdown. Bet on the other direction before the needle starts moving.
- Cash out only when the needle lands on your side.
- Each matching landing increases the multiplier positions on that side for its next landing; the opposite side remains unchanged.
- Zero crashes all active, unsettled bets.
- Sound switch, rules and Provably Fair replay in the game menu.

This is a browser-only play-credit concept demo, not a production RGS or independently certified game. The mathematical model targets a theoretical RTP of 97% across difficulties; real-money deployment needs a server-authoritative engine, settlement and formal lab validation. RNG seed replay is demonstrative, not a production fairness guarantee.
