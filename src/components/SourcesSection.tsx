import { resolveSource } from '../content';
import { SOURCE_GROUP_ORDER, SOURCES, type SourceId } from '../content/sources';
import { useContent } from '../useContent';
import { SourceLink } from './Links';
import { Section } from './Section';

const ids = Object.keys(SOURCES) as SourceId[];

export function SourcesSection() {
  const content = useContent();
  const { ui } = content;
  return (
    <Section id="sources">
      <div className="sources-grid">
        {SOURCE_GROUP_ORDER.map((group) => (
          <section key={group} aria-labelledby={`sources-${group}`}>
            <h3 id={`sources-${group}`}>{ui.sourcesSection.groups[group]}</h3>
            <ul className="sources">
              {ids
                .filter((id) => SOURCES[id].group === group)
                .map((id) => (
                  <li key={id}>
                    <SourceLink id={id} />
                    <span className="sources__host">{new URL(resolveSource(content, id).url).hostname.replace(/^www\./, '')}</span>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
