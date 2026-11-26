import type { CSSProperties } from 'react';
import { JURISDICTIONS, type IsoDate } from '../content/dates';
import { HOUSE_CANDIDATES } from '../content/practiceBallot';
import { relativeWhen } from '../dates/format';
import { isUpcoming, orderByTiming, viewTiming } from '../dates/timing';
import { useContent } from '../useContent';

/** The preferences written on the hero ballot, one per candidate. Box 1 is written first. */
const HERO_MARKS = [2, 4, 1, 5, 3] as const;

/** A House of Representatives ballot paper with every box numbered, as an illustration. */
function HeroBallot() {
  const { ui } = useContent();
  return (
    <div className="hero-ballot" role="img" aria-label={ui.hero.ballotLabel(HOUSE_CANDIDATES.length)}>
      <p className="hero-ballot__title">{ui.voting.houseBallotTitle}</p>
      <p className="hero-ballot__instruction">{ui.voting.houseInstruction(HOUSE_CANDIDATES.length)}</p>
      <ol className="hero-ballot__list">
        {HOUSE_CANDIDATES.map((c, i) => (
          <li key={c.name} className="hero-ballot__row">
            <span className="hero-ballot__box">
              <span className="pencil" style={{ '--order': HERO_MARKS[i] } as CSSProperties}>
                {HERO_MARKS[i]}
              </span>
            </span>
            <span className="candidate">
              <span className="candidate__name">{c.name}</span>
              <span className="candidate__party">{c.party}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero({ today }: { today: IsoDate }) {
  const content = useContent();
  const { hero } = content.ui;
  const next = orderByTiming(Object.values(JURISDICTIONS), today)[0];
  const view = next ? viewTiming(next.timing, today) : undefined;

  return (
    <div className="hero" id="top">
      <div className="container hero__grid">
        <h1 className="hero__title">{hero.title}</h1>
        <p className="hero__lede">{hero.lede}</p>
        <HeroBallot />
        {next && view && isUpcoming(view) && (
          <p className="hero__next">
            <a href="#dates">{hero.nextElection(content.jurisdictions[next.id].election, relativeWhen(content, view))}</a>
          </p>
        )}
        <div className="hero__notes">
          <p>{hero.nonPartisan}</p>
          <p className="note">{hero.notAffiliated}</p>
        </div>
      </div>
    </div>
  );
}
