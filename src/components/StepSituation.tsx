/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Wrench, 
  AlertTriangle, 
  CalendarDays, 
  ClipboardCheck, 
  TrendingUp, 
  ArrowLeft, 
  ArrowRight 
} from 'lucide-react';
import { SITUATION_OPTIONS, SituationOption } from '../types';

interface StepSituationProps {
  situationId: string;
  onUpdate: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepSituation({ situationId, onUpdate, onNext, onBack }: StepSituationProps) {
  
  // Helper to render responsive Lucide icons dynamically
  const renderIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-secondary group-hover:scale-110 transition-transform duration-200";
    switch (iconName) {
      case 'Wrench':
        return <Wrench className={iconClass} />;
      case 'AlertTriangle':
        return <AlertTriangle className={iconClass} />;
      case 'CalendarDays':
        return <CalendarDays className={iconClass} />;
      case 'ClipboardCheck':
        return <ClipboardCheck className={iconClass} />;
      case 'TrendingUp':
        return <TrendingUp className={iconClass} />;
      default:
        return <Wrench className={iconClass} />;
    }
  };

  return (
    <main className="min-h-[80vh] pt-6 pb-12 flex flex-col items-center px-4 md:px-8 w-full max-w-2xl mx-auto">
      <div className="w-full flex flex-col gap-6" id="situation-step-container">
        {/* Progress Tracker */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest leading-none">Paso 2 de 7</span>
            <span className="text-xs font-semibold text-on-surface-variant leading-none">Diagnóstico Emocional</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary-container transition-all duration-500 shadow-[0_0_10px_rgba(253,175,0,0.4)]" 
              style={{ width: '28.5%' }} 
            />
          </div>
        </div>

        {/* Heading Section */}
        <div className="mt-2 flex flex-col gap-2">
          <h1 className="text-2xl md:text-3.5xl font-extrabold text-on-surface tracking-tight leading-tight">
            ¿Cuál describe mejor tu situación actual con el techo?
          </h1>
          <p className="text-sm md:text-base font-medium text-on-surface-variant leading-relaxed">
            Esto nos ayuda a entender la urgencia de tu proyecto para darte la mejor atención.
          </p>
        </div>

        {/* Dynamic Selection List */}
        <div className="grid grid-cols-1 gap-3.5 mt-2" id="situation-options-list">
          {SITUATION_OPTIONS.map((option) => {
            const isActive = situationId === option.id;
            return (
              <button
                key={option.id}
                onClick={() => onUpdate(option.id)}
                className={`group flex items-center gap-4 p-5 text-left border rounded-xl transition-all duration-300 focus:outline-none cursor-pointer outline-none ${
                  isActive
                    ? 'border-secondary-container bg-secondary-container/10 shadow-[0_0_15px_rgba(253,175,0,0.1)]'
                    : 'border-outline-variant/20 bg-surface-container-low hover:bg-surface-container-high hover:border-outline-variant/50'
                }`}
                id={`option-card-${option.id}`}
              >
                {/* Icon wrapper */}
                <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg transition-colors duration-300 ${
                  isActive ? 'bg-secondary-container/20 text-secondary' : 'bg-surface-container-highest text-on-surface-variant'
                }`}>
                  {renderIcon(option.iconName)}
                </div>

                {/* Question text */}
                <span className={`text-sm md:text-base font-semibold leading-snug transition-colors duration-200 ${
                  isActive ? 'text-secondary-container' : 'text-on-surface'
                }`}>
                  {option.text}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Actions */}
        <div className="mt-8 flex flex-col-reverse sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-4 text-on-surface-variant hover:text-on-surface font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-outline-variant/30 rounded-xl"
            id="back-to-address-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          
          <button
            onClick={onNext}
            disabled={!situationId}
            className="w-full sm:w-auto px-12 py-4 bg-secondary-container text-on-secondary font-bold text-base rounded-xl shadow-lg shadow-secondary-container/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            id="continue-to-material-btn"
          >
            <span>Continuar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
