# Security policy

## Supported versions

VibeMoment is currently a frontend-only preview. Security fixes are applied to
the latest `0.1.x` preview release and the default development branch.

| Version         | Supported |
| --------------- | --------- |
| `0.1.x-preview` | Yes       |
| Older snapshots | No        |

## Reporting a vulnerability

Please do not publish exploitable details in a public issue.

Use GitHub's
[private vulnerability-reporting form](https://github.com/Zaisland/VibeMoment/security/advisories/new)
to contact the maintainers. If the private form is unavailable, open a minimal
public issue asking a maintainer to establish a private channel; do not include
the vulnerability details in that issue.

Include:

- A concise description of the issue and impact
- Affected version, route, and browser
- Reproduction steps or a minimal proof of concept
- Any known mitigations
- Whether the issue has been disclosed elsewhere

Maintainers will acknowledge reports on a best-effort basis, assess severity,
coordinate a fix, and credit reporters when requested and appropriate. This
preview project does not provide a formal response-time SLA or bug bounty.

## Current security boundary

`v0.1.0-preview`:

- Does not connect to AI providers
- Does not have a backend, account system, or database
- Does not persist uploaded images
- Does not require secrets or environment variables
- Uses mocked provider statuses and pre-rendered result images

Future integrations must keep provider credentials server-side. Never add a
secret to source control or expose it through a `VITE_*` variable, because
Vite client variables are included in the browser bundle.

Dependency and browser-security issues are in scope. Asset provenance or
licensing concerns should be reported as regular project issues unless they
also create a security risk.
