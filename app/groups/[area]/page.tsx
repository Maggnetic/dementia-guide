import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactText } from "@/components/contact-text";
import { PageEnd } from "@/components/page-end";
import { Prose } from "@/components/prose";
import { SignHeading } from "@/components/sign";
import { areas } from "@/lib/groups";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((area) => ({ area: area.slug }));
}

function keepPostcodeTogether(address: string) {
  return address.replace(/ (\d[A-Z]{2})$/, "\u00a0$1");
}

async function getArea(params: PageProps<"/groups/[area]">["params"]) {
  const { area: slug } = await params;
  return areas.find((area) => area.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/groups/[area]">): Promise<Metadata> {
  const area = await getArea(params);
  return {
    title: `Local groups in ${area.name}`,
    description: `Dementia cafés, choirs, day clubs and carers’ groups in ${area.name}.`,
  };
}

export default async function AreaPage({
  params,
}: PageProps<"/groups/[area]">) {
  const area = await getArea(params);

  return (
    <>
      <p className="mb-4">
        <Link href="/groups" className="big-link">
          Back to all areas
        </Link>
      </p>
      <SignHeading icon="groups" title={`Local groups: ${area.name}`} />
      <p className="lead">
        {area.groups.length > 0 ? (
          <strong>
            Ring before your first visit. Times and places can change.
          </strong>
        ) : (
          `This guide does not list groups in ${area.name} yet. You can look for them on the council’s website.`
        )}
      </p>
      {area.intro && <p className="mb-6">{area.intro}</p>}

      {area.groups.map((group) => (
        <section key={group.name} className="group">
          <h2 className="text-xl font-bold">{group.name}</h2>
          <p>{group.what}</p>
          <dl>
            <dt>When</dt>
            <dd>{group.when}</dd>
            <dt>Where</dt>
            <dd>{keepPostcodeTogether(group.where)}</dd>
            {group.cost && (
              <>
                <dt>Cost</dt>
                <dd>{group.cost}</dd>
              </>
            )}
            <dt>Contact</dt>
            <dd>
              <ContactText>{group.contact}</ContactText>
            </dd>
          </dl>
          {group.url && (
            <p>
              <a href={group.url} className="big-link">
                {group.linkText ?? "More details on the council’s website"}
                <span className="sr-only">, {group.name}</span>
              </a>
            </p>
          )}
        </section>
      ))}

      {(area.directoryUrl || area.more) && (
        <section className="mt-10">
          <h2 className="section-title">
            {area.groups.length > 0 ? "More in this area" : "Find a group"}
          </h2>
          {area.more && <Prose>{area.more}</Prose>}
          {area.directoryUrl && (
            <p className="mt-4">
              <a href={area.directoryUrl} className="big-link">
                See groups in this area on the council’s website
              </a>
            </p>
          )}
        </section>
      )}
      <PageEnd slug="groups" />
    </>
  );
}
