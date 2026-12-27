import { useState } from 'react';
import './FaqAccordion.css';

export default function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="faq-list">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={isOpen ? 'faq-item open' : 'faq-item'}
          >
            <button
              type="button"
              className="faq-trigger"
              onClick={() => handleToggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
            >
              <span className="faq-question">{item.question}</span>
              <span className="faq-icon" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div id={`${item.id}-panel`} className="faq-panel" role="region">
                <p className="faq-answer">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}