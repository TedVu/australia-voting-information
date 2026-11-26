import { locales, type LocaleId } from '../content';
import { SECTION_ORDER } from '../sections';
import { useContent } from '../useContent';

const LOCALE_IDS = Object.keys(locales) as LocaleId[];

/** Toggle buttons, one per locale, each named in its own language. */
function LanguageSwitcher({ locale, onChange }: { locale: LocaleId; onChange: (id: LocaleId) => void }) {
  const { ui } = useContent();
  return (
    <div className="lang-switch" role="group" aria-label={ui.languageLabel}>
      {LOCALE_IDS.map((id) => (
        <button
          key={id}
          type="button"
          className="lang-switch__option"
          lang={locales[id].locale}
          aria-pressed={id === locale}
          onClick={() => onChange(id)}
        >
          {locales[id].languageName}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader({ locale, onLocaleChange }: { locale: LocaleId; onLocaleChange: (id: LocaleId) => void }) {
  const { ui } = useContent();
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent}
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="site-header__brand" href="#top">
            <svg aria-hidden="true" viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="7" fill="currentColor" />
              <path d="M9 16.5l4.5 4.5L23 11" fill="none" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{ui.siteName}</span>
          </a>
          <nav aria-label={ui.navLabel} className="site-nav">
            <ul>
              {SECTION_ORDER.map((id) => (
                <li key={id}>
                  <a href={`#${id}`}>{ui.nav[id]}</a>
                </li>
              ))}
            </ul>
          </nav>
          <LanguageSwitcher locale={locale} onChange={onLocaleChange} />
        </div>
      </header>
    </>
  );
}
