import { ArrowUp, Sparkles } from "lucide-react";

export default function Composer({
  value,
  onChange,
  onSend,
  isLoading,
  disabled,
}) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  }

  return (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
    >
      <textarea
        aria-label="Message HireMe AI"
        placeholder="Message HireMe AI..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={1}
        disabled={disabled}
      />
      <div className="composer-actions">
        <span className="composer-hint">
          <Sparkles size={15} />
          <span>Your career, in conversation</span>
        </span>
        <button
          className="send-button"
          type="submit"
          disabled={disabled || isLoading || !value.trim()}
          aria-label="Send message"
        >
          <ArrowUp size={19} />
        </button>
      </div>
    </form>
  );
}
