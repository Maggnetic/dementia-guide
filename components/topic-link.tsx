import Link from "next/link";

/** One line of the contents list. The whole line can be pressed. */
export function TopicLink(props: {
  href: string;
  title: string;
  description?: string;
}) {
  return (
    <Link href={props.href} className="topic-link">
      <span className="topic-title">{props.title}</span>
      {props.description && <span>{props.description}</span>}
    </Link>
  );
}
