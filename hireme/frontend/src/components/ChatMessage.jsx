import { Bot, UserRound } from "lucide-react";

export default function ChatMessage({ message }) {
  const isAssistant = message.role === "assistant";

  return (
    <article
      className={`message-row${isAssistant ? " message-row--assistant" : " message-row--user"}`}
    >
      <div className={`message-avatar${isAssistant ? " message-avatar--assistant" : ""}`}>
        {isAssistant ? <Bot size={17} /> : <UserRound size={17} />}
      </div>
      <div className="message-content">
        <div className="message-author">{isAssistant ? "HireMe AI" : "You"}</div>
        <div className="message-text">{message.content}</div>
      </div>
    </article>
  );
}
