/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HardHat, Menu, X, PhoneCall } from 'lucide-react';

interface HeaderProps {
  onReset: () => void;
  onContactClick: () => void;
}

export default function Header({ onReset, onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background/90 backdrop-blur-md border-b border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 flex justify-between items-center" id="nav-container">
        {/* Brand Logo */}
        <button 
          onClick={onReset}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity text-left focus:outline-none"
          id="brand-logo-btn"
        >
          <div className="flex items-center justify-center py-1">
            <img 
              src="https://assets.cdn.filesafe.space/ymI06Vj4InwHv8DzQFUD/media/69c3e749a5f609ca153b933a.png" 
              alt="DOGA Construction" 
              className="h-20 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex gap-8 items-center" id="desktop-links">
          <button 
            onClick={onContactClick}
            className="bg-primary text-on-primary font-bold text-sm px-6 py-2.5 rounded-lg hover:scale-105 active:scale-95 transition-all shadow-md shadow-primary/10 flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            Contact Us
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden flex items-center gap-2">
          <button 
            onClick={onContactClick} 
            className="p-2 bg-primary/15 text-primary rounded-lg"
            id="mobile-phone-btn"
          >
            <PhoneCall className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="text-primary p-2 focus:outline-none"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[73px] left-0 w-full bg-surface-container border-b border-outline-variant/30 px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top-4 duration-200 shadow-2xl" id="mobile-drawer">
          <button 
            onClick={() => { onReset(); setMobileMenuOpen(false); }}
            className="text-left font-semibold text-lg hover:text-secondary-container py-2"
          >
            Iniciar Nuevo Presupuesto
          </button>
          <div className="h-px bg-outline-variant/20 my-2" />
          <button 
            onClick={() => { onContactClick(); setMobileMenuOpen(false); }}
            className="bg-primary text-on-primary py-4 font-bold text-base rounded-lg text-center flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-5 h-5" />
            Llamar a un Especialista
          </button>
        </div>
      )}
    </header>
  );
}
