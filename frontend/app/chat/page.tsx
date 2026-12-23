import ChatWindow from "@/components/ChatWindow";

export default function ChatPage() {
  return (
    <div className="max-w-3xl mx-auto px-5 py-10">
      <p className="font-mono text-xs text-muted">langgraph agent · persistent memory</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-[-0.03em]">Chat</h1>
      <p className="mt-2 text-sm text-muted">
        Ask about your uploaded statements. Kuber remembers your goals between sessions.
      </p>
      <ChatWindow />
    </div>
  );
}
