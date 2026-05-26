/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface FooterProps {
  onLegalClick: (type: string) => void;
}

export default function Footer({ onLegalClick }: FooterProps) {
  return (
    <footer className="w-full py-8 px-4 md:px-12 bg-surface-container-lowest border-t border-outline-variant/10 text-on-surface-variant relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-black tracking-widest text-primary uppercase">
            DOGA Construction
          </span>
          <div className="flex items-center gap-1 text-xs bg-primary/10 text-primary-fixed-dim px-2 py-0.5 rounded border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Lic #CCC1331899</span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6">
          <button 
            onClick={() => onLegalClick('privacy')}
            className="text-xs font-medium hover:text-primary transition-colors focus:outline-none"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => onLegalClick('terms')}
            className="text-xs font-medium hover:text-primary transition-colors focus:outline-none"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => onLegalClick('license')}
            className="text-xs font-medium hover:text-primary transition-colors focus:outline-none"
          >
            FL License Look-up
          </button>
        </div>

        {/* Authorizations */}
        <div className="text-xs text-center md:text-right opacity-70">
          &copy; 2026 DOGA Construction. Licensed &amp; Insured in Florida.
        </div>
      </div>
    </footer>
  );
}
