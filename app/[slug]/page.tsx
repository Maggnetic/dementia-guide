import type { Metadata } from "next";
import { FirstStepsList } from "@/components/first-steps-list";
import { PageEnd } from "@/components/page-end";
import { Prose } from "@/components/prose";
import { SignHeading } from "@/components/sign";
import { contentSlugs, getPage, getSections } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return contentSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { title, description } = getPage((await params).slug);
  return { title, description };
}

export default async function TopicPage({ params }: PageProps<"/[slug]">) {
  const page = getPage((await params).slug);
  const sections = getSections(page.body);

  return (
    <article>
      <SignHeading
        icon={page.icon}
        title={page.title}
        description={page.description}
      />
      {page.slug === "first-steps" ? (
        <FirstStepsList />
      ) : (
        sections.length > 1 && (
          <nav aria-labelledby="on-this-page" className="on-this-page">
            <h2 id="on-this-page" className="font-bold">
              On this page
            </h2>
            <ul role="list">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.text}</a>
                </li>
              ))}
            </ul>
          </nav>
        )
      )}
      <Prose>{page.body}</Prose>
      <PageEnd slug={page.slug} />
    </article>
  );
}
