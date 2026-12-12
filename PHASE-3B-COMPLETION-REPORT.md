# WES India Phase 3B Completion Report

Last updated: 2026-12-09

## Implementation summary

- Replaced extraction placeholders for recovered original `<img>` assets with local `/media/original/...` URLs.
- Recovered responsive `srcset` variants and article listing thumbnails.
- Added responsive embedded iframe, Vimeo, Canva, Google Slides and presentation support.
- Preserved local PDF and other WordPress document links when the source file was recovered.
- Added the recovered WES logo to the shared header.
- Added lazy loading for article thumbnails and extracted below-the-fold images.
- Added responsive image, gallery, video and embed CSS.

## A. Images

- Original WordPress image/document URLs identified: 6,518 unique `src`, `href` and `srcset` references.
- Asset files recovered locally: 3,750.
- Asset files still missing locally: 2,768.
- Local recovered media size: approximately 625 MB.
- Direct extraction media candidates from `src`/`href` only: 1,428.
- Remaining unresolved items include WordPress variants that the source host did not return successfully and assets whose original URL is absent from the saved extraction.

Homepage hero backgrounds remain subject to the existing source-record limitation: five slide labels exist, but only some exact background URLs are available in the saved extraction. The existing contextual homepage treatment remains intact.

## B. Videos

- Embedded media instances found in saved extraction records: 10 iframe/video/embed locations.
- Embedded sources include Vimeo, Canva, Google Slides/embedded presentations and WES presentation embeds.
- The renderer now uses responsive 16:9 embeds and preserves embedded titles where available.
- Original uploaded `.mp4` instances were not found in the saved HTML records.
- External videos must depend on the third-party host remaining available; unavailable sources are not substituted.

## C. Logos

- WES logo reference identified in page 3437 as `WES logo`.
- WES logo variant recovered locally and added to the shared header.
- No verified separate partner, school or programme logo assets were identified beyond the WES logo in the saved extraction.
- Partner, school and programme logos not found in the saved source records remain missing rather than being recreated.

## D. Documents

- Document links identified in the extraction: 14 PDF/document occurrences across the CLAS, governance and result pages.
- Recovered and mapped PDFs include the CLAS English booklet and local governance source variants.
- The governance financial report `WES-FR-FY-21-22.pdf` was not present in the downloaded 3,750-file set and remains missing.
- Documents are not linked as placeholders: a link is mapped locally only when the corresponding file is present.

## E. Other website elements

- WordPress gallery markup is preserved and CSS controls responsive image layout.
- Article listing pages now use recovered article thumbnails where the original first image is available.
- Embedded presentations and videos use responsive containers.
- Shared header, footer, dropdown navigation and mobile navigation remain intact.
- No artificial galleries, stock photography, AI-generated media or fictional documents were introduced.

## F. Page-by-page verification

The 53 public page routes and 500 extracted post routes remain backed by the extraction records. Core HTTP route checks passed for:

- `/who-we-are`
- `/clas-computer-literacy-at-school`
- `/mentorship`
- `/dhanpuri-public-school`
- `/impact`
- `/governance-reports`
- `/blog`
- `/contact`
- `/contribute`
- `/volunteer`
- `/privacy`
- `/terms`

`/projects` redirects through the Next.js canonical route configuration; no existing content was removed.

## G. Technical verification

- ESLint: passed with no errors or warnings after final image-component changes.
- Production build: passed.
- Static generation: 720 routes/pages generated as reported by the Next.js build.
- Core route verification: passed for the listed public routes.
- Recovered representative assets:
  - WES logo: recovered.
  - CLAS English PDF: recovered.
  - WES FY 2021-22 PDF: missing from the source recovery set.
- Browser console and visual browser testing were not available from a shared browser session. Source, route and asset checks were performed locally instead.
- The original live WordPress server was not used to fabricate missing assets.

## Remaining missing items

1. 2,768 of 6,518 recorded responsive/direct WordPress media references were not recovered locally.
2. Exact hero background URLs are incomplete for homepage slide backgrounds in the saved extraction.
3. Verified partner, school and programme logos not present in the extraction remain missing.
4. Several governance/document references are missing or pending recovery.
5. One WordPress page record (the prior manually identified incomplete record) remains subject to manual review.
6. External embed availability depends on Vimeo, Canva, Google and other third-party hosts.
