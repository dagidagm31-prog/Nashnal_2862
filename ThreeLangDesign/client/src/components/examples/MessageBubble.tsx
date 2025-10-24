import { MessageBubble } from '../MessageBubble';
import type { Message } from '../MessageBubble';

export default function MessageBubbleExample() {
  const userMessage: Message = {
    id: '1',
    content: 'ማህበሩ ካፒታሉን ምን ያህል ማድረስ ችሏል?',
    role: 'user',
    timestamp: new Date()
  };

  const botMessage: Message = {
    id: '2',
    content: 'በጉባኤው ሪፖርት መሠረት፣ የህብረት ስራ ማህበሩ ካፒታሉን 49 ሚሊየን ብር ያህል ማድረስ ችሏል። በተጨማሪ በመተዳደሪያ ደንቡ ማሻሻያ መሠረት የታሰቡት አዲስ የገቢ ምንጮች የሚከተሉት ናቸው።',
    role: 'assistant',
    timestamp: new Date(),
    citations: ['አንቀጽ 15.2', 'የጉባኤ ዘገባ 2017']
  };

  return (
    <div className="p-8 space-y-4 max-w-4xl">
      <MessageBubble message={userMessage} />
      <MessageBubble message={botMessage} />
    </div>
  );
}
