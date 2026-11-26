import { useEffect, useState } from 'react';
import { DatesSection } from './components/DatesSection';
import { Hero } from './components/Hero';
import { HowToVoteSection } from './components/HowToVoteSection';
import { PartiesSection } from './components/PartiesSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SourcesSection } from './components/SourcesSection';
import { SystemSection } from './components/SystemSection';
import { defaultContent } from './content';
import { localToday } from './dates/timing';
import { ContentContext } from './useContent';

export function App() {
  const content = defaultContent;
  const [today] = useState(localToday);

  useEffect(() => {
    document.documentElement.lang = content.locale;
    document.title = content.ui.siteName;
  }, [content]);

  return (
    <ContentContext.Provider value={content}>
      <SiteHeader />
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
