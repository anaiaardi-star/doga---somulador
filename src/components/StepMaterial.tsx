/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Layers, 
  ShieldAlert, 
  Grid, 
  Maximize2, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { ROOF_MATERIALS, RoofMaterial } from '../types';

interface StepMaterialProps {
  materialId: string;
  onUpdate: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepMaterial({ materialId, onUpdate, onNext, onBack }: StepMaterialProps) {
  
  // Helper to render responsive Lucide icons dynamically
  const renderIcon = (iconName: string) => {
    const iconClass = "w-6 h-6 text-secondary shrink-0";
    switch (iconName) {
      case 'Layers':
        return <Layers className={iconClass} />;
      case 'ShieldAlert':
        return <ShieldAlert className={iconClass} />;
      case 'Grid':
        return <Grid className={iconClass} />;
      case 'Maximize2':
        return <Maximize2 className={iconClass} />;
      default:
        return <Layers className={iconClass} />;
    }
  };

  return (
    <main className="min-h-[80vh] pt-6 pb-12 flex flex-col items-center px-4 md:px-8 w-full max-w-3xl mx-auto">
      <div className="w-full flex flex-col gap-6" id="material-step-container">
        {/* Progress Tracker */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest leading-none">Paso 3 de 7</span>
            <span className="text-xs font-semibold text-on-surface-variant leading-none">Análisis Estético</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary-container transition-all duration-500 shadow-[0_0_10px_rgba(253,175,0,0.4)]" 
              style={{ width: '42.85%' }} 
            />
          </div>
        </div>

        {/* Heading Section */}
        <div className="mt-2 flex flex-col gap-2">
          <h1 className="text-2xl md:text-3.5xl font-extrabold text-on-surface tracking-tight leading-tight">
            ¿Qué material prefieres para tu nuevo techo?
          </h1>
          <p className="text-sm md:text-base font-medium text-on-surface-variant leading-relaxed">
            Cada material cuenta con coeficientes térmicos particulares y garantías reglamentarias ante tormentas en Florida.
          </p>
        </div>

        {/* Material Selection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2" id="material-options-grid">
          {ROOF_MATERIALS.map((material) => {
            const isActive = materialId === material.id;
            return (
              <button
                key={material.id}
                onClick={() => onUpdate(material.id)}
                className={`group flex flex-col p-6 text-left border rounded-xl transition-all duration-300 focus:outline-none cursor-pointer outline-none relative overflow-hidden ${
                  isActive
                    ? 'border-secondary-container bg-secondary-container/10'
                    : 'border-outline-variant/20 bg-surface-container-low hover:bg-surface-container-high hover:border-outline-variant/50'
                }`}
                id={`material-card-${material.id}`}
              >
                {/* Visual Indicator Pill */}
                {isActive && (
                  <span className="absolute top-4 right-4 bg-secondary-container/20 text-secondary border border-secondary-container/35 px-2.5 py-1 text-[10px] uppercase font-black rounded-lg flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Seleccionado</span>
                  </span>
                )}

                {/* Card Title Block */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                    isActive ? 'bg-secondary-container/25 text-secondary' : 'bg-surface-container-highest text-on-surface-variant'
                  }`}>
                    {renderIcon(material.iconName)}
                  </div>
                  <div>
                    <h3 className={`text-base md:text-lg font-bold leading-none ${
                      isActive ? 'text-secondary-container' : 'text-on-surface'
                    }`}>
                      {material.name}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs md:text-sm text-on-surface-variant mb-4 leading-relaxed line-clamp-2">
                  {material.description}
                </p>

                {/* Horizontal divider */}
                <div className="h-px w-full bg-outline-variant/20 my-2" />

                {/* Benefits List */}
                <div className="space-y-2 mt-2">
                  <span className="text-[10px] font-black uppercase text-on-surface-variant tracking-wider block">Ventajas Clave:</span>
                  {material.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-on-surface-variant">
                      <ShieldCheck className="w-4 h-4 text-secondary-container shrink-0 mt-0.5" />
                      <span className="leading-tight">{benefit}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Actions */}
        <div className="mt-8 flex flex-col-reverse sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-4 text-on-surface-variant hover:text-on-surface font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-outline-variant/30 rounded-xl"
            id="back-to-situation-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          
          <button
            onClick={onNext}
            disabled={!materialId}
            className="w-full sm:w-auto px-12 py-4 bg-secondary-container text-on-secondary font-bold text-base rounded-xl shadow-lg shadow-secondary-container/10 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            id="continue-to-dimensions-btn"
          >
            <span>Continuar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
