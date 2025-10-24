import { LanguageSelector } from '../LanguageSelector';
import { useState } from 'react';
import type { Language } from '../LanguageSelector';

export default function LanguageSelectorExample() {
  const [language, setLanguage] = useState<Language>('am');
  
  return (
    <div className="p-8">
      <LanguageSelector 
        language={language} 
        onLanguageChange={(lang) => {
          console.log('Language changed to:', lang);
          setLanguage(lang);
        }}
      />
      <p className="mt-4 text-sm text-muted-foreground">Current language: {language}</p>
    </div>
  );
}
