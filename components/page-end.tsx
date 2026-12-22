import Link from "next/link";
import { PrintButton } from "@/components/print-button";
import { TopicLink } from "@/components/topic-link";
import { getPage } from "@/lib/content";
import { lastUpdated, topicSlugs } from "@/lib/site";

/** The same way onwards at the bottom of every page. */
export function PageEnd({ slug }: { slug: string }) {
  const index = (topicSlugs as readonly string[]).indexOf(slug);
  const nextSlug = index >= 0 ? topicSlugs[index + 1] : undefined;
  const next = nextSlug && getPage(nextSlug);

  return (
    <div className="page-end">
      <nav aria-label="Where to go next">
        {next && (
          <>
            <h2 className="section-title">Next topic</h2>
            <div className="topic-list">
              <TopicLink
                href={`/${next.slug}`}
                title={next.title}
                description={next.description}
              />
            </div>
          </>
        )}
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="button button-main">
            See all topics
          </Link>
          <a href="#main" className="button">
            Back to the top
          </a>
          <PrintButton />
        </div>
      </nav>
      <p>
        This guide was last updated in {lastUpdated}. Details change, so please
        check before relying on them.
      </p>
    </div>
  );
}
