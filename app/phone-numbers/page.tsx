import type { Metadata } from "next";
import { CallPanel } from "@/components/call-panel";
import { PageEnd } from "@/components/page-end";
import { SignHeading } from "@/components/sign";
import { telHref } from "@/lib/phone";
import { keyPhones, otherPhones } from "@/lib/site";

export const metadata: Metadata = {
  title: "Phone numbers",
  description: "The main numbers in this guide, on one page you can print.",
};

export default function PhoneNumbersPage() {
  return (
    <>
      <SignHeading icon="phone" title="Phone numbers" />
      <p className="lead">
        In an emergency, ring <a href="tel:999">999</a>.
      </p>
      <h2 className="section-title">Keep these two by the phone</h2>
      <div className="sign-grid">
        {keyPhones.map((entry) => (
          <CallPanel key={entry.number} entry={entry} heading="h3" />
        ))}
      </div>
      <h2 className="section-title mt-12">Other useful numbers</h2>
      <ul role="list" className="phone-list">
        {otherPhones.map((entry) => (
          <li key={entry.name}>
            <div>
              <h3 className="text-lg font-bold">{entry.name}</h3>
              <p>{entry.what}</p>
            </div>
            <a href={telHref(entry.number)} className="text-xl font-bold">
              <span className="sr-only">Ring {entry.name} on </span>
              {entry.number}
            </a>
          </li>
        ))}
      </ul>
      <PageEnd slug="phone-numbers" />
    </>
  );
}
