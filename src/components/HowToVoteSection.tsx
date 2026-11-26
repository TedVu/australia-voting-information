import type { ReactNode } from 'react';
import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { PracticeBallot } from './PracticeBallot';
import { Section } from './Section';

/** One step of voting, numbered in a ballot box. `wide` lets the body use the full width. */
function Step({ n, id, title, wide = false, children }: { n: number; id: string; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <li className={wide ? 'rail step step--wide' : 'rail step'}>
      <div className="rail__head step__head">
        <span className="step__box" aria-hidden="true">
          <span className="pencil">{n}</span>
        </span>
        <h3 id={id}>{title}</h3>
      </div>
      <div className="rail__body">{children}</div>
    </li>
  );
}

export function HowToVoteSection() {
  const { ui, voting, sourceLabels } = useContent();
  const t = ui.voting;
  return (
    <Section id="how-to-vote">
      <ol className="steps">
        <Step n={1} id="enrol-title" title={t.enrolTitle}>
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
        </Step>

        <Step n={2} id="ways-title" title={t.waysTitle}>
          <ul className="ways">
            {voting.waysToVote.map((way) => (
              <li key={way.title}>
                <h4>{way.title}</h4>
                <p>{way.detail}</p>
                <p className="cite">
                  <SourceLink id={way.source}>{ui.sourceLink(sourceLabels[way.source])}</SourceLink>
                </p>
              </li>
            ))}
          </ul>
        </Step>

        <Step n={3} id="bring-title" title={t.bringTitle}>
          <ul className="values">
            {voting.whatToBring.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <SourceList ids={voting.whatToBring.sources} />
        </Step>

        <Step n={4} id="practice-title" title={t.practiceTitle} wide>
          <PracticeBallot />
        </Step>
      </ol>
    </Section>
  );
}
