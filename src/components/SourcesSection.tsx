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
      {SOURCE_GROUP_ORDER.map((group) => (
        <section key={group} className="rail" aria-labelledby={`sources-${group}`}>
          <div className="rail__head">
            <h3 id={`sources-${group}`}>{ui.sourcesSection.groups[group]}</h3>
          </div>
          <ul className="rail__body sources">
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
    </Section>
  );
}
