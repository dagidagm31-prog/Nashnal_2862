import { WelcomeScreen } from '../WelcomeScreen';
import type { Language } from '../WelcomeScreen';

export default function WelcomeScreenExample() {
  return (
    <div className="min-h-screen">
      <WelcomeScreen
        language={'am' as Language}
        onQuestionClick={(q) => console.log('Question clicked:', q)}
      />
    </div>
  );
}
