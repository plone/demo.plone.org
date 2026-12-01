# Plone Aurora demo site (plone-aurora-demo)

A new add-on for Plone Aurora, demonstrating how to create a Volto add-on and integrate it into the demo.plone.org site.

[![npm](https://img.shields.io/npm/v/plone-aurora-demo)](https://www.npmjs.com/package/plone-aurora-demo)
[![](https://img.shields.io/badge/-Storybook-ff4785?logo=Storybook&logoColor=white&style=flat-square)](https://collective.github.io/plone-aurora-demo/)
[![Code analysis checks](https://github.com/collective/plone-aurora-demo/actions/workflows/code.yml/badge.svg)](https://github.com/collective/plone-aurora-demo/actions/workflows/code.yml)
[![Unit tests](https://github.com/collective/plone-aurora-demo/actions/workflows/unit.yml/badge.svg)](https://github.com/collective/plone-aurora-demo/actions/workflows/unit.yml)

## Features

<!-- List your awesome features here -->

## Installation

Add `plone-aurora-demo` to the dependencies of your Plone Aurora app:

```shell
pnpm add plone-aurora-demo
```

Then add it to the add-ons in the app's `registry.config.ts`:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('plone-aurora-demo');

export { addons };
```

## Test installation

Visit http://localhost:3000/ in a browser, login, and check the awesome new features.


## Development

This repository is a Plone Aurora app that installs the add-on from `packages/plone-aurora-demo`.
It's a standard React Router app: `app/`, `react-router.config.ts` and `vite.config.ts` come with `@plone/aurora`, from npm.
The add-on and the app take their dependency versions from the pnpm catalog of `@plone/aurora`, with `catalog:`.
The version of `@plone/aurora` is in the `configDependencies` of `pnpm-workspace.yaml`, and `.pnpmfile.cjs` loads its catalog.
To upgrade Plone Aurora, run `pnpm add --config @plone/aurora@<version>`, then `make install`.


### Pre-requisites

-   [Node.js](https://6.docs.plone.org/install/create-project.html#node-js)
-   [Make](https://6.docs.plone.org/install/create-project.html#make)
-   [Docker](https://6.docs.plone.org/install/create-project.html#docker)

Install and enable the latest Corepack. Corepack will resolve the pnpm version
pinned by this repository's `packageManager` field.

```shell
npm install --global corepack@latest
corepack enable
```


### Regenerate from the Cookieplone scaffold

This project keeps its Cookieplone answers in `.cookieplone.json`. To apply the latest Aurora add-on scaffold, run this from the project directory:

```shell
uvx cookieplone -f --answers-file .cookieplone.json
```

### Make convenience commands

Run `make help` to list the available commands.

```text
help                             Show this help
install                          Installs the add-on in a development environment
core                             Check out Plone Aurora in core/, and develop against it instead of the released packages
build-core                       Build the packages of the Plone Aurora checkout in core/
remove-core                      Remove the core/ checkout, and use the released packages again
start                            Starts Plone Aurora in development mode, reloading the add-on on changes
build                            Build a production bundle for distribution of the project with the add-on
typecheck                        Check the types of the app and the add-on
i18n                             Sync i18n
ci-i18n                          Check if i18n is not synced
format                           Format codebase
lint                             Lint, or catch and remove problems, in code base
release                          Release the add-on on npmjs.org
release-dry-run                  Dry-run the release of the add-on on npmjs.org
test                             Run unit tests
ci-test                          Run unit tests in CI
backend-docker-start             Starts a Docker-based backend for development
storybook-start                  Start Storybook server on port 6006
storybook-build                  Build Storybook
acceptance-frontend-dev-start    Start acceptance frontend in development mode
acceptance-frontend-prod-start   Start acceptance frontend in production mode
acceptance-backend-start         Start backend acceptance server
ci-acceptance-backend-start      Start backend acceptance server in headless mode for CI
install-acceptance               Install the Playwright browsers used by the acceptance tests
acceptance-test                  Start the acceptance tests in interactive (UI) mode
ci-acceptance-test               Run the acceptance tests in headless mode for CI
build-image                      Build Docker Image
```

### Development environment set up

Install package requirements.

```shell
make install
```

### Start developing

Start the backend.

```shell
make backend-docker-start
```

In a separate terminal session, start the frontend.

```shell
make start
```

### Develop against an unreleased Plone Aurora

The app installs the released Plone Aurora packages from npm.
To develop against a branch of Plone Aurora that isn't released yet, check it out in `core/`.

```shell
make core
```

It clones the `main` branch of Plone Aurora in `core/`, links every `@plone/*` package to the one in `core/packages`, and builds them.
Choose another branch, or your fork, with `CORE_BRANCH` and `CORE_REPOSITORY`.

```shell
make core CORE_BRANCH=my-feature CORE_REPOSITORY=git@github.com:me/aurora.git
```

`make start` then uses the source of the checkout, and reloads when you change it.
After you pull changes in `core/`, run `make install build-core`.

`pnpm-lock.yaml` doesn't change while `core/` exists, so you can't commit the checkout's versions by mistake.
`.pnpmfile.cjs` does the linking, and only when `core/` exists.
CI and the Docker image use the released packages: a frozen install refuses the checkout, and `.dockerignore` leaves it out.

To use the released packages again, remove the checkout.

```shell
make remove-core
```

### Lint code

Run ESlint, Prettier, and Stylelint in analyze mode.

```shell
make lint
```

### Format code

Run ESlint, Prettier, and Stylelint in fix mode.

```shell
make format
```

### i18n

Extract the i18n messages to locales.

```shell
make i18n
```

### Unit tests

Run unit tests.

```shell
make test
```

### Run acceptance tests

Run each of these steps in separate terminal sessions.

In the first session, start the frontend in development mode.

```shell
make acceptance-frontend-dev-start
```

In the second session, start the backend acceptance server.

```shell
make acceptance-backend-start
```

The first time, install the Playwright browser:

```shell
make install-acceptance
```

In the third session, start the acceptance test runner (Playwright UI).

```shell
make acceptance-test
```

## License

The project is licensed under the MIT license.

## Credits and Acknowledgements 🙏

Crafted with care by **Generated using [Cookieplone (2.0.0)](https://github.com/plone/cookieplone) and [cookieplone-templates (b043518)](https://github.com/plone/cookieplone-templates/commit/b04351899ba5de14714b724d40e4a2e8f4765bc7) on 2026-12-01 14:08:07.090592**. A special thanks to all contributors and supporters!
