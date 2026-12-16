import { MessageSquare, Plus, Sparkles } from "lucide-react";

export default function Sidebar({
  conversations,
  currentId,
  onNewChat,
  onSelectConversation,
  isOpen,
  onClose,
}) {
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="Close conversation menu"
          onClick={onClose}
        />
      )}
      <aside className={`sidebar${isOpen ? " sidebar--open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <Sparkles size={18} strokeWidth={2.2} />
          </div>
          <span>HireMe <strong>AI</strong></span>
        </div>

        <button className="new-chat-button" onClick={onNewChat}>
          <Plus size={18} />
          <span>New chat</span>
          <kbd>Ctrl K</kbd>
        </button>

        <div className="history-heading">Recent conversations</div>
        <nav className="conversation-list" aria-label="Recent conversations">
          {conversations.length === 0 ? (
            <p className="history-empty">Your conversations will appear here.</p>
          ) : (
            conversations.map((conversation) => (
              <button
                className={`conversation-item${conversation.id === currentId ? " conversation-item--active" : ""}`}
                key={conversation.id}
                onClick={() => onSelectConversation(conversation.id)}
                title={conversation.title}
              >
                <MessageSquare size={16} />
                <span>{conversation.title}</span>
              </button>
            ))
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="avatar">H</div>
          <div className="profile-copy">
            <strong>HireMe AI</strong>
            <span>Personal career assistant</span>
          </div>
        </div>
      </aside>
    </>
  );
}
