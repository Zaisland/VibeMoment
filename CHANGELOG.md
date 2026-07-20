# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project follows [Semantic Versioning](https://semver.org/) for public
preview releases.

## [Unreleased]

### Changed

- Standardized local development and continuous integration on pnpm 10
- Linked the canonical public repository throughout the project
- Clarified which bundled Persona and output-size combinations are available
  in the frontend-only preview

### Added

- Product Home page explaining the Life photo + Persona workflow
- Fixed Examples page with three curated recipes
- Responsive Create experience with Life photo replacement and Persona upload
- Landscape, portrait, and square output frames
- Simulated generation progress and completed-result experience
- Shared Generation Details dialog with structured inputs, scene plan, image
  request, and output metadata
- Open-source project documentation and repository hygiene files

### Security

- Added pull-request dependency review and recurring full-lockfile OSV scans
- Documented that client-side provider credentials are unsupported
- Documented image provenance and redistribution verification requirements
- Replaced unknown-provenance demo media with documented project-generated
  artwork

### Known limitations

- AI generation and provider connections are mocked.
- Demo results are bundled, pre-rendered artwork.
- User state and uploads are not persisted.
