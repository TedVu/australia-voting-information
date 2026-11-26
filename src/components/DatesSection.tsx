import { JURISDICTIONS, type JurisdictionData } from '../content/dates';
import { formatDate, headlineDate, relativeWhen } from '../dates/format';
import { isUpcoming, orderByTiming, viewTiming } from '../dates/timing';
import type { IsoDate } from '../content/dates';
import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { Section } from './Section';

function TimelineItem({ jurisdiction, today }: { jurisdiction: JurisdictionData; today: IsoDate }) {
  const content = useContent();
  const text = content.jurisdictions[jurisdiction.id];
  const view = viewTiming(jurisdiction.timing, today);
  return (
    <li className="timeline__item">
      <p className="timeline__when">
        <span className="timeline__date">{headlineDate(content, view)}</span>
        <span className="timeline__relative">{relativeWhen(content, view)}</span>
      </p>
      <div>
        <h4 className="timeline__election">{text.election}</h4>
        <p className="timeline__place">{text.name}</p>
        <p className="timeline__rule">{text.rule}</p>
        <p className="cite">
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
      <p className="timeline__now">
        <span className="timeline__now-date">{formatDate(content, today)}</span>
        <strong>{t.todayMarker}</strong>
      </p>
      <ol className="timeline">
        {upcoming.map((j) => (
          <TimelineItem key={j.id} jurisdiction={j} today={today} />
        ))}
      </ol>
      {past.length > 0 && (
        <>
          <h3 className="group-title">{t.past}</h3>
          <ol className="timeline timeline--past">
            {past.map((j) => (
              <TimelineItem key={j.id} jurisdiction={j} today={today} />
            ))}
          </ol>
        </>
      )}
      <div className="process">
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
