import { JURISDICTIONS, type IsoDate } from '../content/dates';
import { relativeWhen } from '../dates/format';
import { isUpcoming, orderByTiming, viewTiming } from '../dates/timing';
import { useContent } from '../useContent';

export function Hero({ today }: { today: IsoDate }) {
  const content = useContent();
  const { hero } = content.ui;
  const next = orderByTiming(Object.values(JURISDICTIONS), today)[0];
  const view = next ? viewTiming(next.timing, today) : undefined;

  return (
    <div className="hero" id="top">
      <div className="container">
        <p className="hero__eyebrow">{hero.eyebrow}</p>
        <h1 className="hero__title">{hero.title}</h1>
        <p className="hero__lede">{hero.lede}</p>
        <div className="hero__notes">
          <p className="hero__note">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
              <path d="M12 2l8 3v6c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V5l8-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{hero.nonPartisan}</span>
          </p>
          <p className="hero__note hero__note--muted">{hero.notAffiliated}</p>
        </div>
        {next && view && isUpcoming(view) && (
          <a className="hero__next" href="#dates">
            {hero.nextElection(content.jurisdictions[next.id].election, relativeWhen(content, view))}
          </a>
        )}
      </div>
    </div>
  );
}
