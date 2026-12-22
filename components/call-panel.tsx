import { PhoneIcon } from "@heroicons/react/24/solid";
import type { PhoneEntry } from "@/lib/site";
import { telHref } from "@/lib/phone";

function keepTimesTogether(line: string) {
  return line.replace(/(\S+) to (\S+)$/, "$1\u00a0to\u00a0$2");
}

export function CallPanel({
  entry,
  heading: Heading = "h2",
}: {
  entry: PhoneEntry;
  heading?: "h2" | "h3";
}) {
  return (
    <section className="call-panel">
      <Heading className="call-name">{entry.name}</Heading>
      <p>{entry.what}</p>
      <p className="my-3">
        <a href={telHref(entry.number)} className="call-number">
          <PhoneIcon aria-hidden="true" className="call-icon" />
          <span className="sr-only">Ring {entry.name} on </span>
          {entry.number}
        </a>
      </p>
      {entry.hours && (
        <ul role="list">
          {entry.hours.map((line) => (
            <li key={line}>{keepTimesTogether(line)}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
