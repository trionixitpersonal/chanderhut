import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Breadcrumbs = ({ title, items }) => {
  return (
    <section className="ul-breadcrumb ul-section-spacing">
      <div className="ul-container">
        <h2 className="ul-breadcrumb-title">{title}</h2>
        <ul className="ul-breadcrumb-nav">
          {items.map((item, index) => (
            <li key={index}>
              {index > 0 && (
                <span className="separator">
                  <ChevronRight size={16} />
                </span>
              )}
              {item.link ? (
                <Link to={item.link}>{item.label}</Link>
              ) : (
                <span>{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Breadcrumbs;


