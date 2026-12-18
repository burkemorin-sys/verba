# Verba — Offline-First Language Studio

Verba is an installable Progressive Web App (PWA) for deep language learning, built on a 100% reusable core engine with pluggable language packs.

- **Live App:** https://burkemorin-sys.github.io/verba/
- **Flagship Language:** Spanish (Latin America ↔ Spain dialect toggle, 14 A1–B1 lessons, 105 FSRS sentence cards, 8 graded tap-to-translate stories, 25-verb × 6-tense conjugation trainer, 5 tricky-grammar drill modules, shadowing studio, 4 roleplays)
- **Starter Packs Included:** German, Portuguese (Brazil ↔ Portugal), French (France ↔ Québec), and Mandarin (Simplified + toggleable Pinyin ruby & 4-tone color coding)

## Architecture
- `src/engine/` — Language-agnostic FSRS spaced-repetition scheduler, localStorage persistence, Web Speech & MediaRecorder wrapper, and dialect text resolver.
- `src/packs/<lang>/` — Self-contained language packs implementing the `LanguagePack` TypeScript interface.

## Build
```bash
npm install
npm run typecheck
npm run build
```
