import { useId, useState, type CSSProperties } from 'react';
import { ISSUE_ORDER, type IssueId } from '../content/issues';
import { PARTIES, PARTY_ORDER, type PartyId } from '../content/parties';
import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { Section } from './Section';
import { Tabs } from './Tabs';

const accent = (party: PartyId) => ({ '--party': PARTIES[party].colour }) as CSSProperties;

function PartyCard({ id }: { id: PartyId }) {
  const content = useContent();
  const text = content.parties[id];
  const data = PARTIES[id];
  const t = content.ui.parties;
  return (
    <article className="card party-card" style={accent(id)} aria-labelledby={`party-${id}`}>
      <header className="party-card__header">
        <span className="party-swatch" aria-hidden="true" />
        <div>
          <h3 id={`party-${id}`}>{text.name}</h3>
          <p className="meta">{t.founded(data.founded)}</p>
        </div>
      </header>
      <p>{text.summary}</p>
      <h4>{t.values}</h4>
      <ul className="values">
        {text.coreValues.map((v) => (
          <li key={v}>{v}</li>
        ))}
      </ul>
      <p className="party-card__links">
        <SourceLink id={data.website}>{t.website}</SourceLink>
        <SourceLink id={data.policyPage}>{t.policies}</SourceLink>
      </p>
      <SourceList ids={[data.valuesSource]} />
    </article>
  );
}

function StanceCard({ party, issue }: { party: PartyId; issue: IssueId }) {
  const content = useContent();
  const stance = content.stances[party][issue];
  return (
    <article className="stance" style={accent(party)}>
      <h4 className="stance__title">
        <span className="party-swatch" aria-hidden="true" />
        {content.parties[party].shortName}
      </h4>
      <p>{stance.summary}</p>
      <p className="stance__source">
        <SourceLink id={stance.source}>{content.ui.sourceLink(content.sourceLabels[stance.source])}</SourceLink>
      </p>
    </article>
  );
}

function IssueCompare() {
  const content = useContent();
  const [issue, setIssue] = useState<IssueId>(ISSUE_ORDER[0]);
  const name = useId();
  return (
    <>
      <fieldset className="chips">
        <legend>{content.ui.parties.issuePicker}</legend>
        {ISSUE_ORDER.map((id) => (
          <label key={id} className="chip">
            <input type="radio" name={name} value={id} checked={issue === id} onChange={() => setIssue(id)} />
            <span>{content.issues[id].label}</span>
          </label>
        ))}
      </fieldset>
      <p className="compare__issue-description">{content.issues[issue].description}</p>
      <div className="stance-grid" aria-live="polite">
        {PARTY_ORDER.map((party) => (
          <StanceCard key={party} party={party} issue={issue} />
        ))}
      </div>
    </>
  );
}

function PartySelect({ slot, value, onChange }: { slot: 1 | 2; value: PartyId; onChange: (id: PartyId) => void }) {
  const content = useContent();
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{content.ui.parties.partyPicker(slot)}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as PartyId)}>
        {PARTY_ORDER.map((party) => (
          <option key={party} value={party}>
            {content.parties[party].name}
          </option>
        ))}
      </select>
    </div>
  );
}

function PairCompare() {
  const content = useContent();
  const [pair, setPair] = useState<[PartyId, PartyId]>([PARTY_ORDER[0], PARTY_ORDER[1]]);
  return (
    <>
      <div className="pair-pickers">
        <PartySelect slot={1} value={pair[0]} onChange={(id) => setPair([id, pair[1]])} />
        <PartySelect slot={2} value={pair[1]} onChange={(id) => setPair([pair[0], id])} />
      </div>
      <div className="pair-table">
        <div className="pair-row pair-row--head" aria-hidden="true">
          {pair.map((party, i) => (
            <div key={`${party}-${i}`} className="pair-head" style={accent(party)}>
              <span className="party-swatch" />
              {content.parties[party].shortName}
            </div>
          ))}
        </div>
        {ISSUE_ORDER.map((issue) => (
          <section key={issue} className="pair-issue" aria-labelledby={`pair-${issue}`}>
            <h4 id={`pair-${issue}`} className="pair-issue__title">
              {content.issues[issue].label}
            </h4>
            <div className="pair-row">
              {pair.map((party, i) => (
                <div key={`${party}-${i}`} className="pair-cell" style={accent(party)}>
                  <p className="pair-cell__party">{content.parties[party].shortName}</p>
                  <p>{content.stances[party][issue].summary}</p>
                  <p className="stance__source">
                    <SourceLink id={content.stances[party][issue].source}>
                      {content.ui.sourceLink(content.sourceLabels[content.stances[party][issue].source])}
                    </SourceLink>
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

type Mode = 'issue' | 'pair';

export function PartiesSection() {
  const content = useContent();
  const t = content.ui.parties;
  const [mode, setMode] = useState<Mode>('issue');
  return (
    <Section id="parties">
      <p className="note">{t.orderNote}</p>
      <div className="party-grid">
        {PARTY_ORDER.map((id) => (
          <PartyCard key={id} id={id} />
        ))}
        <article className="card party-card party-card--neutral" aria-labelledby="party-independents">
          <h3 id="party-independents">{content.independents.title}</h3>
          {content.independents.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="values">
            {content.independents.examples.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <SourceList ids={content.independents.sources} />
        </article>
      </div>
      <p className="note">
        {t.currentMembers} <SourceLink id="aphMembers" />
      </p>

      <div className="compare card">
        <h3>{t.compareTitle}</h3>
        <p>{t.compareIntro}</p>
        <p className="framing">
          <strong>{t.stancesFraming}.</strong> {t.stancesNote}
        </p>
        <Tabs
          label={t.modeLabel}
          tabs={[
            { id: 'issue', label: t.modeByIssue },
            { id: 'pair', label: t.modeTwoParties },
          ]}
          selected={mode}
          onSelect={setMode}
        >
          {mode === 'issue' ? <IssueCompare /> : <PairCompare />}
        </Tabs>
      </div>
    </Section>
  );
}
