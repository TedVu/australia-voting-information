import { JURISDICTIONS, type JurisdictionData } from '../content/dates';
import { headlineDate, relativeWhen } from '../dates/format';
import { isUpcoming, orderByTiming, viewTiming } from '../dates/timing';
import type { IsoDate } from '../content/dates';
import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { Section } from './Section';

function DateCard({ jurisdiction, today }: { jurisdiction: JurisdictionData; today: IsoDate }) {
  const content = useContent();
  const text = content.jurisdictions[jurisdiction.id];
  const view = viewTiming(jurisdiction.timing, today);
  const upcoming = isUpcoming(view);
  return (
    <li className={`date-card ${upcoming ? 'date-card--upcoming' : 'date-card--past'}`}>
      <div className="date-card__main">
        <p className="date-card__place">{text.name}</p>
        <h4 className="date-card__election">{text.election}</h4>
        <p className="date-card__date">{headlineDate(content, view)}</p>
        <p className="date-card__rule">{text.rule}</p>
      </div>
      <div className="date-card__side">
        <p className="badge">{relativeWhen(content, view)}</p>
        <p className="date-card__source">
          <SourceLink id={jurisdiction.source}>{content.sourceLabels[jurisdiction.source]}</SourceLink>
        </p>
      </div>
    </li>
  );
}

export function DatesSection({ today }: { today: IsoDate }) {
  const content = useContent();
  const t = content.ui.dates;
  const ordered = orderByTiming(Object.values(JURISDICTIONS), today);
  const upcoming = ordered.filter((j) => isUpcoming(viewTiming(j.timing, today)));
  const past = ordered.filter((j) => !isUpcoming(viewTiming(j.timing, today)));

  return (
    <Section id="dates">
      <h3 className="group-title">{t.upcoming}</h3>
      <ol className="date-list">
        {upcoming.map((j) => (
          <DateCard key={j.id} jurisdiction={j} today={today} />
        ))}
      </ol>
      {past.length > 0 && (
        <>
          <h3 className="group-title">{t.past}</h3>
          <ol className="date-list">
            {past.map((j) => (
              <DateCard key={j.id} jurisdiction={j} today={today} />
            ))}
          </ol>
        </>
      )}
      <div className="card process">
        <h3>{t.processTitle}</h3>
        <p>{t.processIntro}</p>
        <ol className="process-steps">
          {content.federalProcess.steps.map((step) => (
            <li key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <SourceList ids={content.federalProcess.sources} />
      </div>
    </Section>
  );
}
