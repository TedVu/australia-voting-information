import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { PracticeBallot } from './PracticeBallot';
import { Section } from './Section';

export function HowToVoteSection() {
  const { ui, voting, sourceLabels } = useContent();
  const t = ui.voting;
  return (
    <Section id="how-to-vote">
      <div className="vote-grid">
        <article className="card card--accent" aria-labelledby="enrol-title">
          <h3 id="enrol-title">{t.enrolTitle}</h3>
          {voting.enrolment.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="button-row">
            <SourceLink id="aecCheckEnrolment">
              <span className="button">{t.checkEnrolment}</span>
            </SourceLink>
            <SourceLink id="aecEnrol">
              <span className="button button--quiet">{t.enrol}</span>
            </SourceLink>
          </p>
          <SourceList ids={voting.enrolment.sources} />
        </article>

        <article className="card" aria-labelledby="ways-title">
          <h3 id="ways-title">{t.waysTitle}</h3>
          <ol className="ways">
            {voting.waysToVote.map((way) => (
              <li key={way.title}>
                <h4>{way.title}</h4>
                <p>{way.detail}</p>
                <p className="stance__source">
                  <SourceLink id={way.source}>{ui.sourceLink(sourceLabels[way.source])}</SourceLink>
                </p>
              </li>
            ))}
          </ol>
        </article>

        <article className="card" aria-labelledby="bring-title">
          <h3 id="bring-title">{t.bringTitle}</h3>
          <ul className="values">
            {voting.whatToBring.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <SourceList ids={voting.whatToBring.sources} />
        </article>
      </div>
      <PracticeBallot />
    </Section>
  );
}
