import { createContext, useContext, useState } from 'react';
import uz from '../i18n/uz.json';
import en from '../i18n/en.json';
import ru from '../i18n/ru.json';

const translations = { uz, en, ru };

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('uz');

  const t = translations[lang];

  const changeLang = (newLang) => {
    setLang(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
