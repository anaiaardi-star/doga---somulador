/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowLeft, 
  ArrowRight,
  Home,
  Layers as LayersIcon,
  Maximize,
  Compass
} from 'lucide-react';

interface StepDimensionsProps {
  floors: number;
  footprintArea: number;
  complexity: 'low' | 'medium' | 'high';
  onUpdate: (data: { floors?: number; footprintArea?: number; complexity?: 'low' | 'medium' | 'high' }) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepDimensions({ 
  floors, 
  footprintArea, 
  complexity, 
  onUpdate, 
  onNext, 
  onBack 
}: StepDimensionsProps) {

  // Dynamic SVG parameters for the real-time architectural visualizer
  const getHouseWidth = () => {
    // scale from 1000 (width 120) to 5000 (width 200)
    return 120 + ((footprintArea - 1000) / 4000) * 80;
  };

  const getHouseHeight = () => {
    // 1 floor: 35, 2 floors: 60, 3 floors: 85
    if (floors === 1) return 35;
    if (floors === 2) return 60;
    return 85;
  };

  const getRoofSlopeHeight = () => {
    // low: 10, medium: 25, high: 45
    if (complexity === 'low') return 12;
    if (complexity === 'medium') return 30;
    return 50;
  };

  const houseWidth = getHouseWidth();
  const houseHeight = getHouseHeight();
  const roofHeight = getRoofSlopeHeight();

  // House anchoring positions
  const groundY = 160;
  const houseY = groundY - houseHeight;
  const leftX = (280 - houseWidth) / 2;
  const rightX = leftX + houseWidth;
  const midX = 140;
  const roofY = houseY - roofHeight;

  return (
    <main className="min-h-[80vh] pt-6 pb-12 flex flex-col items-center px-4 md:px-8 w-full max-w-3xl mx-auto">
      <div className="w-full flex flex-col gap-6" id="dimensions-step-container">
        {/* Progress Tracker */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end mb-1">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest leading-none">Paso 4 de 7</span>
            <span className="text-xs font-semibold text-on-surface-variant leading-none">Dimensiones de la Propiedad</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div 
              className="h-full bg-secondary-container transition-all duration-500 shadow-[0_0_10px_rgba(253,175,0,0.4)]" 
              style={{ width: '57.14%' }} 
            />
          </div>
        </div>

        {/* Heading Section */}
        <div className="mt-2 flex flex-col gap-2">
          <h1 className="text-2xl md:text-3.5xl font-extrabold text-on-surface tracking-tight leading-tight">
            ¿Cuáles son las dimensiones de la propiedad?
          </h1>
          <p className="text-sm md:text-base font-medium text-on-surface-variant leading-relaxed">
            Estimamos el área volumétrica ("escuadras" de techado) a partir del footprint de planta, niveles y pendiente.
          </p>
        </div>

        {/* Interactive Layout with Form on Left and Architectural Visualizer SVG on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-2" id="dimensions-layout">
          {/* Form Side */}
          <div className="lg:col-span-7 bg-surface-container/60 border border-outline-variant/15 p-6 rounded-2xl flex flex-col gap-6" id="dimensions-form-box">
            {/* 1. Floors Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <LayersIcon className="w-4 h-4 text-secondary-container" />
                <span>Niveles de la Propiedad</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((num) => {
                  const isActive = floors === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onUpdate({ floors: num })}
                      className={`py-3.5 rounded-xl font-bold text-sm tracking-wide border transition-all ${
                        isActive
                          ? 'bg-secondary-container/20 border-secondary-container text-secondary'
                          : 'bg-background/40 border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/50'
                      }`}
                    >
                      {num === 3 ? '3+ Pisos' : `${num} ${num === 1 ? 'Piso' : 'Pisos'}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Total footprint area Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                  <Maximize className="w-4 h-4 text-secondary-container" />
                  <span>Área de Planta Estimada</span>
                </label>
                <span className="text-sm font-black text-secondary-container tracking-wider">
                  {footprintArea.toLocaleString()} sq ft
                </span>
              </div>
              
              <input 
                type="range" 
                min="1000" 
                max="5000" 
                step="100"
                value={footprintArea}
                onChange={(e) => onUpdate({ footprintArea: parseInt(e.target.value) })}
                className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-secondary"
                id="area-range-slider"
              />
              
              <div className="flex justify-between text-[10px] text-on-surface-variant font-semibold uppercase tracking-wider my-1">
                <span>Pequeño (1,000 sq ft)</span>
                <span>Promedio (~2,500)</span>
                <span>Grande (5,000 sq ft)</span>
              </div>
              
              <p className="text-xs text-on-surface-variant italic select-none">
                *Nota: Representa el área terrestre construida bajo techo, aproximadamente ~{(Math.round(footprintArea * 0.0929)).toLocaleString()} m².
              </p>
            </div>

            {/* 3. Complexity Slider */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-secondary-container" />
                <span>Inclinación / Complejidad Techo</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['low', 'medium', 'high'] as const).map((type) => {
                  const isActive = complexity === type;
                  const labels = {
                    low: 'Baja (Plano)',
                    medium: 'Estándar',
                    high: 'Alta (Empinado)'
                  };
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => onUpdate({ complexity: type })}
                      className={`py-3.5 rounded-xl font-bold text-sm tracking-wide border transition-all ${
                        isActive
                          ? 'bg-secondary-container/20 border-secondary-container text-secondary'
                          : 'bg-background/40 border-outline-variant/20 text-on-surface-variant hover:border-outline-variant/50'
                      }`}
                    >
                      {labels[type]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Real-time Visualizer Side */}
          <div className="lg:col-span-5 bg-background border border-outline-variant/15 p-6 rounded-2xl flex flex-col justify-between items-center relative overflow-hidden text-center max-h-[380px]" id="visualizer-side">
            <div className="w-full text-left z-10">
              <h4 className="text-[10px] font-black uppercase text-secondary tracking-widest">DOGA Render Simulator</h4>
              <p className="text-xs font-medium text-on-surface-variant mt-0.5 select-none">Dimensionamiento volumétrico de obra en tiempo real:</p>
            </div>

            {/* Live Interactive Blueprint SVG */}
            <div className="w-full my-4 flex items-center justify-center shrink-0">
              <svg width="280" height="180" viewBox="0 0 280 180" className="opacity-90">
                {/* Background Grid Pattern */}
                <defs>
                  <pattern id="blueprint-grid" width="14" height="14" patternUnits="userSpaceOnUse">
                    <path d="M 14 0 L 0 0 0 14" fill="none" stroke="rgba(253, 175, 0, 0.15)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="280" height="180" fill="url(#blueprint-grid)" rx="8" />

                {/* Ground plane Line */}
                <line x1="20" y1={groundY} x2="260" y2={groundY} stroke="#ffd393" strokeWidth="2" strokeDasharray="4 4" />

                {/* House Base Box */}
                <rect 
                  x={leftX} 
                  y={houseY} 
                  width={houseWidth} 
                  height={houseHeight} 
                  fill="#19263c" 
                  stroke="#bac7e3" 
                  strokeWidth="2.5" 
                  className="transition-all duration-300" 
                />

                {/* Simulated Windows based on Floors count */}
                {floors >= 1 && (
                  <rect x={midX - 25} y={groundY - 22} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}
                {floors >= 1 && (
                  <rect x={midX + 13} y={groundY - 22} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}
                {floors >= 2 && (
                  <rect x={midX - 25} y={groundY - 50} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}
                {floors >= 2 && (
                  <rect x={midX + 13} y={groundY - 50} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}
                {floors >= 3 && (
                  <rect x={midX - 25} y={groundY - 78} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}
                {floors >= 3 && (
                  <rect x={midX + 13} y={groundY - 78} width={12} height={12} fill="rgba(253,175,0,0.1)" stroke="#ffd393" strokeWidth="1" className="transition-all duration-300" />
                )}

                {/* Front Door */}
                <rect x={midX - 6} y={groundY - 18} width={12} height={18} fill="#0c0c0c" stroke="#bac7e3" strokeWidth="1" />

                {/* Roof Polygon with dynamic parameters */}
                <polygon 
                  points={`${leftX - 8},${houseY} ${midX},${roofY} ${rightX + 8},${houseY}`} 
                  fill="rgba(253,175,0,0.2)" 
                  stroke="#fdaf00" 
                  strokeWidth="3" 
                  className="transition-all duration-300" 
                />

                {/* Vertical Center dimension line */}
                <line x1={midX} y1={roofY} x2={midX} y2={houseY} stroke="#fdaf00" strokeWidth="1" strokeDasharray="2 2" />
                
                {/* Labels in SVG */}
                <text x="140" y="174" fill="#ffd393" fontSize="8" textAnchor="middle" fontWeight="bold">LÍNEA DE ANCLAJE FISICO</text>
              </svg>
            </div>

            {/* Live Visualizer metrics values */}
            <div className="w-full flex justify-between items-center bg-surface-container-low px-4 py-2 border border-outline-variant/10 rounded-lg shrink-0">
              <span className="text-[10px] text-on-surface-variant uppercase font-black tracking-wider flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-secondary-container" />
                <span>Estructura Activa:</span>
              </span>
              <span className="text-xs font-bold text-on-surface">
                {floors} Niv. / {complexity.toUpperCase()} Pitch
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="mt-8 flex flex-col-reverse sm:flex-row gap-4 items-center justify-between">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-4 text-on-surface-variant hover:text-on-surface font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-outline-variant/30 rounded-xl"
            id="back-to-material-btn"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>
          
          <button
            onClick={onNext}
            className="w-full sm:w-auto px-12 py-4 bg-secondary-container text-on-secondary font-bold text-base rounded-xl shadow-lg shadow-secondary-container/10 hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            id="continue-to-urgency-btn"
          >
            <span>Continuar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
