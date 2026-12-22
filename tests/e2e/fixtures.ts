import { expect, test as base } from "@playwright/test";
import { contentSlugs } from "../../lib/content";
import { areas } from "../../lib/groups";

export { expect };

export const paths = [
  "/",
  "/groups",
  "/phone-numbers",
  ...contentSlugs.map((slug) => `/${slug}`),
  ...areas.map((area) => `/groups/${area.slug}`),
];

let saved: { token: string; until: number } | undefined;

/**
 * Vercel's previews ask for a login. GitHub gives each job a pass that Vercel
 * accepts instead (Deployment Protection > Trusted Sources in the Vercel
 * project), so no password is stored anywhere. A pass lasts a few minutes, so
 * each test asks for a new one when the last is about to run out.
 */
async function previewHeaders(): Promise<Record<string, string>> {
  const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
  if (!process.env.PROTECTED_PREVIEW) return {};
  if (!url) throw new Error("This job needs the `id-token: write` permission");

  if (!saved || Date.now() > saved.until) {
    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}`,
      },
    });
    if (!response.ok) throw new Error(`No pass: HTTP ${response.status}`);
    const { value } = (await response.json()) as { value: string };
    const { exp } = JSON.parse(
      Buffer.from(value.split(".")[1], "base64url").toString(),
    ) as { exp: number };
    saved = { token: value, until: exp * 1000 - 90_000 };
  }
  return {
    "x-vercel-trusted-oidc-idp-token": saved.token,
    "x-vercel-skip-toolbar": "1", // Vercel's own toolbar is not on the live site
  };
}

/** Every test also fails if a page has an error or calls another website. */
export const test = base.extend<{ watchForTrouble: void }>({
  extraHTTPHeaders: async ({}, provide) => {
    await provide(await previewHeaders());
  },
  watchForTrouble: [
    async ({ context, baseURL }, provide) => {
      const trouble: string[] = [];
      const { origin } = new URL(baseURL!);

      // Blocked, not only noted, so that the pass never leaves the site.
      await context.route(
        (url) => url.protocol.startsWith("http") && url.origin !== origin,
        (route) => {
          trouble.push(`called another website: ${route.request().url()}`);
          return route.abort();
        },
      );
      context.on("weberror", (error) => {
        const { message } = error.error();
        // Next.js fetches linked pages early. Leaving first cancels the fetch,
        // which is harmless, but Safari's engine reports it as an error.
        if (/\?_rsc=\S+ due to access control checks\.$/.test(message)) return;
        trouble.push(`error on the page: ${message}`);
      });
      context.on("response", (response) => {
        if (response.status() >= 400)
          trouble.push(`HTTP ${response.status()}: ${response.url()}`);
      });

      await provide();
      expect(trouble).toEqual([]);
    },
    { auto: true },
  ],
});
