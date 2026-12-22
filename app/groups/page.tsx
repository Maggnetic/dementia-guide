import type { Metadata } from "next";
import Link from "next/link";
import { PageEnd } from "@/components/page-end";
import { SignHeading } from "@/components/sign";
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
      <SignHeading icon={page.icon} title={page.title} />
      <p className="lead">{page.description}</p>
      <h2 className="section-title">Where do you live?</h2>
      <ul role="list" className="area-list">
        {areas.map((area) => (
          <li key={area.slug}>
            <Link href={`/groups/${area.slug}`} className="area-link">
              <span className="text-xl font-bold underline">{area.name}</span>
              {area.covers && <span>{area.covers}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <PageEnd slug="groups" />
    </>
  );
}
