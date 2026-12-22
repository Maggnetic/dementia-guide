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
- The yellow sign pressed on the home page is the same sign at the top of the
  page it leads to.
- No tables: they do not fit phones or large text. Use short lists.
- Keep to Robert's own wording. The guide lists things he has found useful: never
  say a group, service or website is trusted, checked or the best unless he does.
- Say "ring", not "contact". Start links with what they do.
- Sizes are in `rem`, so the text size buttons scale the whole page.
- Colour contrast meets WCAG AAA. `pnpm test:e2e` checks every page, at the
  normal and largest text size, on a desktop and on a 320px phone.

## Commands

```bash
pnpm install
pnpm dev
pnpm lint && pnpm typecheck && pnpm format:check
pnpm build && pnpm test:e2e   # tests run against the build
```

This repository is public. Never commit keys or passwords: gitleaks scans every
commit where it is installed, and CI scans the whole history.
