# El Clásico · Birthday Edition — Mahdis

A responsive, interactive birthday mini-experience built with React, TypeScript, Vite and Motion.

## Included
- Responsive El Clásico / Real Madrid-inspired match center UI
- The **exact original gecko image** supplied for this project at `public/assets/gecko-original.webp` (copied unchanged)
- Stage navigation and progress
- Interactive birthday press conference
- Real Madrid vs Barcelona fan poll
- Playful VAR decision screen
- Three-shot penalty mini-game with randomized goalkeeper
- Birthday finale, revealable gift message, and copyable greeting
- CSS-only stadium atmosphere, cake and interface details

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Personalization

Edit `src/App.tsx` to change Mahdis's name, dialogue, answers, and gift message.
Replace `public/assets/gecko-original.webp` only if you intentionally want to change the mascot. The current asset is the original image supplied by the user and has not been altered.

`design-reference.png` is a visual concept reference only; it is not used as the gecko asset in the app.

## Notes
- The sound toggle is a visual UI control placeholder; no music file is bundled.
- The app is front-end only. Answers and game progress are kept in React state and reset on refresh.
