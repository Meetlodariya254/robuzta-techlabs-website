import React, { useState } from 'react';

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              className="faq-question"
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
            >
              <span>{item.question}</span>
              <div className="faq-icon">
                <i className="fa-solid fa-chevron-down"></i>
              </div>
            </button>
            <div
              id={`faq-answer-${idx}`}
              className="faq-answer"
              style={{ maxHeight: isOpen ? '300px' : '0px' }}
            >
              <div className="faq-answer-inner">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
