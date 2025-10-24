import { Card } from "@/components/ui/card";
import logoUrl from "@assets/photo_2025-10-20_17-44-20_1761301629863.jpg";

export type Language = "am" | "or" | "en";

interface WelcomeScreenProps {
  language: Language;
  onQuestionClick: (question: string) => void;
}

const welcomeContent = {
  am: {
    title: "እንኳን ደህና መጡ!",
    subtitle: "የድሬዳዋ ሲሚንቶና ኖራ ፋብሪካ ሰራተኞች ህብረት ማህበር ስለ መተዳደሪያ ደንብ፣ የጉባኤ ዘገባ እና የሥነ ምግባር መመሪያ ጥያቄዎችን ይጠይቁ።",
    questions: [
      "ማህበሩ ምን ያህል አባላት አሉት?",
      "የመደበኛ ቁጠባ መጠን ምን ያህል ነው?",
      "አዲስ የገቢ ምንጮች ምንድናቸው?",
      "ስለ ብልሹ አሰራር ጥቆማ እንዴት ይቀርባል?"
    ]
  },
  or: {
    title: "Baga Nagaan Dhuftan!",
    subtitle: "Waldaa Hojii Gamtaa Hojjettota Simintoo fi Nooraa Dire Dawa waa'ee seera bulmaataa, gabaasa gubbaa fi qajeelfama sirna amantaa gaafii gaafadhaa.",
    questions: [
      "Waldaan miseensota meeqa qaba?",
      "Hamma qusannoo idilee meeqa?",
      "Maddeen galii haaraa maal fa'i?",
      "Yaanni hojii badaa akkamitti dhiyaata?"
    ]
  },
  en: {
    title: "Welcome!",
    subtitle: "Ask questions about the Dire Dawa Cement Factory Employees SACCO bylaws, assembly reports, and ethics guidelines.",
    questions: [
      "How many members does the cooperative have?",
      "What is the minimum savings requirement?",
      "What are the new income sources?",
      "How to report corruption or misconduct?"
    ]
  }
};

export function WelcomeScreen({ language, onQuestionClick }: WelcomeScreenProps) {
  const content = welcomeContent[language];

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <div className="text-center max-w-2xl">
        <img
          src={logoUrl}
          alt="Cooperative Logo"
          className="h-20 md:h-24 w-20 md:w-24 mx-auto mb-6 rounded-full object-cover"
          data-testid="img-welcome-logo"
        />
        <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2 leading-relaxed">
          {content.title}
        </h2>
        <p className="text-base text-muted-foreground mb-8 leading-relaxed">
          {content.subtitle}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {content.questions.map((question, idx) => (
            <Card
              key={idx}
              className="p-4 hover-elevate active-elevate-2 cursor-pointer transition-transform"
              onClick={() => onQuestionClick(question)}
              data-testid={`card-question-${idx}`}
            >
              <p className="text-sm md:text-base font-medium text-card-foreground leading-relaxed">
                {question}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
