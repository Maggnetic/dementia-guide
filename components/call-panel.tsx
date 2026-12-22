import type { PhoneEntry } from "@/lib/site";
import { telHref } from "@/lib/phone";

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
      <p className="my-2">
        <a href={telHref(entry.number)} className="call-number">
          <span className="sr-only">Ring {entry.name} on </span>
          {entry.number}
        </a>
      </p>
      {entry.hours && (
        <ul role="list">
          {entry.hours.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
