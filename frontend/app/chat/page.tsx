import ChatWindow from "@/components/ChatWindow";

export default function ChatPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Chat</h1>
      <p className="mt-1 text-sm text-muted">
        Ask about your uploaded statements. Kuber remembers your goals between sessions.
      </p>
      <ChatWindow />
    </div>
  );
}
