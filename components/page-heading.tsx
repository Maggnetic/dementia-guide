import Link from "next/link";

type Crumb = { href: string; title: string };

/** The pages above this one, then the page's title. The same at the top of every page. */
export function PageHeading({
  title,
  description,
  parents = [],
}: {
  title: string;
  description?: string;
  parents?: Crumb[];
}) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol role="list">
          {[{ href: "/", title: "Home" }, ...parents].map((crumb) => (
            <li key={crumb.href}>
              <Link href={crumb.href}>{crumb.title}</Link>
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="page-title">{title}</h1>
      {description && <p className="lead">{description}</p>}
    </>
  );
}
