import PromptCard from './PromptCard';

export default function CategoryCard({ module, onCopy, onOpen }) {
  const total = module.prompts.length;

  return (
    <div className="ps-category-card">
      <div className="ps-category-card__header">
        <div className="ps-category-card__header-left">
          <span className="ps-category-card__icon">{module.icon}</span>
          <div>
            <h2 className="ps-category-card__title">{module.title}</h2>
            <p className="ps-category-card__desc">{module.description}</p>
          </div>
        </div>
        <div className="ps-category-card__badge">
          {module.comingSoon ? 'În curând' : `${total} prompturi`}
        </div>
      </div>

      <div className="ps-category-card__divider" />

      {module.comingSoon ? (
        <div className="ps-category-card__empty">
          <span>🚧</span>
          <p>Conținut în pregătire</p>
        </div>
      ) : (
        <div className="ps-prompt-grid">
          {module.prompts.map((prompt) => (
            <PromptCard
              key={prompt.id}
              prompt={prompt}
              onCopy={onCopy}
              onOpen={onOpen}
            />
          ))}
        </div>
      )}
    </div>
  );
}
