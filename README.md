<p align="center">
  <a href="https://vuestic.dev" target="_blank">
    <img alt="Vuestic UI Logo" width="220" src="./.github/assets/vuestic-admin-logo.png">
  </a>
</p>

<p align="center">
  A minimal, responsive admin panel starter built with Vue 3, Vite, Pinia, and Vuestic UI.<br>
  Originally developed by <a href="https://epicmax.co">Epicmax</a> and based on the
  <a href="https://ui.vuestic.dev">Vuestic UI</a> library.
</p>

## About

This repository keeps the core admin layout: a top navigation bar, a collapsible
sidebar, and a placeholder Dashboard page. It is intended as a clean foundation
for building application-specific admin features.

The original Vuestic Admin project was created and maintained by Epicmax, with
contributions from the open-source community. This starter retains the original
project attribution and Vuestic UI foundation.

## Requirements

- Node.js 20.19+, 22.13+, or 24+
- yarn

## Getting started

```bash
yarn install --immutable
yarn run dev
```

To run the checks and create a production build:

```bash
yarn run build
```

## Technology

- Vue 3.5
- Vite 6
- TypeScript 6.0.3 
- Pinia 4
- Vue Router 4
- Vue I18n 11
- Vuestic UI 1.10
- Tailwind CSS 3

## Changelog

### 2026-12-08 — Minimal admin starter

- Reduced the application to the shared admin layout and a placeholder Dashboard.
- Removed demo routes and features, including authentication, users, preferences,
  and settings, along with their pages, components, sample data, stores, and
  translations.
- Removed unused demo dependencies and Storybook configuration.
- Updated Vue and its related libraries and build tooling.
- Migrated Sass module imports from deprecated `@import` rules to `@use`.
- Updated ESLint and TypeScript lint tooling, moved the ESLint configuration to
  ESM flat config, and adjusted TypeScript module resolution for Vite.
- Updated dependencies to address npm audit findings.

## Contributing

The upstream Vuestic Admin project welcomes community contributions. See the
original [contributor list](https://github.com/epicmaxco/vuestic-admin/graphs/contributors),
[Vuestic UI contribution guide](https://ui.vuestic.dev/en/contribution/guide), and
[Vuestic UI issue tracker](https://github.com/epicmaxco/vuestic-ui/issues).

## License

This project is distributed under the [MIT License](./LICENSE). The original
Vuestic Admin project and Vuestic UI are credited to their respective authors
and contributors.
