# Asset policy and provenance

The demo artwork in `public/assets/` and `public/favicon.png` was created
specifically for VibeMoment on 2026-07-19 using OpenAI image generation
through Codex. The tool did not expose a model identifier. No external images
were used as generation references.

The repository maintainer contributes these generated files under the
[MIT License](LICENSE), to the extent copyright or related rights apply. No
attribution is required. This record does not make a warranty that generated
content is unique; contributors must still review new artwork for unwanted
logos, recognizable protected characters, or personal likenesses.

No real-person reference was supplied, so no model release applies. The human
figure is intended to be fictional and non-identifiable.

## Generation and processing record

Standalone images were generated from text only. Result images were composed
using only the project-generated Life photo and matching Persona portrait
listed in the **References** column.

| Runtime file                                    | Role                  | Generation record               | References                 |
| ----------------------------------------------- | --------------------- | ------------------------------- | -------------------------- |
| `public/assets/life-photo.webp`                 | Demo Life photo       | `call_Q0j5UaOqwlnQU0UJG0WscraJ` | None                       |
| `public/assets/persona-fox.webp`                | Fox Persona           | `call_s0ILEpHOkaEcYx86fRNjORgH` | None                       |
| `public/assets/persona-dragon.webp`             | Dragon Persona        | `call_O5v4ucMIpLipMB8DSnsv2zme` | None                       |
| `public/assets/persona-sheep.webp`              | Sheep Persona         | `call_2c3Dbfu3hRcakMjj6X1sqedg` | None                       |
| `public/assets/persona-duck.webp`               | Duck Persona          | `call_dRtdkBQIzjPKPfyMpvEVuutZ` | None                       |
| `public/assets/persona-robot.webp`              | Robot Persona         | `call_MJ7jFldFpU6jAQKeKBUXjUHM` | None                       |
| `public/assets/result-with-fox-landscape.webp`  | Landscape fox result  | `call_BKkWOk5XJLRQJMze9zO1evHO` | Life photo + Fox Persona   |
| `public/assets/result-with-fox-square.webp`     | Square fox result     | `call_npk0nUEqJSLqKDVVoTZS5m2H` | Life photo + Fox Persona   |
| `public/assets/result-with-sheep-portrait.webp` | Portrait sheep result | `call_SZFm7sL2CnpwC2iT5suTkyey` | Life photo + Sheep Persona |
| `public/assets/result-with-robot-square.webp`   | Square robot result   | `call_TBC0NS9H4AKXPuA91jr6FSJl` | Life photo + Robot Persona |
| `public/favicon.png`                            | Fox browser icon      | `call_4xI6hrjjnKxhymB5ZYs73Dc1` | None                       |

- **Reviewer:** Codex project agent
- **Review date:** 2026-07-19
- **Review scope:** generation-record completeness, reference-chain
  consistency, file format and dimensions, and visual checks for obvious
  logos, readable third-party text, recognizable protected characters, and
  intended real-person likenesses. This is a provenance and visual review, not
  legal advice.

The generated PNG masters were resized, metadata-stripped, and converted to
WebP with ImageMagick for the runtime bundle. The favicon was exported as an
opaque 64 × 64 PNG. The published WebP dimensions are:

- Life photo and landscape result: 1200 × 900
- Persona portraits: 720 × 720
- Square results: 1000 × 1000
- Portrait result: 900 × 1200

## Prompt briefs

All briefs included: entirely original artwork; no logos, brands, readable
text, watermark, recognizable protected characters, celebrities, or
identifiable real people.

### Life photo

Polished storybook-editorial painting of a quiet independent record shop with
wooden vinyl bins, plants, abstract framed art, and warm window light. One
fictional adult in side profile, dark hair loosely tied back and wearing a
cream cable-knit sweater, browses records in a 4:3 composition.

### Persona portraits

Each Persona is a centered full-body square studio portrait on a warm neutral
background with soft contact shadow:

- **Fox:** small amber fox-like companion, cream muzzle and chest, blue ribbon,
  cream-tipped tail, kind curious expression.
- **Dragon:** small powder-blue dragon-like companion, cream belly, tiny horns
  and folded wings, gentle expression.
- **Sheep:** cloud-like sheep companion, soft ivory curls, charcoal ears and
  tiny legs, calm expression.
- **Duck:** small butter-yellow duck companion, apricot bill and feet, muted
  navy neck scarf, cheerful calm expression.
- **Robot:** compact rounded companion robot, matte ivory shell, deep-navy face
  display, two cyan oval eyes, pale-blue chest light.

### Result compositions

Use the Life photo as the authoritative edit target. Preserve the same
fictional person, face, profile pose, tied-back hair, cream sweater, browsing
action, record shop, window lighting, painterly texture, and camera feel.
Insert exactly one referenced Persona beside the person with matched scale,
perspective, reflected light, grounding, and contact shadow. Reframe only as
needed for the requested 4:3, 1:1, or 3:4 output.

### Favicon

Simplified centered portrait of the original amber fox's head with cream
muzzle, navy details, and a small blue-ribbon glimpse on an opaque pale
sky-blue background, composed for legibility at 64 pixels.

## Adding or replacing an asset

Every image contribution must include:

```text
File:
Creator or provider:
Creation/acquisition date:
Source or generation record:
License or contribution terms:
Required attribution:
AI-assisted: yes/no
Model and version, if exposed:
Prompt:
Reference inputs and their provenance:
Consent/release status, when relevant:
Reviewer:
Review date:
```

Do not add an asset copied from search results, social media, an inspiration
board, or an unknown AI output history. Prefer project-created artwork with a
complete prompt and reference chain.
