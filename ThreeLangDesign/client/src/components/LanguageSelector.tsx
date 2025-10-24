import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages } from "lucide-react";

export type Language = "am" | "or" | "en";

interface LanguageSelectorProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const languageOptions = [
  { code: "am" as Language, name: "አማርኛ", label: "AM" },
  { code: "or" as Language, name: "Afaan Oromo", label: "OR" },
  { code: "en" as Language, name: "English", label: "EN" },
];

export function LanguageSelector({ language, onLanguageChange }: LanguageSelectorProps) {
  const currentLang = languageOptions.find(l => l.code === language);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="h-9 px-3 gap-2"
          data-testid="button-language-selector"
        >
          <Languages className="h-4 w-4" />
          <span className="text-sm font-medium">{currentLang?.label}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[150px]">
        {languageOptions.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => onLanguageChange(lang.code)}
            className="flex items-center gap-3 px-4 py-3 cursor-pointer"
            data-testid={`option-language-${lang.code}`}
          >
            <span className="text-sm font-medium">{lang.label}</span>
            <span className="text-sm">{lang.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
