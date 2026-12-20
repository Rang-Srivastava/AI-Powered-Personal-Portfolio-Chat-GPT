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
          <kbd>Ctrl&nbsp;K</kbd>
        </button>

        <div className="history-heading">Your workspace</div>
        <div className="workspace-item" aria-current="page">
          <span className="workspace-item__icon"><Sparkles size={16} /></span>
          <span>AI career assistant</span>
          <span className="workspace-item__indicator" />
        </div>

        <div className="history-heading history-heading--recent">Recent conversations</div>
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
          <div className="avatar"><Sparkles size={16} /></div>
          <div className="profile-copy">
            <strong>HireMe AI</strong>
            <span>Your career, in conversation</span>
          </div>
        </div>
      </aside>
    </>
  );
}
