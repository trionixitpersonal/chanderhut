import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const Accordion = ({ items, defaultOpen = 0 }) => {
  const [openIndex, setOpenIndex] = useState(defaultOpen);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="ul-accordion">
      {items.map((item, index) => (
        <div
          key={index}
          className={`ul-single-accordion-item ${openIndex === index ? 'open' : ''}`}
        >
          <div
            className="ul-single-accordion-item__header"
            onClick={() => toggleItem(index)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && toggleItem(index)}
          >
            <div className="left">
              {item.icon && (
                <span className="accordion-item-icon">{item.icon}</span>
              )}
              <h3 className="ul-single-accordion-item__title">{item.title}</h3>
            </div>
            <span className="icon">
              <ChevronRight size={20} className="accordion-chevron" />
            </span>
          </div>
          <div className="ul-single-accordion-item__body">
            <p>{item.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;

