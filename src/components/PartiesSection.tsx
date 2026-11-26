import { useId, useState, type CSSProperties } from 'react';
import { ISSUE_ORDER, type IssueId } from '../content/issues';
import { PARTIES, PARTY_ORDER, type PartyId } from '../content/parties';
import { useContent } from '../useContent';
import { SourceLink, SourceList } from './Links';
import { Section } from './Section';
import { Tabs } from './Tabs';

/** A small square in the party's colour. The name beside it always identifies the party. */
function Swatch({ party }: { party: PartyId }) {
  return <span className="party-swatch" style={{ '--party': PARTIES[party].colour } as CSSProperties} aria-hidden="true" />;
}

function PartyName({ party }: { party: PartyId }) {
  const content = useContent();
  return (
    <span className="party-name">
      <Swatch party={party} />
      {content.parties[party].shortName}
    </span>
  );
}

function PartyEntry({ id }: { id: PartyId }) {
  const content = useContent();
  const text = content.parties[id];
  const data = PARTIES[id];
  const t = content.ui.parties;
  return (
    <article className="rail party" aria-labelledby={`party-${id}`}>
      <div className="rail__head">
        <h3 id={`party-${id}`} className="party__name">
          <Swatch party={id} />
          {text.name}
        </h3>
        <p className="meta">{t.founded(data.founded)}</p>
        <p className="party__links">
          <SourceLink id={data.website}>{t.website}</SourceLink>
          <SourceLink id={data.policyPage}>{t.policies}</SourceLink>
        </p>
      </div>
      <div className="rail__body">
        <p>{text.summary}</p>
        <h4>{t.values}</h4>
        <ul className="values">
          {text.coreValues.map((v) => (
            <li key={v}>{v}</li>
          ))}
        </ul>
        <SourceList ids={[data.valuesSource]} />
      </div>
    </article>
  );
}

/** One party's stated position on one issue, with its source. */
function StanceCell({ party, issue, labelled = false }: { party: PartyId; issue: IssueId; labelled?: boolean }) {
  const content = useContent();
  const stance = content.stances[party][issue];
  return (
    <td>
      {labelled && (
        <p className="compare-table__party">
          <PartyName party={party} />
        </p>
      )}
      <p>{stance.summary}</p>
      <p className="cite">
        <SourceLink id={stance.source}>{content.ui.sourceLink(content.sourceLabels[stance.source])}</SourceLink>
      </p>
    </td>
  );
}

function IssueCompare() {
  const content = useContent();
  const t = content.ui.parties;
  const [issue, setIssue] = useState<IssueId>(ISSUE_ORDER[0]);
  const name = useId();
  return (
    <>
      <fieldset className="choices">
        <legend>{t.issuePicker}</legend>
        {ISSUE_ORDER.map((id) => (
          <label key={id} className="choice">
            <input type="radio" name={name} value={id} checked={issue === id} onChange={() => setIssue(id)} />
            <span>{content.issues[id].label}</span>
          </label>
        ))}
      </fieldset>
      <p className="compare__issue-description">{content.issues[issue].description}</p>
      <div aria-live="polite">
        <table className="compare-table compare-table--issue">
          <caption className="visually-hidden">{content.issues[issue].label}</caption>
          <thead>
            <tr>
              <th scope="col">{t.partyColumn}</th>
              <th scope="col">{t.stanceColumn}</th>
            </tr>
          </thead>
          <tbody>
            {PARTY_ORDER.map((party) => (
              <tr key={party}>
                <th scope="row">
                  <PartyName party={party} />
                </th>
                <StanceCell party={party} issue={issue} />
              </tr>
            ))}
          </tbody>
        </table>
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
      <table className="compare-table compare-table--pair">
        <thead>
          <tr>
            <th scope="col">{content.ui.parties.issuePicker}</th>
            {pair.map((party, i) => (
              <th key={`${party}-${i}`} scope="col">
                <PartyName party={party} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ISSUE_ORDER.map((issue) => (
            <tr key={issue}>
              <th scope="row">{content.issues[issue].label}</th>
              {pair.map((party, i) => (
                <StanceCell key={`${party}-${i}`} party={party} issue={issue} labelled />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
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
      {PARTY_ORDER.map((id) => (
        <PartyEntry key={id} id={id} />
      ))}
      <article className="rail party" aria-labelledby="party-independents">
        <div className="rail__head">
          <h3 id="party-independents">{content.independents.title}</h3>
        </div>
        <div className="rail__body">
          {content.independents.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul className="values">
            {content.independents.examples.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
          <SourceList ids={content.independents.sources} />
        </div>
      </article>
      <p className="note">
        {t.currentMembers} <SourceLink id="aphMembers" />
      </p>

      <div className="compare">
        <h3>{t.compareTitle}</h3>
        <p>{t.compareIntro}</p>
        <p>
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
