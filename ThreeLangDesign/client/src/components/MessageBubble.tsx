import { cn } from "@/lib/utils";
import logoUrl from "@assets/photo_2025-10-20_17-44-20_1761301629863.jpg";

export interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
  citations?: string[];
}

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";
  const formattedTime = message.timestamp.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  return (
    <div
      className={cn(
        "flex gap-3 max-w-2xl",
        isUser ? "ml-auto mr-0 flex-row-reverse" : "mr-auto ml-0"
      )}
      data-testid={`message-${message.role}-${message.id}`}
    >
      {!isUser && (
        <img
          src={logoUrl}
          alt="Bot Avatar"
          className="h-8 w-8 rounded-full object-cover flex-shrink-0 mt-1"
          data-testid="img-bot-avatar"
        />
      )}
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <div
          className={cn(
            "px-4 py-3 leading-relaxed",
            isUser
              ? "bg-primary text-primary-foreground rounded-2xl rounded-tr-sm"
              : "bg-card text-card-foreground rounded-2xl rounded-tl-sm border border-card-border"
          )}
        >
          <p className="text-base whitespace-pre-wrap break-words">
            {message.content}
          </p>
          {message.citations && message.citations.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border/50">
              <div className="flex flex-wrap gap-2">
                {message.citations.map((citation, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-2 py-1 text-xs font-mono bg-muted text-muted-foreground rounded-md"
                    data-testid={`citation-${idx}`}
                  >
                    {citation}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        <span
          className={cn(
            "text-xs text-muted-foreground px-1",
            isUser ? "text-right" : "text-left"
          )}
          data-testid="text-timestamp"
        >
          {formattedTime}
        </span>
      </div>
    </div>
  );
}
