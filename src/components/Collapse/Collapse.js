import { useState } from 'react';
import './Collapse.scss';

function Collapse({ title, content }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="collapse">

      <button className="collapse__header" onClick={handleToggle}>
        <span className="collapse__title">{title}</span>
        <span className={`collapse__arrow ${isOpen ? 'collapse__arrow--open' : ''}`}>
          &#8963;
        </span>
      </button>
      {isOpen && (
        <div className="collapse__content">
          <p>{content}</p>
        </div>
      )}

    </div>
  );
}

export default Collapse;
