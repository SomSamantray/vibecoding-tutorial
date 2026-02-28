import React, { useEffect, useRef } from 'react';
import './Header.css';
import SearchIcon from '@material-ui/icons/Search';
import LanguageIcon from '@material-ui/icons/Language';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import { Avatar } from '@material-ui/core';
import { Link } from 'react-router-dom';
import { initHeaderAnimation } from '../animations/gsapAnimations';

export default function Header() {
  const headerRef = useRef(null);

  useEffect(() => {
    const cleanup = initHeaderAnimation(headerRef.current);
    return cleanup;
  }, []);

  return (
    <div className="header" ref={headerRef}>
      <Link to="/">
        <img
          className="header__icon"
          src="https://i.pinimg.com/originals/3c/bf/be/3cbfbe148597341fa56f2f87ade90956.png"
          alt="logo"
        />
      </Link>

      <div className="header__center">
        <input type="text" placeholder="Search destinations..." />
        <SearchIcon />
      </div>

      <div className="header__right">
        <p>Become a host</p>
        <LanguageIcon />
        <ExpandMoreIcon />
        <Avatar />
      </div>
    </div>
  );
}
