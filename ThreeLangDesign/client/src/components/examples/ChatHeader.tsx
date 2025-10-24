import { ChatHeader } from '../ChatHeader';
import { useState } from 'react';
import type { Language } from '../ChatHeader';

export default function ChatHeaderExample() {
  const [language, setLanguage] = useState<Language>('am');
  
  return (
    <ChatHeader 
      language={language} 
      onLanguageChange={(lang) => {
        console.log('Language changed to:', lang);
        setLanguage(lang);
      }}
    />
  );
}
