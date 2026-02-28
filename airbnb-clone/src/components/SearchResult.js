import React from 'react';
import './SearchResult.css';
import FavoriteBorderIcon from '@material-ui/icons/FavoriteBorder';
import StarIcon from '@material-ui/icons/Star';

function SearchResult({ img, location, title, description, star, price, total }) {
  return (
    <div className="searchResult glass-card">
      <div className="searchResult__imgWrap">
        <img src={img} alt={title} />
      </div>
      <FavoriteBorderIcon className="searchResult__heart" />

      <div className="searchResult__info">
        <div className="searchResult__infoTop">
          <p className="searchResult__location">{location}</p>
          <h3>{title}</h3>
          <div className="searchResult__divider" />
          <p className="searchResult__desc">{description}</p>
        </div>
        <div className="searchResult__infoBottom">
          <div className="searchResult__stars">
            <StarIcon className="searchResult__star" />
            <p><strong>{star}</strong></p>
          </div>
          <div className="searchResult__price">
            <h2>{price}</h2>
            <p>{total}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchResult;
