import React, { useState, useEffect, useRef } from 'react';
import './Banner.css';
import { Button } from '@material-ui/core';
import Search from './Search';
import { useHistory } from 'react-router-dom';
import { initBannerAnimation } from '../animations/gsapAnimations';

function Banner() {
  const history = useHistory();
  const [showSearch, setShowSearch] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    const cleanup = initBannerAnimation(bannerRef.current);
    return cleanup;
  }, []);

  return (
    <div className="banner" ref={bannerRef}>
      <div className="banner__bg" />
      <div className="banner__overlay" />

      <div className="banner__content">
        <div className="banner__info glass-card">
          <h1>Get out and stretch your imagination</h1>
          <h5>Plan a different kind of getaway to uncover the hidden gems near you.</h5>

          <div className="banner__buttons">
            <Button
              onClick={() => setShowSearch(!showSearch)}
              className="banner__searchButton"
              variant="outlined"
            >
              {showSearch ? 'Hide' : 'Search Dates'}
            </Button>
            <Button
              onClick={() => history.push('/search')}
              className="banner__exploreButton"
              variant="contained"
            >
              Explore Nearby
            </Button>
          </div>

          {showSearch && <Search />}
        </div>
      </div>
    </div>
  );
}

export default Banner;
