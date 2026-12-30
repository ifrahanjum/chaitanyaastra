'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/wings', label: 'Wings' },
  { href: '/work', label: 'Work' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/team', label: 'Team' },
  { href: '/sponsors', label: 'Sponsors' },
  { href: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close mobile drawer immediately on route changes including browser Back/Forward
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('stop-scrolling');
      const firstLink = menuRef.current?.querySelector<HTMLAnchorElement>('a');
      firstLink?.focus();
    } else {
      document.body.classList.remove('stop-scrolling');
    }
    return () => {
      document.body.classList.remove('stop-scrolling');
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        menuBtnRef.current?.focus();
      } else if (e.key === 'Tab' && menuRef.current) {
        const links = menuRef.current.querySelectorAll<HTMLAnchorElement>('a');
        if (links.length === 0) return;
        const first = links[0];
        const last = links[links.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          menuBtnRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          menuBtnRef.current?.focus();
        } else if (e.shiftKey && document.activeElement === menuBtnRef.current) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === menuBtnRef.current) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const isWingRoute =
    pathname === '/wings' ||
    pathname === '/rpl' ||
    pathname === '/dart' ||
    pathname === '/sat';

  return (
    <>
      {/* Overlay Background */}
      <div
        id="overlay"
        className={isOpen ? 'overlay-show' : ''}
        aria-hidden={!isOpen}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Drawer Menu */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className={`mobile-main-menu ${isOpen ? 'show-menu' : ''}`}
        aria-hidden={!isOpen}
      >
        <ul>
          {navLinks.map((link) => {
            const isActive = link.href === '/wings' ? isWingRoute : pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Main Header Banner */}
      <header className="main-header">
        <div className="logo">
          <Link href="/" aria-label="Chaitanya ASTRA Home" onClick={() => setIsOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/asp-white.png" alt="Chaitanya ASTRA" />
          </Link>
        </div>
        <nav className="desktop-main-menu" aria-label="Main navigation">
          <ul>
            {navLinks.map((link) => {
              const isActive = link.href === '/wings' ? isWingRoute : pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* Hamburger Toggle Button */}
      <button
        ref={menuBtnRef}
        id="menu-btn"
        className={`hamburger ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        type="button"
        aria-label="Toggle Menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <span className="hamburger-top"></span>
        <span className="hamburger-middle"></span>
        <span className="hamburger-bottom"></span>
      </button>
    </>
  );
};
