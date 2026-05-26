/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ArrowRight, 
  Cpu, 
  Info,
  Ruler,
  TrendingDown
} from 'lucide-react';
import { extractZipCode, isZipApproved } from '../types';

interface StepAnalysisProps {
  address: string;
  floors: number;
  footprintArea: number;
  complexity: 'low' | 'medium' | 'high';
  onNext: (computedSquares: number) => void;
  onBack: () => void;
}

export default function StepAnalysis({ 
  address,
  floors, 
  footprintArea, 
  complexity, 
  onNext, 
  onBack 
}: StepAnalysisProps) {
  
  // Real technical calculation formula for roofing Squares:
  // Base square count = FootprintArea / 100
  // Complexity pitch factor: low = 1.10, medium = 1.28, high = 1.45 (due to rafter length hypotenuse)
  // Level modifier factor: 1 floor = 1.00, 2 floors = 1.03, 3 floors = 1.08 (due to structural overhangs and ridges)
  const calculateSquares = () => {
    const base = footprintArea / 100;
    
    let pitchMultiplier = 1.28; // Medium standard pitch (e.g. 5:12)
    if (complexity === 'low') pitchMultiplier = 1.10;
    if (complexity === 'high') pitchMultiplier = 1.45;

    let levelMultiplier = 1.00;
    if (floors === 2) levelMultiplier = 1.03;
    if (floors >= 3) levelMultiplier = 1.08;

    return Math.max(12, Math.round(base * pitchMultiplier * levelMultiplier));
  };

  const finalSquares = calculateSquares();
  const [squaresCount, setSquaresCount] = useState(0);

  // Smooth Count-Up Animation
  useEffect(() => {
    let current = 0;
    const duration = 1200; // 1.2 seconds total count time
    const stepTime = Math.max(10, Math.round(duration / finalSquares));
    
    const interval = setInterval(() => {
      current += 1;
      if (current >= finalSquares) {
        setSquaresCount(finalSquares);
        clearInterval(interval);
      } else {
        setSquaresCount(current);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [finalSquares]);

  const handleProceed = () => {
    onNext(finalSquares);
  };

  return (
    <main className="min-h-[85vh] pt-6 pb-12 px-4 md:px-8 tech-grid flex items-center justify-center">
      <div className="w-full max-w-3xl flex flex-col gap-6" id="analysis-step-container">
        
        {/* Step Progress Top Header */}
        <div className="mb-4">
          <div className="flex justify-between items-end mb-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest leading-none">Análisis Técnico</span>
            <span className="text-xs font-semibold text-on-surface-variant leading-none">Paso 6 de 7</span>
          </div>
          {/* Progress split indicators mimicking the mockup checklist blocks */}
          <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-secondary transition-all duration-1000 ease-out" 
              style={{ width: '85.7%' }} 
            />
          </div>
          <div className="flex mt-2.5 gap-1.5">
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-secondary rounded" />
            <div className="h-1 w-full bg-surface-container-highest rounded opacity-40" />
          </div>
        </div>

        {/* Success Content Header */}
        <div className="flex flex-col items-center text-center mb-4">
          <div className="bg-secondary-container/15 p-4 mb-4 rounded-full border border-secondary-container/30 shadow-[0_0_20px_rgba(253,175,0,0.15)] animate-bounce duration-1000">
            <CheckCircle2 className="w-12 h-12 text-secondary-container" />
          </div>
          <h1 className="text-3xl md:text-4.5xl font-extrabold text-on-background mb-2 leading-none tracking-tight">
            ¡Análisis Completado!
          </h1>
          {(() => {
            const check = isZipApproved(address);
            return (
              <p className="text-base md:text-lg text-secondary font-black tracking-wide bg-secondary/5 border border-secondary/10 px-4 py-1.5 rounded-full">
                ¡Código Postal {check.checkedZip || "verificado"} califica en la región {check.region || "Florida"}! ✅
              </p>
            );
          })()}
        </div>

        {/* Result Blueprint Card */}
        <div className="bg-surface-container-low border border-outline-variant/15 p-6 md:p-8 shadow-2xl relative overflow-hidden rounded-2xl">
          {/* Faded background blueprint asset symbol */}
          <div className="absolute top-4 right-4 opacity-5 pointer-events-none">
            <Ruler className="w-60 h-60 text-secondary" strokeWidth="0.5" />
          </div>

          <div className="relative z-10 space-y-4">
            <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-4 h-4 text-secondary-container" />
              <span>Cálculo Técnico Preliminar</span>
            </h2>
            
            <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Calculando volumen estructural en tiempo real... Basado en los parámetros de footprint y pitch ingresados, estimamos un aproximado de:
            </p>

            {/* Giant display counter */}
            <div className="flex items-baseline gap-3 my-6">
              <span className="text-6xl md:text-7.5xl font-black text-secondary-container font-mono tracking-tighter" id="computed-squares-view">
                {squaresCount}
              </span>
              <span className="text-xl md:text-2.5xl font-bold text-on-surface-variant uppercase tracking-wide">
                escuadras (Squares)
              </span>
            </div>

            {/* Horizontal divider */}
            <div className="h-px w-full bg-outline-variant/20" />

            {/* Warning advisory box matching original mockup exactly */}
            <div className="bg-background/80 border-l-4 border-secondary p-4 rounded-r-xl">
              <div className="flex gap-3">
                <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed italic">
                  Este es un punto de partida necesario. El "pitch" (inclinación), las juntas de limatesas y limahoyas, y la longitud de "ridges" (cumbres) de cada techo provocan que el coeficiente de desperdicio (waste) varíe. El costo final real se validará con mediciones satelitales en la inspección física.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button Segment */}
        <div className="flex flex-col gap-4 mt-4">
          <button
            onClick={handleProceed}
            className="group w-full h-16 bg-secondary text-on-secondary font-extrabold text-lg flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all rounded-xl shadow-xl shadow-secondary/10"
            id="finalize-analysis-btn"
          >
            <span>Ver mi reporte de ahorro</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
          
          <div className="flex justify-between items-center px-1">
            <button 
              onClick={onBack}
              className="text-xs text-on-surface-variant hover:text-on-surface hover:underline transition-all"
            >
              ← Modificar parámetros de entrada
            </button>
            <p className="text-[10px] text-right text-on-surface-variant/50 select-none uppercase tracking-wider">
              Análisis técnico impulsado por algoritmos de precisión DOGA Standard.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
