import React from 'react';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-copy">
          ASTRA &copy; {new Date().getFullYear()}
        </div>

        <nav aria-label="Social links" className="site-footer-socials">
          <a
            href="mailto:chaitanyaastra_cc@cbit.ac.in"
            aria-label="Email Chaitanya ASTRA"
            title="chaitanyaastra_cc@cbit.ac.in"
            className="site-footer-icon"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.instagram.com/chaitanyaastra/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram (@chaitanyaastra)"
            className="site-footer-icon"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://in.linkedin.com/company/chaitanya-astra-cbit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn (Chaitanya ASTRA)"
            className="site-footer-icon"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" />
              <line x1="8" y1="11" x2="8" y2="17" />
              <line x1="8" y1="7" x2="8" y2="7.01" />
              <line x1="12" y1="17" x2="12" y2="11" />
              <path d="M12 13.5c0-1.5 1-2.5 2.5-2.5s2.5 1 2.5 2.5V17" />
            </svg>
          </a>
          <a
            href="https://linktr.ee/chaitanyaastra"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Linktree"
            title="Linktree"
            className="site-footer-icon"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.51 5.853L17.515 1.738l1.591 1.63-4.206 4.005h5.915v2.262h-5.948l4.239 4.104-1.591 1.596-5.515-5.542-5.515 5.542-1.591-1.596 4.239-4.104H3.185V7.373H9.1L4.894 3.368l1.591-1.63L10.49 5.853V0h3.02v5.853zM10.49 16.086h3.02V24h-3.02v-7.914z" />
            </svg>
          </a>
        </nav>

        <div className="site-footer-credit">
          with love,{' '}
          <a href="https://www.linkedin.com/in/ifrahanjum/" target="_blank" rel="noopener noreferrer">
            ifrah
          </a>
        </div>
      </div>
    </footer>
  );
};
