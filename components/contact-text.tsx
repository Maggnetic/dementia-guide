import { splitContacts } from "@/lib/phone";

export function ContactText({ children }: { children: string }) {
  return splitContacts(children).map((part) =>
    part.href ? (
      <a key={part.text} href={part.href}>
        {part.text}
      </a>
    ) : (
      part.text
    ),
  );
}
