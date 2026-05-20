import { ChatClient } from "@/components/chat/chat-client";
import { PageHeader } from "@/components/page-header";

export default function ChatPage() {
  return (
    <div className="px-5 py-8 md:px-8 lg:px-10">
      <PageHeader
        eyebrow="AI Advisor"
        title="Ask FinBot"
        description="A conversational interface connected to a server route. Add OPENAI_API_KEY to get model-backed answers; otherwise it uses a deterministic finance fallback."
      />
      <ChatClient />
    </div>
  );
}
