# Contributing to RECEPY Astra

Thank you for your interest in contributing to **RECEPY Astra**! Whether you are improving the bilingual (ES/EN) deterministic recipe parser, adding culinary technique definitions, refining gesture physics, or fixing UI accessibility issues across iOS, Android, and Web, contributions are welcome.

## Core Design Principles

1. **Deterministic, Hallucination-Free Parsing (`src/domain/recipeParser.ts`)**
   - Never fabricate missing quantities, cooking times, temperatures, or preparation steps.
   - When input text is ambiguous (e.g., ranges like `10-12 minutes`, missing servings, or `al gusto` / `to taste`), preserve the author's exact intent and emit structured warnings or editorial clarity hints (`src/domain/recipeReview.ts`).
2. **Zero-Dependency Domain Layer (`src/domain/`)**
   - Modules inside `src/domain/` must remain pure TypeScript with **zero runtime dependencies** so they can run directly in Node.js 22+, browsers, and React Native without native shims.
3. **Bilingual Parity (Spanish & English)**
   - New units, time expressions, culinary verbs, or clarity hints should include unit tests covering both Spanish (`es`) and English (`en`) inputs.

## Local Development & Verification

### Running the Domain Test Suite (No Install Required on Node 22+)

Because `src/domain/` is pure TypeScript using Node's native test runner, you can execute all automated tests immediately with Node.js 22+:

```sh
npm test
```

### Full App Setup (Expo / React Native + Web)

```sh
pnpm install
pnpm typecheck
pnpm test
pnpm web
```

## Submitting Pull Requests

1. Fork the repository and create a feature branch from `main`.
2. Add or update unit tests in `src/domain/*.test.ts` for any parser, review, cooking guide, or gesture logic changes.
3. Verify that `npm test` and `pnpm typecheck` pass cleanly.
4. Open a Pull Request describing the problem solved, edge cases considered, and platforms tested.

## License

By contributing to RECEPY Astra, you agree that your contributions will be licensed under the [MIT License](LICENSE).
