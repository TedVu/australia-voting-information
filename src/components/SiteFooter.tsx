import { CONTENT_AS_OF } from '../content/dates';
import { OFFICIAL_INFO } from '../content/links';
import { formatDate } from '../dates/format';
import { useContent } from '../useContent';
import { SourceLink } from './Links';

export function SiteFooter() {
  const content = useContent();
  const t = content.ui.footer;
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="site-footer__official">
          {t.checkAec} <SourceLink id={OFFICIAL_INFO} />
        </p>
        <p>{t.asOf(formatDate(content, CONTENT_AS_OF))}</p>
        <p className="meta">{t.nonPartisan}</p>
      </div>
    </footer>
  );
}
