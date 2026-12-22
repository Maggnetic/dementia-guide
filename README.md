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
- Colour contrast meets WCAG AAA. `pnpm test:e2e` checks every page, at the
  normal and largest text size, on a desktop and on a 320px phone.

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
pnpm build && pnpm test:e2e   # tests run against the build
```

This repository is public. Never commit keys or passwords: gitleaks scans every
commit where it is installed, and CI scans the whole history.
