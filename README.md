# VibeMoment

> **Release status:** `v0.1.0-preview` — frontend-only interactive prototype.

[Repository](https://github.com/Zaisland/VibeMoment) ·
[Issues](https://github.com/Zaisland/VibeMoment/issues)

VibeMoment explores a simple idea: combine a **Life photo** with a
**Persona** to create a new shared moment. The current release focuses on the
product flow, responsive UI, accessibility, and reusable generation-detail
patterns.

> [!IMPORTANT]
> AI generation and provider connections are mocked in this preview. The app
> does not call an AI provider, upload files to a server, persist data, or
> produce new images at runtime. Generated results and model statuses are
> simulated with bundled demo assets.

## What is included

- A product Home page that explains the Life photo + Persona workflow
- Three fixed, curated examples that can be loaded into the editor
- A responsive creator with Life photo replacement and Persona selection
- Landscape, portrait, and square output previews
- A completed-result view with download and repeat-generation actions
- A shared Radix UI Generation Details dialog for examples and results
- Structured generation artifacts: inputs, scene plan, image request, and
  output metadata

Generation Details deliberately presents user-facing artifacts only. It does
not expose private model reasoning or chain-of-thought.

### Supported preview combinations

This frontend preview does not synthesize images at runtime. The Generate
action is available only when a bundled result exists for the selected Persona
and output size:

| Persona          | Landscape 4:3 | Portrait 3:4 | Square 1:1 |
| ---------------- | ------------- | ------------ | ---------- |
| Fox              | Supported     | —            | Supported  |
| Cloud            | —             | Supported    | —          |
| Robot            | —             | —            | Supported  |
| Dragon           | —             | —            | —          |
| Duck             | —             | —            | —          |
| Uploaded Persona | —             | —            | —          |

Dragon, Duck, and uploaded Personas can be selected to demonstrate the editor
interaction, but they do not have bundled generated results. Unsupported
combinations keep the Generate action disabled.

## Technology

- React 19
- TypeScript
- Vite
- Radix UI Primitives
- Tabler Icons
- Fontsource packages for Inter, Roboto Condensed, and Roboto Mono

## Run locally

### Prerequisites

- Node.js 22
- pnpm 10

The recommended Node version is recorded in `.nvmrc`.

```bash
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the local address printed by Vite, normally
`http://localhost:5173`.

No environment variables are required for this preview. The header links to
the canonical repository by default; forks can override it with
`VITE_GITHUB_URL`. See `.env.example` for details and for the policy that
future provider integrations must follow.

## Available scripts

```bash
pnpm dev          # Start the Vite development server
pnpm lint         # Lint source and test files with Biome
pnpm format:check # Check formatting with Prettier
pnpm typecheck    # Run TypeScript checks without emitting files
pnpm test         # Run unit tests with Vitest
pnpm test:e2e     # Run browser tests with Playwright
pnpm build        # Create a production build in dist/
pnpm preview      # Preview the production build locally
pnpm check        # Run the main lint, format, type, test, and build gates
```

## Application routes

| Route       | Purpose                                  |
| ----------- | ---------------------------------------- |
| `/`         | Product introduction                     |
| `/examples` | Three curated example recipes            |
| `/create`   | Interactive creator and generated result |

The app uses browser history for navigation. Static hosting must rewrite
unknown application paths to `index.html` so that direct visits to
`/examples` and `/create` work.

## Project structure

```text
.
├── public/assets/       # Runtime demo imagery; see ASSETS.md
├── src/
│   ├── components/      # React UI components
│   ├── lib/             # Shared utilities and unit tests
│   ├── App.tsx          # Navigation and prototype state
│   ├── data.ts          # Personas, examples, and mocked generation records
│   └── styles.css       # Responsive visual system
├── tests/e2e/           # Playwright browser tests
├── ASSETS.md            # Asset provenance and licensing status
└── THIRD_PARTY_NOTICES.md
```

## Prototype limitations

- Generation is a timed UI simulation backed by pre-rendered images.
- Provider connection indicators are not connected to real accounts.
- User uploads live only in browser memory and are lost on refresh.
- There is no authentication, database, storage service, moderation layer,
  billing, rate limiting, or server-side secret handling.
- Example recipes are intentionally fixed; there is no search or pagination.

Do not place API keys in this client. A real provider integration must use a
server-side adapter and keep credentials outside the browser bundle.

## Build and deploy

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm exec playwright install --with-deps chromium
pnpm test:e2e
```

On macOS and Windows, `pnpm exec playwright install chromium` is usually
sufficient. The `--with-deps` form also installs required system packages on
supported Linux environments.

If Chromium cannot be downloaded but Google Chrome is already installed,
run the browser suite with
`PLAYWRIGHT_USE_INSTALLED_CHROME=1 pnpm test:e2e`.

Deploy the generated `dist/` directory to a static host and configure the SPA
fallback described above. `dist/` is a build artifact and is intentionally
excluded from version control.

## Assets and licenses

Source code is available under the [MIT License](LICENSE).

The bundled demo artwork was generated specifically for this repository
without external reference images. Its generation briefs, reference chain,
and licensing disposition are recorded in [ASSETS.md](ASSETS.md). New or
replacement imagery must include the same provenance information.

Third-party software and font notices are documented in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Contributing

Contributions are welcome once you have read:

- [CONTRIBUTING.md](CONTRIBUTING.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- [SECURITY.md](SECURITY.md)

For release history, see [CHANGELOG.md](CHANGELOG.md).
