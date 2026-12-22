const phonePattern = /\b0(?:\d{2} \d{4} \d{4}|\d{3} \d{3} \d{4}|\d{4} \d{6})\b/;
const emailPattern = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/;
const linkable = new RegExp(
  `(${phonePattern.source}|${emailPattern.source})`,
  "g",
);

export function telHref(number: string) {
  const digits = number.replace(/\s/g, "");
  return `tel:${digits.startsWith("0") ? `+44${digits.slice(1)}` : digits}`;
}

export type TextPart = { text: string; href?: string };

/** Splits text so every UK phone number and email address becomes a link. */
export function splitContacts(text: string): TextPart[] {
  return text
    .split(linkable)
    .filter((part) => part !== "")
    .map((part) => {
      if (new RegExp(`^${phonePattern.source}$`).test(part)) {
        return { text: part, href: telHref(part) };
      }
      if (new RegExp(`^${emailPattern.source}$`).test(part)) {
        return { text: part, href: `mailto:${part}` };
      }
      return { text: part };
    });
}
