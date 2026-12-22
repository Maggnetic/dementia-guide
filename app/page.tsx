import Link from "next/link";
import { CallPanel } from "@/components/call-panel";
import { TopicLink } from "@/components/topic-link";
import { getPage } from "@/lib/content";
import { firstSteps, keyPhones, topicSlugs } from "@/lib/site";

export default function HomePage() {
  const [first, ...topics] = topicSlugs.map(getPage);

  return (
    <>
      <h1 className="page-title">
        Support for people living with dementia and their carers in Warwickshire
      </h1>

      <section aria-labelledby="start" className="start">
        <h2 id="start" className="section-title">
          Just had a diagnosis? Start here
        </h2>
        <p>{first.description}</p>
        <ol className="start-steps">
          {firstSteps.map((step) => (
            <li key={step.id}>{step.title}</li>
          ))}
        </ol>
        <Link href={`/${first.slug}`} className="button button-main">
          {first.title}
        </Link>
      </section>

      <section aria-labelledby="talk" className="mt-12">
        <h2 id="talk" className="section-title">
          Want to talk to someone?
        </h2>
        <div className="call-grid">
          {keyPhones.map((entry) => (
            <CallPanel key={entry.number} entry={entry} heading="h3" />
          ))}
        </div>
      </section>

      <section aria-labelledby="topics" className="mt-12">
        <h2 id="topics" className="section-title">
          Choose a topic
        </h2>
        <ul role="list" className="topic-list">
          {topics.map((topic) => (
            <li key={topic.slug}>
              <TopicLink
                href={`/${topic.slug}`}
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
