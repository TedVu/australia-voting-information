import { useId, useState } from 'react';
import { checkHouse, checkSenate, type FormalityFinding, type FormalityResult, type Marks } from '../ballot/formality';
import { describeFinding } from '../content';
import { BALLOT_SOURCES } from '../content/links';
import { HOUSE_CANDIDATES, SENATE_GROUPS } from '../content/practiceBallot';
import { useContent } from '../useContent';
import { SourceList } from './Links';
import { Tabs } from './Tabs';

const parseMark = (raw: string): number | null => {
  const digits = raw.replace(/\D/g, '').slice(0, 2);
  return digits === '' ? null : Number(digits);
};

const blank = (n: number): (number | null)[] => Array<null>(n).fill(null);

const BELOW_COUNT = SENATE_GROUPS.reduce((sum, g) => sum + g.candidates.length, 0);

function PreferenceBox({ label, value, onChange }: { label: string; value: number | null; onChange: (v: number | null) => void }) {
  return (
    <input
      className="pref-box"
      type="text"
      inputMode="numeric"
      autoComplete="off"
      maxLength={2}
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => onChange(parseMark(e.target.value))}
    />
  );
}

const STATUS_ICON = { 'meets-instructions': '✓', 'formal-by-savings': '!', informal: '✕' } as const;

function Feedback({ result }: { result: FormalityResult<FormalityFinding> }) {
  const content = useContent();
  const t = content.ui.voting;
  return (
    <div className={`feedback feedback--${result.status}`} role="status" aria-live="polite">
      <p className="feedback__label">{t.feedbackLabel}</p>
      <p className="feedback__status">
        <span className="feedback__icon" aria-hidden="true">
          {STATUS_ICON[result.status]}
        </span>
        {t.status[result.status]}
      </p>
      <p className="feedback__message">{describeFinding(content, result.finding)}</p>
    </div>
  );
}

function BallotActions({ onExample, onClear }: { onExample: () => void; onClear: () => void }) {
  const { ui } = useContent();
  return (
    <div className="ballot-actions">
      <button type="button" className="button" onClick={onExample}>
        {ui.voting.fillExample}
      </button>
      <button type="button" className="button button--quiet" onClick={onClear}>
        {ui.voting.clear}
      </button>
    </div>
  );
}

const replaceAt = (marks: Marks, index: number, value: number | null) => marks.map((m, i) => (i === index ? value : m));

function HouseBallot() {
  const { ui } = useContent();
  const [marks, setMarks] = useState<Marks>(blank(HOUSE_CANDIDATES.length));
  const titleId = useId();
  return (
    <div className="ballot-layout">
      <form className="ballot ballot--house" aria-labelledby={titleId} onSubmit={(e) => e.preventDefault()}>
        <h4 id={titleId} className="ballot__title">
          {ui.voting.houseBallotTitle}
        </h4>
        <p className="ballot__instruction">{ui.voting.houseInstruction(HOUSE_CANDIDATES.length)}</p>
        <ol className="house-list">
          {HOUSE_CANDIDATES.map((c, i) => (
            <li key={c.name} className="house-row">
              <PreferenceBox
                label={ui.voting.preferenceFor(c.name)}
                value={marks[i] ?? null}
                onChange={(v) => setMarks(replaceAt(marks, i, v))}
              />
              <span className="candidate">
                <span className="candidate__name">{c.name}</span>
                <span className="candidate__party">{c.party}</span>
              </span>
            </li>
          ))}
        </ol>
        <BallotActions
          onExample={() => setMarks([2, 4, 1, 5, 3])}
          onClear={() => setMarks(blank(HOUSE_CANDIDATES.length))}
        />
      </form>
      <Feedback result={checkHouse(marks)} />
    </div>
  );
}

function SenateBallot() {
  const { ui } = useContent();
  const t = ui.voting;
  const [above, setAbove] = useState<Marks>(blank(SENATE_GROUPS.length));
  const [below, setBelow] = useState<Marks>(blank(BELOW_COUNT));
  const titleId = useId();
  let offset = 0;
  const groupOffsets = SENATE_GROUPS.map((g) => {
    const start = offset;
    offset += g.candidates.length;
    return start;
  });

  return (
    <div className="ballot-layout">
      <form className="ballot ballot--senate" aria-labelledby={titleId} onSubmit={(e) => e.preventDefault()}>
        <h4 id={titleId} className="ballot__title">
          {t.senateBallotTitle}
        </h4>
        <fieldset className="senate-part">
          <legend>{t.aboveTheLine}</legend>
          <p className="ballot__instruction">{t.aboveInstruction}</p>
          <ul className="senate-grid">
            {SENATE_GROUPS.map((g, i) => (
              <li key={g.letter} className="senate-group senate-group--above">
                <span className="senate-group__letter">{t.group(g.letter)}</span>
                <PreferenceBox
                  label={t.preferenceFor(`${t.group(g.letter)}, ${g.party}`)}
                  value={above[i] ?? null}
                  onChange={(v) => setAbove(replaceAt(above, i, v))}
                />
                <span className="candidate__party">{g.party}</span>
              </li>
            ))}
          </ul>
        </fieldset>
        <div className="the-line" role="separator" />
        <fieldset className="senate-part">
          <legend>{t.belowTheLine}</legend>
          <p className="ballot__instruction">{t.belowInstruction}</p>
          <ul className="senate-grid">
            {SENATE_GROUPS.map((g, gi) => (
              <li key={g.letter} className="senate-group">
                <span className="senate-group__letter">{t.group(g.letter)}</span>
                <span className="candidate__party">{g.party}</span>
                <ul className="senate-candidates">
                  {g.candidates.map((name, ci) => {
                    const index = (groupOffsets[gi] ?? 0) + ci;
                    return (
                      <li key={name} className="house-row">
                        <PreferenceBox
                          label={t.preferenceFor(name)}
                          value={below[index] ?? null}
                          onChange={(v) => setBelow(replaceAt(below, index, v))}
                        />
                        <span className="candidate__name">{name}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ul>
        </fieldset>
        <BallotActions
          onExample={() => {
            setAbove([3, 1, 6, 2, 5, 4, null]);
            setBelow(blank(BELOW_COUNT));
          }}
          onClear={() => {
            setAbove(blank(SENATE_GROUPS.length));
            setBelow(blank(BELOW_COUNT));
          }}
        />
      </form>
      <Feedback result={checkSenate(above, below)} />
    </div>
  );
}

type Chamber = 'house' | 'senate';

export function PracticeBallot() {
  const { ui } = useContent();
  const t = ui.voting;
  const [chamber, setChamber] = useState<Chamber>('house');
  return (
    <div className="practice">
      <h3>{t.practiceTitle}</h3>
      <p>{t.practiceIntro}</p>
      <p className="note">{t.fictionalNote}</p>
      <Tabs
        label={t.practiceTitle}
        tabs={[
          { id: 'house', label: t.houseTab },
          { id: 'senate', label: t.senateTab },
        ]}
        selected={chamber}
        onSelect={setChamber}
      >
        {chamber === 'house' ? <HouseBallot /> : <SenateBallot />}
      </Tabs>
      <p className="practice__official">{t.officialPractice}:</p>
      <SourceList ids={BALLOT_SOURCES} />
    </div>
  );
}
