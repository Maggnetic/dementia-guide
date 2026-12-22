# Dementia guide

A website for people living with dementia, and their carers, in Warwickshire.
The guide was compiled by Robert Maggs.

## Changing the words

Each topic is a plain text file in `content/`. Edit the file and the page
changes. Phone numbers and email addresses become links by themselves.

| To change                                        | Edit                 |
| ------------------------------------------------ | -------------------- |
| A topic page                                     | `content/<topic>.md` |
| Local groups                                     | `lib/groups.ts`      |
| The site name, key phone numbers, "updated" date | `lib/site.ts`        |

The site asks search engines to stay away until `allowSearchEngines` in
`lib/site.ts` is set to `true`.

## Rules for every page

The readers are mostly older, and some have dementia.

- Everything is at most two presses from the home page. No menus that hide.
- Every page says where you are: a Home tab, a trail of links above the title,
  and the same way onwards at the bottom.
- One plain layout, top to bottom. No pictures or symbols that need working out,
  no moving parts, no pop-ups.
- Links are underlined, and change colour once visited. Nothing else is
  underlined.
- Avoid blue for links and buttons: older eyes find it harder to pick out.
- The font must have a plain 0, and a 1, l and I that all look different.
- No tables: they do not fit phones or large text. Use short lists.
- Keep to Robert's own wording. The guide lists things he has found useful: never
  say a group, service or website is trusted, checked or the best unless he does.
- Say "ring", not "contact". Start links with what they do.
- Sizes are in `rem`, so the text size buttons scale the whole page.
- Colour contrast meets WCAG AAA, and anything to press is at least 44px each way.
  The browser checks below test both on every page.

These follow published advice for
[people affected by dementia](https://www.alzheimers.org.uk/blog/how-design-website-someone-affected-dementia)
([AbilityNet](https://abilitynet.org.uk/factsheets/designing-dementia) goes
further) and for
[older adults](https://www.nngroup.com/articles/usability-seniors-improvements/).

## Commands

```bash
pnpm install
pnpm dev
pnpm lint && pnpm typecheck && pnpm format:check
pnpm build && pnpm test:e2e --project=chrome   # tests run against the build
```

## Checks

| When                          | What runs                            | Where                            |
| ----------------------------- | ------------------------------------ | -------------------------------- |
| Every push to a pull request  | Secret scan, lint, types, formatting | `.github/workflows/ci.yml`       |
| Vercel finishes a preview     | Every page, on every device below    | `.github/workflows/browsers.yml` |
| Vercel finishes the live site | The same, on the live site           | `.github/workflows/browsers.yml` |
| Actions > Browsers > Run      | The same, on the live site           | `.github/workflows/browsers.yml` |

- Phones: iPhone, the smallest iPhone (320px wide) and an Android phone.
- Tablets: iPad upright and sideways, and an Android tablet.
- Computers: Chrome, Edge, Firefox and Safari.

Vercel builds the site, so GitHub never does. The results appear on the pull
request as "Browsers". A failure keeps a report with screenshots for a week.

The iPhone, iPad and Safari checks use WebKit, the engine inside Safari, on a
Mac. The Android checks use Chrome's engine at that device's size. They catch
most problems, but they are not the devices themselves.

Previews are private. Vercel lets this repository's checks in through Deployment
Protection > Trusted Sources in the Vercel project, so there is no password to
keep.

This repository is public. Never commit keys or passwords: gitleaks scans every
commit where it is installed, and CI scans the whole history.
