export default function PromptCard({ prompt, onCopy, onOpen }) {
  return (
    <div className="ps-prompt-card" onClick={() => onOpen(prompt)}>
      <div className="ps-prompt-card__icon">{prompt.icon}</div>
      <h3 className="ps-prompt-card__title">{prompt.title}</h3>
      <div className="ps-prompt-card__badge">
        <span className="ps-prompt-card__badge-icon">📋</span>
        {prompt.subtitle}
      </div>
      <button
        className="ps-btn-gradient"
        onClick={(e) => {
          e.stopPropagation();
          onCopy(prompt);
        }}
      >
        Copiază
      </button>
    </div>
  );
}
