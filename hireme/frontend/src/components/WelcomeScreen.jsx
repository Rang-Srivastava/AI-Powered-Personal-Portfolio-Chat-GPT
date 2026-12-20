import {
  ArrowUpRight,
  BriefcaseBusiness,
  FileText,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const suggestions = [
  {
    icon: FileText,
    category: "YOUR STORY",
    title: "Summarize my experience",
    prompt: "Can you summarize my professional experience?",
  },
  {
    icon: BriefcaseBusiness,
    category: "INTERVIEW PREP",
    title: "Prepare for an interview",
    prompt: "Help me prepare for a job interview based on my experience.",
  },
  {
    icon: MessageCircle,
    category: "SKILLS & STRENGTHS",
    title: "Find my strongest skills",
    prompt: "What are the strongest skills in my resume?",
  },
];

export default function WelcomeScreen({ onSuggestion }) {
  return (
    <section className="welcome-screen">
      <div className="welcome-hero">
        <div className="welcome-copy">
          <div className="welcome-badge">
            <span className="welcome-badge__icon"><Sparkles size={13} /></span>
            YOUR CAREER COPILOT
          </div>
          <h1>Make your next move<br /><span>with confidence.</span></h1>
          <p className="welcome-description">
            Your experience is the starting point. Get thoughtful, resume-aware
            guidance for the opportunities ahead.
          </p>
        </div>
        <div className="resume-card" aria-label="Resume-informed assistant">
          <div className="resume-card__top">
            <div className="resume-card__icon"><FileText size={19} /></div>
            <span className="resume-card__sparkle"><Sparkles size={15} /></span>
          </div>
          <p className="resume-card__eyebrow">A MORE PERSONAL ASSISTANT</p>
          <h2>Built around<br />your experience.</h2>
          <p className="resume-card__description">
            Explore your strengths, shape your story, and get ready for what’s next.
          </p>
          <div className="resume-card__footer">
            <span className="resume-card__dot" />
            Grounded in your resume
            <ArrowUpRight size={15} />
          </div>
        </div>
      </div>
      <div className="suggestion-heading">
        <div>
          <p className="eyebrow">A GOOD PLACE TO START</p>
          <h2>What would you like to work on?</h2>
        </div>
        <span className="suggestion-heading__hint">Choose a prompt to begin</span>
      </div>
      <div className="suggestion-grid">
        {suggestions.map(({ icon: Icon, category, title, prompt }) => (
          <button
            className="suggestion-card"
            key={title}
            onClick={() => onSuggestion(prompt)}
          >
            <span className="suggestion-card__icon"><Icon size={18} /></span>
            <span className="suggestion-card__copy">
              <span className="suggestion-card__category">{category}</span>
              <span className="suggestion-card__title">{title}</span>
            </span>
            <ArrowUpRight className="suggestion-card__arrow" size={17} />
          </button>
        ))}
      </div>
    </section>
  );
}
