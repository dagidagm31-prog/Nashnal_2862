import { ChatHeader } from "@/components/ChatHeader";
import { ChatInput } from "@/components/ChatInput";
import { MessageBubble, type Message } from "@/components/MessageBubble";
import { TypingIndicator } from "@/components/TypingIndicator";
import { WelcomeScreen } from "@/components/WelcomeScreen";
import { useState, useRef, useEffect } from "react";
import type { Language } from "@/components/ChatHeader";

const placeholders = {
  am: "ጥያቄዎን እዚህ ይጻፉ...",
  or: "Gaaffii keessan asitti barreessaa...",
  en: "Type your question here..."
};

export default function Home() {
  const [language, setLanguage] = useState<Language>("am");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      role: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponses = {
        am: "ይቅርታ፣ እኔ የተገደበው በቀረቡት የህብረት ስራ ማህበሩ ሰነዶች ብቻ ስለሆነ ይህ መረጃ አልተካተተም። ይህ የዲዛይን ፕሮቶታይፕ ነው - ሙሉው ሲስተም OpenAI API ጋር ይገናኛል።",
        or: "Dhiifama, ani qofti sanadoota waldaa hojii gamtaa dhiheeffame irratti waanan hundaa'eef, odeeffannoon kun hin hammatamne. Kun kuusaa dizaayinii ti - sirni guutuun OpenAI API waliin walqunnamsiisa.",
        en: "I apologize, as I am strictly limited to the provided Cooperative documents, this information is not included. This is a design prototype - the full system will connect with OpenAI API.",
      };

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponses[language],
        role: "assistant",
        timestamp: new Date(),
        citations: ["አንቀጽ 15.2", "የጉባኤ ዘገባ 2017"],
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuestionClick = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="flex flex-col h-screen">
      <ChatHeader language={language} onLanguageChange={setLanguage} />
      
      <main className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <WelcomeScreen language={language} onQuestionClick={handleQuestionClick} />
        ) : (
          <div className="p-4 md:p-6 max-w-4xl mx-auto">
            <div className="flex flex-col gap-4">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}
      </main>

      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isTyping}
        placeholder={placeholders[language]}
      />
    </div>
  );
}
