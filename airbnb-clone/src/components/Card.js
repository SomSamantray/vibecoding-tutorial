import React from 'react';
import './Card.css';

function Card({ src, title, description, price }) {
  return (
    <div className="card glass-card">
      <div className="card__imgWrap">
        <img src={src} alt={title} />
      </div>
      <div className="card__info">
        <h2>{title}</h2>
        <p className="card__description">{description}</p>
        {price && <span className="card__price">{price}</span>}
      </div>
    </div>
  );
}

export default Card;
