import { useEffect, useRef, useState } from "react";
import { Menu, Plus, Sparkles } from "lucide-react";
import ChatMessage from "./components/ChatMessage.jsx";
import Composer from "./components/Composer.jsx";
import Sidebar from "./components/Sidebar.jsx";
import WelcomeScreen from "./components/WelcomeScreen.jsx";
import { sendMessage } from "./api.js";
import {
  createConversation,
  loadConversations,
  saveConversations,
  upsertConversation,
} from "./conversations.js";

function makeMessage(role, content) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    role,
    content,
  };
}

function titleFromMessage(message) {
  const title = message.trim().replace(/\s+/g, " ");
  return title.length > 38 ? `${title.slice(0, 38).trimEnd()}…` : title;
}

export default function App() {
  const [conversations, setConversations] = useState(() => {
    const saved = loadConversations();
    return saved.length > 0 ? saved : [createConversation()];
  });
  const [currentId, setCurrentId] = useState(() => {
    return conversations[0]?.id || null;
  });
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const bottomRef = useRef(null);
  const activeRequestRef = useRef(false);

  const currentConversation =
    conversations.find((conversation) => conversation.id === currentId) ||
    conversations[0];
  const messages = currentConversation?.messages || [];

  useEffect(() => {
    if (currentConversation && !currentId) {
      setCurrentId(currentConversation.id);
    }
  }, [currentConversation, currentId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isLoading]);

  useEffect(() => {
    const saveSucceeded = saveConversations(conversations);
    if (!saveSucceeded) {
      setError("Could not save chat history in this browser.");
    }
  }, [conversations]);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startNewChat();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  });

  function startNewChat() {
    if (activeRequestRef.current) return;
    const conversation = createConversation();
    setConversations((existing) => upsertConversation(existing, conversation));
    setCurrentId(conversation.id);
    setDraft("");
    setError("");
    setSidebarOpen(false);
  }

  function selectConversation(id) {
    if (activeRequestRef.current) return;
    setCurrentId(id);
    setError("");
    setSidebarOpen(false);
  }

  async function submitMessage(text = draft) {
    const question = text.trim();
    if (!question || activeRequestRef.current || !currentConversation) return;

    const userMessage = makeMessage("user", question);
    const nextMessages = [...currentConversation.messages, userMessage];
    const updatedConversation = {
      ...currentConversation,
      title:
        currentConversation.messages.length === 0
          ? titleFromMessage(question)
          : currentConversation.title,
      messages: nextMessages,
      updatedAt: new Date().toISOString(),
    };

    activeRequestRef.current = true;
    setIsLoading(true);
    setError("");
    setDraft("");
    setConversations((existing) => upsertConversation(existing, updatedConversation));

    try {
      const answer = await sendMessage(nextMessages);
      const assistantMessage = makeMessage("assistant", answer);
      setConversations((existing) => {
        const latest = existing.find(
          (conversation) => conversation.id === updatedConversation.id,
        );
        if (!latest) return existing;
        return upsertConversation(existing, {
          ...latest,
          messages: [...latest.messages, assistantMessage],
          updatedAt: new Date().toISOString(),
        });
      });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to reach HireMe AI. Please try again.",
      );
    } finally {
      activeRequestRef.current = false;
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <Sidebar
        conversations={conversations}
        currentId={currentConversation?.id}
        onNewChat={startNewChat}
        onSelectConversation={selectConversation}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="main-panel">
        <header className="topbar">
          <button
            className="icon-button mobile-menu"
            aria-label="Open conversation menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={19} />
          </button>
          <button
            className="icon-button desktop-sidebar-toggle"
            aria-label="Start a new chat"
            title="New chat"
            onClick={startNewChat}
          >
            <Plus size={18} />
          </button>
          <div className="topbar-title">
            <span className="topbar-title__eyebrow">WORKSPACE</span>
            <span>Career assistant</span>
          </div>
          <div className="topbar-label">
            <Sparkles size={14} />
            <span>Resume-aware conversations</span>
          </div>
        </header>

        <div className="conversation-scroll">
          {messages.length === 0 ? (
            <WelcomeScreen onSuggestion={(prompt) => submitMessage(prompt)} />
          ) : (
            <div className="message-list">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="message-row message-row--assistant">
                  <div className="message-avatar message-avatar--assistant">
                    <Sparkles size={16} />
                  </div>
                  <div className="message-content">
                    <div className="message-author">HireMe AI</div>
                    <div className="typing-indicator" aria-label="Generating response">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        <div className="composer-area">
          {error && (
            <div className="error-message" role="alert">
              {error}
            </div>
          )}
          <Composer
            value={draft}
            onChange={setDraft}
            onSend={() => submitMessage()}
            isLoading={isLoading}
            disabled={!currentConversation}
          />
          <p className="disclaimer">
            HireMe AI can make mistakes. Check important information.
          </p>
        </div>
      </main>
    </div>
  );
}
