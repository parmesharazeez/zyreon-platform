'use client';

import React, { useState, useEffect } from 'react';
import { Search, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { SignedIn, SignedOut, UserButton, SignInButton } from '@clerk/nextjs';
import CommandMenu from './CommandMenu';
import NotificationCenter from './NotificationCenter';

const navLinks = [
  { name: 'Explore', href: '/explore' },
  { name: 'Workshops', href: '/workshops' },
  { name: 'Quizzes', href: '/quizzes' },
  { name: 'Challenges', href: '/challenges' },
  { name: 'AI Lab', href: '/lab' },
  { name: 'Community', href: '/community' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
          isScrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 rounded-full px-6 py-2 ${
          isScrolled ? 'glass' : 'bg-transparent'
        }`}>
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            ZYREON
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-zyreon-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setIsCommandMenuOpen(true)}
              className="p-2 text-white/70 hover:text-white transition-colors flex items-center gap-2 glass px-3 rounded-full text-xs font-mono"
            >
              <Search size={16} />
              <span>⌘K</span>
            </button>
            <NotificationCenter />

            <SignedOut>
              <SignInButton mode="modal">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-zyreon-accent transition-colors">
                  <User size={16} />
                  <span>Start Learning</span>
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-8 h-8 border border-white/20"
                  }
                }}
              />
            </SignedIn>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-6 right-6 glass rounded-3xl p-6 md:hidden"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-white/80 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-white/10 my-2" />
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="w-full py-3 bg-white text-black rounded-2xl font-bold">
                      Start Learning
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton afterSignOutUrl="/" />
                </SignedIn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Command Menu Portal */}
      {isCommandMenuOpen && (
        <div onClick={() => setIsCommandMenuOpen(false)}>
          <CommandMenu />
        </div>
      )}
    </>
  );
}
 setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
          isScrolled ? 'py-3' : 'py-6'
        }`}
      >
        <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 rounded-full px-6 py-2 ${
          isScrolled ? 'glass' : 'bg-transparent'
        }`}>
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold tracking-tighter">
            ZYREON
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-zyreon-accent transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setIsCommandMenuOpen(true)}
              className="p-2 text-white/70 hover:text-white transition-colors flex items-center gap-2 glass px-3 rounded-full text-xs font-mono"
            >
              <Search size={16} />
              <span>⌘K</span>
            </button>
            <button className="p-2 text-white/70 hover:text-white transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-zyreon-accent rounded-full" />
            </button>

            <SignedOut>
              <SignInButton mode="modal">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-zyreon-accent transition-colors">
                  <User size={16} />
                  <span>Start Learning</span>
                </button>
              </SignInButton>
            </SignedOut>

            <SignedIn>
              <UserButton
                appearance={{
                  elements: {
                    userButtonAvatarBox: "w-8 h-8 border border-white/20"
                  }
                }}
              />
            </SignedIn>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-6 right-6 glass rounded-3xl p-6 md:hidden"
            >
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-white/80 hover:text-white transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <hr className="border-white/10 my-2" />
                <SignedOut>
                  <SignInButton mode="modal">
                    <button className="w-full py-3 bg-white text-black rounded-2xl font-bold">
                      Start Learning
                    </button>
                  </SignInButton>
                </SignedOut>
                <SignedIn>
                  <UserButton afterSignOutUrl="/" />
                </SignedIn>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Command Menu Portal */}
      {isCommandMenuOpen && (
        <div onClick={() => setIsCommandMenuOpen(false)}>
          <CommandMenu />
        </div>
      )}
    </>
  );
}
