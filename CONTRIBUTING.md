# Contributing to VibeMoment

Thank you for helping improve VibeMoment. This repository currently represents
a `v0.1.0-preview` frontend-only interactive prototype; AI generation and
provider connections are mocked.

By participating, you agree to follow the
[Code of Conduct](CODE_OF_CONDUCT.md).

## Before you start

- Search existing issues and pull requests to avoid duplicate work.
- For a substantial feature or visual redesign, open a proposal before
  implementation.
- Do not add backend/provider behavior under the appearance of a working
  integration. Mocked behavior must remain visibly and accurately documented.
- Never commit credentials, personal data, or unlicensed media.

## Development setup

Prerequisites:

- Node.js 22 (`.nvmrc`)
- pnpm 10

```bash
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

No environment variables are required for the preview. The header uses the
canonical repository URL by default; forks can override it with
`VITE_GITHUB_URL`.

## Making changes

1. Create a focused branch from the current default branch.
2. Keep changes small enough to review.
3. Follow the existing React, TypeScript, Radix UI, and CSS patterns.
4. Preserve keyboard access, visible focus, semantic HTML, and responsive
   behavior.
5. Update documentation when behavior, routes, scripts, or limitations change.
6. Add an entry under `Unreleased` in `CHANGELOG.md` for user-visible changes.

The Creator is intentionally one-screen on common laptop viewports while
remaining naturally scrollable on mobile and unusually short screens. Preserve
output image ratios and ensure dialogs remain vertically centered with
internal scrolling when necessary.

## Quality checks

Run the checks available in the project before opening a pull request:

```bash
pnpm check
pnpm exec playwright install --with-deps chromium
pnpm test:e2e
```

On macOS and Windows, `pnpm exec playwright install chromium` is usually
sufficient. The `--with-deps` form also installs required system packages on
supported Linux environments.

When the Playwright browser download is unavailable and Google Chrome is
already installed, use
`PLAYWRIGHT_USE_INSTALLED_CHROME=1 pnpm test:e2e`.

Also manually verify:

- Home, Examples, and Create routes
- Direct navigation to `/examples` and `/create`
- Life photo replacement using mouse and keyboard
- Uploaded Persona insertion and selection
- All three output ratios
- Generation Details opened from both Examples and a completed result
- Dialog close via button, Escape, and backdrop, including focus restoration
- Desktop and mobile layouts
- Browser console contains no unexpected errors

## Asset contributions

Read [ASSETS.md](ASSETS.md) before adding or replacing imagery.

Every image contribution must include a verifiable creator/source, license,
attribution requirements, AI-generation details where applicable, and relevant
consent or releases. Maintainers cannot merge assets whose redistribution
rights are uncertain.

Do not commit generated QA screenshots, local caches, dependency directories,
or production builds.

## Pull request checklist

- [ ] The change has one clear purpose.
- [ ] Mocked behavior is not presented as a real provider integration.
- [ ] Type checking and production build pass.
- [ ] Relevant interaction and responsive states were tested.
- [ ] Accessible names, focus states, and keyboard behavior were checked.
- [ ] User-facing changes are documented in `CHANGELOG.md`.
- [ ] New assets include complete provenance and redistribution rights.
- [ ] No credentials, personal data, caches, or generated build files are
      included.

## Reporting security issues

Follow [SECURITY.md](SECURITY.md); do not disclose exploitable details in a
public issue.
