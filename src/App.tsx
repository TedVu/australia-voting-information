import { useEffect, useState } from 'react';
import { DatesSection } from './components/DatesSection';
import { Hero } from './components/Hero';
import { HowToVoteSection } from './components/HowToVoteSection';
import { PartiesSection } from './components/PartiesSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SourcesSection } from './components/SourcesSection';
import { SystemSection } from './components/SystemSection';
import { locales, type LocaleId } from './content';
import { localToday } from './dates/timing';
import { initialLocale, saveLocale } from './locale';
import { ContentContext } from './useContent';

export function App() {
  const [locale, setLocale] = useState(initialLocale);
  const content = locales[locale];
  const [today] = useState(localToday);

  const changeLocale = (id: LocaleId) => {
    setLocale(id);
    saveLocale(id);
  };

  useEffect(() => {
    document.documentElement.lang = content.locale;
    document.title = content.ui.siteName;
  }, [content]);

  return (
    <ContentContext.Provider value={content}>
      <SiteHeader locale={locale} onLocaleChange={changeLocale} />
      <main id="main" tabIndex={-1}>
        <Hero today={today} />
        <SystemSection />
        <PartiesSection />
        <HowToVoteSection />
        <DatesSection today={today} />
        <SourcesSection />
      </main>
      <SiteFooter />
    </ContentContext.Provider>
  );
}
