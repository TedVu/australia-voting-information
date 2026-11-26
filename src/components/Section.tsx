import type { ReactNode } from 'react';
import type { SectionId } from '../content/types';
import { useContent } from '../useContent';

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const { ui } = useContent();
  const { title, intro } = ui.sections[id];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <div className="container">
        <header className="section__header">
          <h2 id={`${id}-title`}>{title}</h2>
          <p className="section__intro">{intro}</p>
        </header>
        {children}
      </div>
    </section>
  );
}
