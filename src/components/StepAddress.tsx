/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Info, ArrowRight, Compass, ShieldAlert, ShieldCheck } from 'lucide-react';
import { FLORIDA_ADDRESS_SUGGESTIONS, isZipApproved } from '../types';

interface StepAddressProps {
  address: string;
  onUpdate: (address: string) => void;
  onNext: () => void;
}

export default function StepAddress({ address, onUpdate, onNext }: StepAddressProps) {
  const [inputValue, setInputValue] = useState(address);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [zipValidation, setZipValidation] = useState<{ approved: boolean; region?: string; checkedZip?: string } | null>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!inputValue.trim()) {
      setSuggestions([]);
      setErrorMsg('');
      setSuccessMsg('');
      setZipValidation(null);
      return;
    }
    const filtered = FLORIDA_ADDRESS_SUGGESTIONS.filter(item =>
      item.toLowerCase().includes(inputValue.toLowerCase())
    );
    setSuggestions(filtered);

    // Apply real-time ZIP validation
    const check = isZipApproved(inputValue);
    setZipValidation(check);
    if (check.checkedZip) {
      if (check.approved) {
        setSuccessMsg(`¡Código Postal ${check.checkedZip} calificado en la región ${check.region}!`);
        setErrorMsg('');
      } else {
        setErrorMsg(`Código Postal ${check.checkedZip} no califica en la zona de cobertura DOGA.`);
        setSuccessMsg('');
      }
    } else {
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [inputValue]);

  // Handle outside clicks to close the suggestion dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (val: string) => {
    setInputValue(val);
    onUpdate(val);
    setShowSuggestions(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    onUpdate(val);
    setShowSuggestions(true);
  };

  const handleProceed = () => {
    if (!inputValue.trim()) return;
    
    const check = isZipApproved(inputValue);
    if (!check.approved) {
      if (check.checkedZip) {
        setErrorMsg(`El código postal ${check.checkedZip} no califica para el programa. Prueba con un código cubierto (ej: 33139, 32801, 33301).`);
      } else {
        setErrorMsg('Por favor ingresa una dirección completa de Florida o código postal que contenga su respectivo ZIP de 5 dígitos (ej: 33139, 32801).');
      }
      setSuccessMsg('');
      return;
    }
    
    setErrorMsg('');
    onNext();
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleProceed();
    }
  };

  return (
    <main className="relative min-h-[80vh] w-full flex items-center justify-center px-4 md:px-8 py-12">
      {/* Cinematic Background Image with Dark Tech-Noir Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl">
        <img 
          alt="DOGA Construction Florida modern real estate structure" 
          className="w-full h-full object-cover grayscale brightness-[0.3] contrast-[1.1] scale-105 transition-all duration-700" 
          referrerPolicy="no-referrer"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV0Rby2wUqn5JsO4suxazjD3v4gNsqGBswu9kw70EYOJst23FcrzRTDaKyh5blFYudSILp8KZwFZkdueTjO67izRsGjQfNXwEG4ZGowKhD4PhOVUBEDUqbPA1-vqzD0GGTvEFfVQrKGsFGWmYNvlmWpxM4FumzZJJbqo8RiwUfftAy7mGd4vnFPRqpp2mM2UJV0_dy7F1bMtrEZrOQPCrpKtP31pv3E_PIBvoJuaxyXfF0Oowj-Dl-0VCh0P0jTHvSEDO3U5TH-QeS" 
        />
        {/* Soft, rich industrial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-primary-container/85 to-background/95 blend-multiply" />
      </div>

      {/* Main interactive Quiz Card */}
      <div 
        className="relative z-10 w-full max-w-2xl bg-primary-container/95 backdrop-blur-md rounded-2xl border border-outline-variant/20 shadow-[0_25px_60px_rgba(0,0,0,0.6)] overflow-hidden"
        id="step-1-card"
      >
        {/* Step Progress Top Header */}
        <div className="px-6 md:px-8 pt-8">
          <div className="flex justify-between items-end mb-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest leading-none">Paso 1 de 7</span>
            <span className="text-xs font-semibold text-on-surface-variant leading-none">Ubicación del Proyecto</span>
          </div>
          {/* Precise progress indicators */}
          <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary-container transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(253,175,0,0.5)]" 
              style={{ width: '14.28%' }} 
            />
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8">
          <h1 className="text-2xl md:text-3.5xl font-extrabold text-on-background mb-4 tracking-tight leading-tight">
            ¿Cuál es la dirección de la propiedad?
          </h1>

          {/* Warning notice box */}
          <div className="p-4 bg-background/50 border-l-2 border-secondary/50 rounded-r-lg mb-6 text-on-surface-variant italic text-sm md:text-base leading-relaxed">
            "Verificando disponibilidad... No cubrimos todas las áreas. Tu dirección nos permite calcular las tasas de permisología locales y los cargos logísticos específicos de tu zona."
          </div>

          <div className="space-y-6">
            <div className="relative" ref={suggestionsRef}>
              <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">
                Dirección de Obra (Solo Florida)
              </label>
              
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary-container transition-colors w-5 h-5" />
                <input 
                  type="text"
                  value={inputValue}
                  onChange={handleInputChange}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={handleKeyPress}
                  placeholder="Escribe tu dirección (ej: Miami Beach, Orlando, Brickell...)"
                  className="w-full h-14 bg-surface-container-lowest border border-outline-variant/30 focus:border-secondary-container rounded-xl pl-12 pr-4 text-on-surface text-base placeholder:text-on-surface-variant/40 focus:ring-1 focus:ring-secondary-container/30 transition-all outline-none"
                  id="address-input"
                />
              </div>

              {/* Live Address Autocomplete Suggester */}
              {showSuggestions && suggestions.length > 0 && (
                <div 
                  className="absolute z-50 left-0 w-full mt-2 bg-surface-container border border-outline-variant/40 rounded-xl max-h-60 overflow-y-auto shadow-2xl divide-y divide-outline-variant/20"
                  id="suggestions-dropdown"
                >
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSelectSuggestion(suggestion)}
                      className="w-full text-left px-5 py-3 hover:bg-surface-container-high transition-colors text-sm text-on-surface flex items-center gap-3"
                    >
                      <MapPin className="w-4 h-4 text-secondary-container shrink-0" />
                      <span>{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Informational hint on typing helper */}
              {showSuggestions && inputValue.trim() && suggestions.length === 0 && (
                <div className="absolute z-50 left-0 w-full mt-2 bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-xs text-on-surface-variant flex items-center gap-2">
                  <Info className="w-4 h-4 text-secondary shrink-0" />
                  <span>No se encontraron sugerencias exactas, pero puedes continuar con lo ingresado.</span>
                </div>
              )}
            </div>

            {/* Dynamic Coverage Badges */}
            {successMsg && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/25 text-xs text-emerald-400 animate-in fade-in duration-300">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}
            {errorMsg && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-950/25 border border-red-500/25 text-xs text-red-400 animate-in fade-in duration-300" id="zip-error-banner">
                <ShieldAlert className="w-4.5 h-4.5 text-red-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Indicator Footnote helper */}
            <div className="text-xs text-on-surface-variant flex items-center gap-2 px-1">
              <Info className="w-4 h-3.5 text-secondary shrink-0" />
              <span>DOGA opera con exclusividad premium en el Estado de Florida (FL) para el listado de ZIP codes autorizados.</span>
            </div>

            {/* Submit Action Block */}
            <button
              onClick={handleProceed}
              disabled={!inputValue.trim()}
              className="w-full h-14 bg-secondary-container hover:bg-secondary text-on-secondary font-bold text-lg rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all shadow-lg shadow-secondary-container/20 group"
              id="address-continue-btn"
            >
              <span>Continuar</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Footer subtle brand tagline */}
        <div className="bg-surface-container-lowest/50 px-6 py-4 flex justify-center border-t border-outline-variant/10">
          <div className="flex items-center gap-2 opacity-50 grayscale hover:grayscale-0 transition-all">
            <Compass className="w-4 h-4 text-on-surface-variant" />
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
              DOGA Standard Engineering Protocol
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
