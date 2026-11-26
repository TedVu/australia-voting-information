import { PARLIAMENT } from '../content/parliament';
import { useContent } from '../useContent';
import { SourceList } from './Links';
import { Section } from './Section';

const COLUMNS = 25;
const CELL = 16;
const SIZE = 12;

/** One square per House seat, with the smallest majority filled in. */
function MajorityFigure() {
  const { ui } = useContent();
  const { houseSeats, houseMajority } = PARLIAMENT;
  const rows = Math.ceil(houseSeats / COLUMNS);
  return (
    <figure className="seats">
      <svg aria-hidden="true" viewBox={`0 0 ${COLUMNS * CELL - (CELL - SIZE)} ${rows * CELL - (CELL - SIZE)}`}>
        {Array.from({ length: houseSeats }, (_, i) => (
          <rect
            key={i}
            className={i < houseMajority ? 'seats__seat seats__seat--majority' : 'seats__seat'}
            x={(i % COLUMNS) * CELL + 0.5}
            y={Math.floor(i / COLUMNS) * CELL + 0.5}
            width={SIZE - 1}
            height={SIZE - 1}
          />
        ))}
      </svg>
      <figcaption>{ui.majorityFigure(houseMajority, houseSeats)}</figcaption>
    </figure>
  );
}

export function SystemSection() {
  const { system } = useContent();
  return (
    <Section id="system">
      {system.topics.map((topic) => (
        <article key={topic.id} className="rail topic" aria-labelledby={`topic-${topic.id}`}>
          <div className="rail__head">
            <h3 id={`topic-${topic.id}`}>{topic.title}</h3>
            {topic.facts && (
              <dl className="facts">
                {topic.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="rail__body">
            {topic.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {topic.id === 'government' && <MajorityFigure />}
            <SourceList ids={topic.sources} />
          </div>
        </article>
      ))}
    </Section>
  );
}
