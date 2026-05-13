import { useEffect } from 'react';

export default function PromptModal({ prompt, onClose, onCopy }) {
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="ps-modal-overlay" onClick={onClose}>
      <div className="ps-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ps-modal__header">
          <div className="ps-modal__icon">{prompt.icon}</div>
          <div>
            <h2 className="ps-modal__title">{prompt.title}</h2>
            <p className="ps-modal__subtitle">{prompt.subtitle}</p>
          </div>
          <button className="ps-modal__close" onClick={onClose} aria-label="Închide">✕</button>
        </div>
        <div className="ps-modal__tags">
          {prompt.tags.map((tag) => (
            <span key={tag} className="ps-tag">{tag}</span>
          ))}
        </div>
        <div className="ps-modal__body">
          <pre className="ps-modal__text">{prompt.text}</pre>
        </div>
        <div className="ps-modal__footer">
          <button className="ps-btn-gradient ps-btn-gradient--lg" onClick={() => onCopy(prompt)}>
            Copiază promptul
          </button>
        </div>
      </div>
    </div>
  );
}
