import { ChatInput } from '../ChatInput';

export default function ChatInputExample() {
  return (
    <div className="h-screen flex flex-col justify-end">
      <ChatInput
        onSendMessage={(msg) => console.log('Message sent:', msg)}
        placeholder="ጥያቄዎን እዚህ ይጻፉ..."
      />
    </div>
  );
}
