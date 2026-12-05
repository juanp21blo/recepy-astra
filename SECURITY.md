# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 0.3.x   | :white_check_mark: |
| < 0.3.0 | :x:                |

## Architecture & Data Privacy Notes

- **Local-First Execution**: RECEPY Astra's bilingual recipe parser (`src/domain/recipeParser.ts`) and clarity reviewer (`src/domain/recipeReview.ts`) execute deterministically on-device with zero external API calls.
- **ReDoS & Input Safety**: Regular expressions used for fraction, unit, quantity, and duration extraction are bounded to line-level inputs. Reports regarding catastrophic backtracking (ReDoS) or malformed input crashes in `parseRecipeText` are treated as security issues.

## Reporting a Vulnerability

Please report security issues privately via [GitHub Security Advisories](https://github.com/juanp21blo/recepy-astra/security/advisories/new) rather than opening a public issue. Include a minimal reproduction input and affected version.
