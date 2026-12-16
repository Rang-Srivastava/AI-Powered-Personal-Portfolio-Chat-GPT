import { BriefcaseBusiness, FileText, MessageCircle, Sparkles } from "lucide-react";

const suggestions = [
  {
    icon: FileText,
    title: "Summarize my experience",
    prompt: "Can you summarize my professional experience?",
  },
  {
    icon: BriefcaseBusiness,
    title: "Prepare for an interview",
    prompt: "Help me prepare for a job interview based on my experience.",
  },
  {
    icon: MessageCircle,
    title: "Highlight my strengths",
    prompt: "What are the strongest skills in my resume?",
  },
];

export default function WelcomeScreen({ onSuggestion }) {
  return (
    <section className="welcome-screen">
      <div className="welcome-icon">
        <Sparkles size={23} />
      </div>
      <p className="eyebrow">YOUR PERSONAL CAREER ASSISTANT</p>
      <h1>How can I help you today?</h1>
      <p className="welcome-description">
        Ask anything about your experience, skills, or next career move.
      </p>
      <div className="suggestion-grid">
        {suggestions.map(({ icon: Icon, title, prompt }) => (
          <button
            className="suggestion-card"
            key={title}
            onClick={() => onSuggestion(prompt)}
          >
            <Icon size={18} />
            <span>{title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
