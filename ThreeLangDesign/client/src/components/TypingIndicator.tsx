import logoUrl from "@assets/photo_2025-10-20_17-44-20_1761301629863.jpg";

export function TypingIndicator() {
  return (
    <div className="flex gap-3 max-w-2xl mr-auto ml-0" data-testid="typing-indicator">
      <img
        src={logoUrl}
        alt="Bot Avatar"
        className="h-8 w-8 rounded-full object-cover flex-shrink-0 mt-1"
      />
      <div className="px-4 py-3 bg-card text-card-foreground rounded-2xl rounded-tl-sm border border-card-border">
        <div className="flex gap-1.5 items-center">
          <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "0ms" }}></div>
          <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "150ms" }}></div>
          <div className="h-2 w-2 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  );
}
