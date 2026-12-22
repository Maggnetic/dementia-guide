import type { Metadata } from "next";
import { PageEnd } from "@/components/page-end";
import { PageHeading } from "@/components/page-heading";
import { TopicLink } from "@/components/topic-link";
import { getPage } from "@/lib/content";
import { areas } from "@/lib/groups";

const page = getPage("groups");

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function GroupsPage() {
  return (
    <>
      <PageHeading title={page.title} description={page.description} />
      <h2 className="section-title">Where do you live?</h2>
      <ul role="list" className="topic-list">
        {areas.map((area) => (
          <li key={area.slug}>
            <TopicLink
              href={`/groups/${area.slug}`}
              title={area.name}
              description={area.covers}
            />
          </li>
        ))}
      </ul>
      <PageEnd slug="groups" />
    </>
  );
}
