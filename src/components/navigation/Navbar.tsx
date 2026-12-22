'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import CommandMenu from './CommandMenu';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/case-studies' },
  { name: 'About', href: '/about' },
  { name: 'Journal', href: '/insights' },
  { name: 'Log in', href: '/login' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/services' && pathname.startsWith('/systems')) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="nav">
        <div className="wrap nav__inner">
          <Link href="/" className="nav__mark" aria-label="Zyreon home">
            <span className="nav__dot" aria-hidden="true" />
            <Image
              src="/assets/zyreon-wordmark.png"
              alt="zyreon"
              width={108}
              height={22}
              priority
              className="h-[20px] w-auto select-none"
            />
          </Link>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={isMobileMenuOpen}
            aria-controls="nav-links"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? 'Close' : 'Menu'}
          </button>

          <ul className={`nav__links ${isMobileMenuOpen ? 'is-open' : ''}`} id="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav__link"
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className="nav__mobile-cta">
              <Link
                href="/contact"
                className="btn btn--accent w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Work with us
              </Link>
            </li>
          </ul>

          <div className="nav__actions">
            <button
              type="button"
              onClick={() => setIsCommandMenuOpen(true)}
              aria-label="Quick navigation"
              className="inline-flex h-[38px] items-center gap-1.5 rounded-full border border-[var(--rule-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--muted)] transition hover:border-[var(--ink)] hover:text-[var(--ink)] cursor-pointer"
            >
              ⌘K
            </button>
            <Link href="/contact" className="btn nav__cta">
              Work with us
            </Link>
          </div>
        </div>
      </header>

      <CommandMenu isOpen={isCommandMenuOpen} onOpenChange={setIsCommandMenuOpen} />
    </>
  );
}
