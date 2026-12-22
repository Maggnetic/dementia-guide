import { CallPanel } from "@/components/call-panel";
import { SignLink } from "@/components/sign";
import { getPage } from "@/lib/content";
import { keyPhones, topicSlugs } from "@/lib/site";

export default function HomePage() {
  const [first, ...topics] = topicSlugs.map(getPage);

  return (
    <>
      <h1 className="home-title">
        Support for people living with dementia and their carers in Warwickshire
      </h1>

      <section aria-labelledby="start" className="mt-8">
        <h2 id="start" className="section-title">
          Just had a diagnosis? Start here
        </h2>
        <SignLink
          href={`/${first.slug}`}
          icon={first.icon}
          title={first.title}
          description={first.description}
        />
      </section>

      <section aria-labelledby="talk" className="mt-12">
        <h2 id="talk" className="section-title">
          Want to talk to someone?
        </h2>
        <div className="sign-grid">
          {keyPhones.map((entry) => (
            <CallPanel key={entry.number} entry={entry} heading="h3" />
          ))}
        </div>
      </section>

      <section aria-labelledby="topics" className="mt-12">
        <h2 id="topics" className="section-title">
          Choose a topic
        </h2>
        <ul role="list" className="sign-grid">
          {topics.map((topic) => (
            <li key={topic.slug} className="grid grid-cols-1">
              <SignLink
                href={`/${topic.slug}`}
                icon={topic.icon}
                title={topic.title}
                description={topic.description}
              />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
