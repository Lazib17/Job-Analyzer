import { createContext, useContext, useMemo, useState } from 'react';

const PageLanguageContext = createContext(null);

export function PageLanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const stored = sessionStorage.getItem('jobPageLanguage');
    return stored === 'en' || stored === 'ja' ? stored : 'source';
  });
  const [busy, setBusy] = useState(false);

  const setLanguage = (next) => {
    setLanguageState((current) => {
      const value = current === next ? 'source' : next;
      if (value === 'source') sessionStorage.removeItem('jobPageLanguage');
      else sessionStorage.setItem('jobPageLanguage', value);
      return value;
    });
  };

  const value = useMemo(
    () => ({ language, setLanguage, busy, setBusy }),
    [language, busy]
  );

  return <PageLanguageContext.Provider value={value}>{children}</PageLanguageContext.Provider>;
}

export function usePageLanguage() {
  const context = useContext(PageLanguageContext);
  if (!context) {
    throw new Error('usePageLanguage must be used within PageLanguageProvider');
  }
  return context;
}
