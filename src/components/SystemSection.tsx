import { useContent } from '../useContent';
import { SourceList } from './Links';
import { Section } from './Section';

export function SystemSection() {
  const { system } = useContent();
  return (
    <Section id="system">
      <div className="topic-grid">
        {system.topics.map((topic) => (
          <article key={topic.id} className="card topic" aria-labelledby={`topic-${topic.id}`}>
            <h3 id={`topic-${topic.id}`}>{topic.title}</h3>
            {topic.facts && (
              <dl className="facts">
                {topic.facts.map((fact) => (
                  <div key={fact.label} className="facts__item">
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {topic.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <SourceList ids={topic.sources} />
          </article>
        ))}
      </div>
    </Section>
  );
}
