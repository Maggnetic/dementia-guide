import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { getPage } from "@/lib/content";
import { lastUpdated, topicSlugs } from "@/lib/site";

/** The same way onwards at the bottom of every page. */
export function PageEnd({ slug }: { slug: string }) {
  const index = (topicSlugs as readonly string[]).indexOf(slug);
  const nextSlug = index >= 0 ? topicSlugs[index + 1] : undefined;
  const next = nextSlug && getPage(nextSlug);

  return (
    <div className="page-end">
      <p>
        This guide was last updated in {lastUpdated}. Details change, so please
        check before relying on them.
      </p>
      <nav aria-label="Where to go next" className="flex flex-wrap gap-4">
        {next && (
          <Link href={`/${next.slug}`} className="button button-main">
            Next: {next.title}
          </Link>
        )}
        <Link href="/" className="button">
          See all topics
        </Link>
        <PrintButton />
      </nav>
    </div>
  );
}
