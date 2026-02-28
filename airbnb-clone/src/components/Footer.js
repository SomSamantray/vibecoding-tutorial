import React, { useEffect, useRef } from 'react';
import './Footer.css';
import { initFooterAnimation } from '../animations/gsapAnimations';

function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const cleanup = initFooterAnimation(footerRef.current);
    return cleanup;
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__inner">
        <p className="footer__brand">Weekend Escapes — Airbnb Clone</p>
        <p className="footer__links">Privacy · Terms · Sitemap · Company details</p>
      </div>
    </footer>
  );
}

export default Footer;
