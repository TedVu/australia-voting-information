import type { ReactNode } from 'react';
import { resolveSource } from '../content';
import type { SourceId } from '../content/sources';
import { useContent } from '../useContent';

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const { ui } = useContent();
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="visually-hidden"> {ui.opensInNewTab}</span>
    </a>
  );
}

export function SourceLink({ id, children }: { id: SourceId; children?: ReactNode }) {
  const content = useContent();
  const source = resolveSource(content, id);
  return <ExternalLink href={source.url}>{children ?? source.label}</ExternalLink>;
}

/** A compact "Sources" line for a block of text. */
export function SourceList({ ids }: { ids: readonly SourceId[] }) {
  const { ui } = useContent();
  return (
    <ul className="source-list" aria-label={ui.sourcesLabel}>
      {ids.map((id) => (
        <li key={id}>
          <SourceLink id={id} />
        </li>
      ))}
    </ul>
  );
}
