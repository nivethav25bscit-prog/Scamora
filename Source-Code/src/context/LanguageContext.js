import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import translations, { LANGUAGES } from '../i18n/translations';

const LANGUAGE_STORAGE_KEY = '@scamora_language';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState('en');

  useEffect(() => {
    let isMounted = true;

    async function loadLanguage() {
      try {
        const saved = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (saved && translations[saved] && isMounted) {
          setLanguageState(saved);
        }
      } catch (_err) {
        // Default to English
      }
    }

    loadLanguage();
    return () => {
      isMounted = false;
    };
  }, []);

  async function setLanguage(code) {
    if (!translations[code]) return;
    setLanguageState(code);
    try {
      await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, code);
    } catch (_err) {
      // Keep in-memory selection
    }
  }

  function t(key, params = {}) {
    const table = translations[language] || translations.en;
    let template = table[key] ?? translations.en[key] ?? key;

    Object.keys(params).forEach((paramKey) => {
      const value = params[paramKey];
      template = template.replace(
        new RegExp(`{{\\s*${paramKey}\\s*}}`, 'g'),
        String(value)
      );
    });

    return template;
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        availableLanguages: LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export default LanguageContext;
