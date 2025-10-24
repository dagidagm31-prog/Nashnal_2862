import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import logoUrl from "@assets/photo_2025-10-20_17-44-20_1761301629863.jpg";
import { LanguageSelector } from "./LanguageSelector";

export type Language = "am" | "or" | "en";

interface ChatHeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function ChatHeader({ language, onLanguageChange }: ChatHeaderProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains("dark");
    setIsDark(isDarkMode);
  }, []);

  const toggleTheme = () => {
    const newMode = !isDark;
    setIsDark(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const titles = {
    am: "የድሬዳዋ ሲሚንቶና ኖራ ፋብሪካ ሰራተኞች ህብረት ማህበር",
    or: "Waldaa Hojii Gamtaa Hojjettota Simintoo fi Nooraa Dire Dawa",
    en: "Dire Dawa Cement Factory Employees SACCO"
  };

  return (
    <header className="border-b-2 border-border bg-background">
      <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6 md:py-4">
        <div className="flex items-center gap-3 min-w-0">
          <img 
            src={logoUrl} 
            alt="Cooperative Logo" 
            className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover flex-shrink-0"
            data-testid="img-logo"
          />
          <div className="min-w-0">
            <h1 className="text-sm md:text-base font-semibold text-foreground truncate leading-relaxed">
              {titles[language]}
            </h1>
            <p className="text-xs text-muted-foreground">Dirre-Coop Expert</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <LanguageSelector 
            language={language} 
            onLanguageChange={onLanguageChange}
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
            className="h-9 w-9"
          >
            {isDark ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
