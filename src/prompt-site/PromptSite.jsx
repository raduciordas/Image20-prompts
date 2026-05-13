import { useState, useCallback } from 'react';
import { MODULES } from './data/prompts';
import CategoryCard from './components/CategoryCard';
import PromptModal from './components/PromptModal';
import Toast from './components/Toast';
import './PromptSite.css';

export default function PromptSite() {
  const [activePrompt, setActivePrompt] = useState(null);
  const [toast, setToast] = useState(null);

  const handleCopy = useCallback((prompt) => {
    navigator.clipboard.writeText(prompt.text).then(() => {
      setToast(`"${prompt.title}" copiat!`);
    });
    if (activePrompt) setActivePrompt(null);
  }, [activePrompt]);

  return (
    <div className="ps-root">
      <header className="ps-header">
        <h1 className="ps-header__title">Prompturi ChatGPT Image 2.0</h1>
        <p className="ps-header__subtitle">Alege un prompt și copiază-l!</p>
      </header>

      <main className="ps-main">
        {MODULES.map((module) => (
          <CategoryCard
            key={module.id}
            module={module}
            onCopy={handleCopy}
            onOpen={setActivePrompt}
          />
        ))}
      </main>

      {activePrompt && (
        <PromptModal
          prompt={activePrompt}
          onClose={() => setActivePrompt(null)}
          onCopy={handleCopy}
        />
      )}

      {toast && (
        <Toast
          message={toast}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  );
}
