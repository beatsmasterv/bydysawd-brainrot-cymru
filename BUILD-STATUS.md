# Bydysawd Website — Build Status & Launch Checklist

**Working branch:** `website/launch-preparation-2026-12-05`  
**Working area:** Repository root on the launch-preparation branch  
**Pull request:** [#2 — Prepare Bydysawd redesign for GitHub Pages launch](https://github.com/beatsmasterv/bydysawd-brainrot-cymru/pull/2)  
**Status:** Launch preparation — review and testing in progress  
**Live-site rule:** The pull request is still a draft. The `main` branch and existing live website have not been changed. Do not merge or publish until the creator explicitly approves.

## Confirmed brand architecture

- **Vizard Comms** — the creative studio behind the intellectual property.
- **Bydysawd** — the master universe and overarching brand.
- **Bydysawd Cymru** — the first regional world.
- **Bydysawd Brainrot Cymru** — the legacy project identity and origin of the universe.
- **Bydysawd Cymru – The First Collection** — the first commercial collection.
- **Y Nos Hiraf** — the first major flagship storyline.

## Site structure prepared

- `index.html` — Bydysawd master landing page.
- `bydysawd-cymru/index.html` — first-world overview.
- `the-first-collection/index.html` — collection landing page.
- `characters/index.html` and 39 individual character pages.
- `y-nos-hiraf/index.html` — story hub.
- `y-nos-hiraf/chapter-1/index.html` and `chapter-2/index.html` — current chapter pages.
- `radio-annwn/index.html` — podcast destination.
- `vizard-comms/index.html` — studio destination.
- `assets/css/design-system.css` — shared visual system and styling.
- `assets/characters/` and `assets/images/` — approved character and website artwork.

## Visual direction

Retain the established dark, cinematic fantasy atmosphere and restrained neon palette. The design should feel distinctive, premium and readable rather than cluttered. The homepage uses a full-width panoramic image with a separate brand/navigation area and concise overlaid introduction.

## Content and canon rules

1. The Master Character Roster controls approved character identities, card numbers and pronunciations.
2. The Master Origin Canon controls locked foundational origins and continuity.
3. Explicit creator decisions take precedence.
4. Individual approved profiles provide the current expanded character detail.
5. Website copy must not turn rumours, legacy wording or unresolved mysteries into established fact.
6. Approved artwork is to be reused and optimised for the web, not regenerated or redesigned without separate creator approval.
7. Keep the five-chapter Y Nos Hiraf arc and its established ending intact.
8. There are **six formal factions**. Yr Unfactioned is a classification/status outside formal allegiance, not a seventh faction.
9. Card 040 remains an unresolved mystery and must not be publicly revealed as a named character or profile.

## Build and quality checklist

### Structure and assets
- [x] Prepared the redesign at repository root on a separate launch-preparation branch.
- [x] Preserved the previous root homepage at `legacy-live/index.html`.
- [x] Confirmed the homepage references `assets/images/bydysawd-cymru-banner-alt.jpg`, which is present in the branch.
- [x] Confirmed the shared stylesheet is linked from the homepage.
- [x] Confirmed 39 individual character profile pages and the character archive are present.
- [x] Corrected the character archive to show six formal factions and describe Yr Unfactioned separately.
- [x] Removed the public Card 040 placeholder from the character archive to preserve the mystery.
- [ ] Complete a systematic link and asset-path sweep across every HTML page.
- [ ] Check consistent navigation, footer and page titles across all pages.
- [ ] Confirm the Bydysawd → Bydysawd Cymru → First Collection hierarchy is immediately clear.

### Content and canon
- [ ] Complete a canon-by-canon review of all character profiles and public copy.
- [ ] Review Bydysawd Cymru world history and terminology.
- [ ] Check Y Nos Hiraf chapter pages against approved story canon and latest production handovers.
- [ ] Keep unresolved character and story details out of definitive public copy.

### Experience and technical checks
- [ ] Test mobile layout and navigation.
- [ ] Test desktop layout at common screen sizes.
- [ ] Accessibility: semantic headings, contrast, keyboard navigation, descriptive image alt text and skip links.
- [ ] Performance: image dimensions, file sizes, loading behaviour and font usage.
- [ ] SEO: unique titles/descriptions, canonical URLs, Open Graph and social-sharing previews.
- [ ] Browser and device checks.
- [ ] Final broken-link and missing-asset sweep.

### Publishing and launch gate
- [ ] Confirm GitHub Pages deployment configuration and publishing source.
- [ ] Confirm custom domain `bydysawd.cymru` configuration, DNS and HTTPS.
- [ ] Creator review of the complete preview.
- [ ] Back up the current live site before any publishing change.
- [ ] Merge/publish only after explicit creator approval.
- [ ] Verify the live domain, redirects, HTTPS and all key pages after launch.

## Work completed during launch preparation

- Copied the approved redesign preview into the repository root on a separate launch-preparation branch.
- Preserved the previous root homepage in `legacy-live/`.
- Opened draft pull request #2 against `main`; it has not been merged.
- Confirmed the new homepage's hero image and stylesheet references match files present in the branch.
- Corrected the character archive's faction count and removed the Card 040 placeholder.

## Immediate next actions

1. Complete the systematic internal-link and image-path audit across the site.
2. Review all page-level canon, metadata and accessibility.
3. Check GitHub Pages and custom-domain configuration before any launch decision.
