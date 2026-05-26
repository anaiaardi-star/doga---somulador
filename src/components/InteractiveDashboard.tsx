/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  TrendingUp
} from 'lucide-react';
import { ROOF_MATERIALS } from '../types';

interface InteractiveDashboardProps {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  materialId: string;
  squares: number;
  onReset: () => void;
}

export default function InteractiveDashboard({
  fullName,
  email,
  phone,
  address,
  materialId,
  squares,
  onReset
}: InteractiveDashboardProps) {

  const chosenMaterialObj = ROOF_MATERIALS.find(m => m.id === materialId) || ROOF_MATERIALS[0];

  // Price calculations based on engineering data
  const basePricePerSquare = chosenMaterialObj.basePricePerSquare;
  const rawMaterialCost = Math.round(squares * basePricePerSquare * 0.65);
  const laborCost = Math.round(squares * basePricePerSquare * 0.35);
  const discountAmount = 1000;
  const finalPriceMin = Math.max(2500, (rawMaterialCost + laborCost) - discountAmount);
  // Max range includes standard 15% waste margin and permits
  const finalPriceMax = Math.round(finalPriceMin * 1.22);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 md:px-12 py-6 flex flex-col gap-8">
      
      {/* Confirmation Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 text-white hover:shadow-xl transition-all shadow-md shrink-0">
        <div className="flex items-center gap-3.5 text-center sm:text-left">
          <div className="bg-white/20 p-2.5 rounded-full border border-white/30 shrink-0">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-bold tracking-tight">¡Cupo Reservado y Descuento de $1,000 USD Bloqueado con Éxito!</h2>
            <p className="text-xs md:text-sm text-emerald-100 mt-0.5">Hemos enviado la clave de pre-aprobación a tu correo <strong>{email}</strong>.</p>
          </div>
        </div>
      </div>

      {/* Main Report Section (Centered and maximized for gorgeous desktop density) */}
      <section 
        id="report-section"
        className="w-full bg-surface-container/60 border border-outline-variant/15 p-6 md:p-8 rounded-2xl shadow-xl flex flex-col gap-6 bg-no-repeat bg-right-top"
      >
        <div className="flex justify-between items-start border-b border-outline-variant/25 pb-4">
          <div>
            <span className="text-[10px] font-black tracking-widest text-secondary uppercase block">DOGA DIGITAL SPECIFICATION SHEET</span>
            <h1 className="text-xl md:text-2xl font-black text-on-surface uppercase tracking-tight mt-1">
              Reporte de Ahorros para Techos
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-on-surface-variant block">EMISIÓN SPEC: 2026</span>
            <span className="text-[10px] font-mono text-secondary bg-secondary/15 border border-secondary/20 px-2 py-0.5 rounded uppercase mt-1 inline-block">
              Ref: #DOGA-{(Math.floor(Math.random() * 90000) + 10000)}
            </span>
          </div>
        </div>

        {/* Client Details Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm bg-background/50 border border-outline-variant/10 p-4 rounded-xl">
          <div className="space-y-1">
            <p className="text-on-surface-variant"><strong className="text-on-surface select-none">Propietario:</strong> {fullName}</p>
            <p className="text-on-surface-variant"><strong className="text-on-surface select-none">Email:</strong> {email}</p>
            <p className="text-on-surface-variant"><strong className="text-on-surface select-none">Teléfono:</strong> {phone}</p>
          </div>
          <div className="space-y-1">
            <p className="text-on-surface-variant flex items-center gap-1.5"><MapPin className="w-4 h-4 text-secondary-container" />{address}</p>
            <p className="text-on-surface-variant"><strong className="text-on-surface select-none">Material:</strong> {chosenMaterialObj.name}</p>
            <p className="text-on-surface-variant"><strong className="text-on-surface select-none">Área Evaluada:</strong> {squares} Escuadras (Squares)</p>
          </div>
        </div>

        {/* Cost breakdown estimates layout */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase text-primary tracking-widest">Desglose de Costos de Construcción</h3>
          
          <div className="divide-y divide-outline-variant/20 bg-background/25 rounded-xl border border-outline-variant/10">
            
            {/* Item 1: Materials */}
            <div className="flex justify-between items-center p-4">
              <div>
                <h4 className="text-sm font-bold text-on-surface">Manufacturación y Materiales Certificados</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Techería con alta resistencia, barrera de vapor sintética y pre-bordes de goteo.</p>
              </div>
              <span className="font-mono text-sm md:text-base text-on-surface">${rawMaterialCost.toLocaleString()} USD</span>
            </div>

            {/* Item 2: Structural Labor */}
            <div className="flex justify-between items-center p-4">
              <div>
                <h4 className="text-sm font-bold text-on-surface">Montaje e Ingeniería Estructural de Mano de Obra</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Remoción de tejas antiguas, reparación de plywood y clavado con espaciado anti-huracán.</p>
              </div>
              <span className="font-mono text-sm md:text-base text-on-surface">${laborCost.toLocaleString()} USD</span>
            </div>

            {/* Item 3: Promo Discount */}
            <div className="flex justify-between items-center p-4 bg-secondary/5">
              <div>
                <h4 className="text-sm font-bold text-secondary-container flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Bono Exclusivo de Internet (Pre-Aplicado)</span>
                </h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Descuento promocional bloqueado por captación en línea y reserva.</p>
              </div>
              <span className="font-mono text-sm md:text-base text-secondary-container font-black">-${discountAmount.toLocaleString()} USD</span>
            </div>

            {/* Real Total customized cost Range */}
            <div className="flex justify-between items-center p-4 bg-background/70 rounded-b-xl border-t border-outline-variant/30">
              <div>
                <h4 className="text-base font-extrabold text-on-surface text-balance">Presupuesto Estimado Total Convenio</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">Incluye cargos de permisología de Florida, desechos ecológicos y garantía de obra.</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-lg md:text-2.xl text-secondary block font-black">
                  ${finalPriceMin.toLocaleString()} - ${finalPriceMax.toLocaleString()}*
                </span>
                <span className="text-[9px] text-on-surface-variant font-medium uppercase tracking-wider block mt-1">Sujeto a verificación</span>
              </div>
            </div>

          </div>

          {/* Note disclaimer section */}
          <p className="text-[11px] text-on-surface-variant/70 leading-relaxed italic border-l-2 border-outline/35 pl-3">
            *Nota: Este rango es una cotización preliminar automatizada. Para poder emitir la póliza de congelamiento de precio válida por 30 días, un tasador calificado de DOGA Construction debe ejecutar una inspección física o satelital en el domicilio para determinar el desgaste de las vigas y maderas. Un especialista se pondrá en contacto contigo para coordinar la verificación.
          </p>
        </div>

        {/* Core warranties list */}
        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-2 text-xs text-on-surface-variant bg-background/30 p-3 rounded-lg">
            <ShieldCheck className="w-4.5 h-4.5 text-secondary-container mt-0.5 shrink-0" />
            <div>
              <strong className="text-on-surface block mb-0.5">Garantía Doga Premium:</strong>
              Hasta 25 años en mano de obra estructural instalada conforme a códigos de edificación de Florida (NEC/HVHZ).
            </div>
          </div>
          <div className="flex gap-2 text-xs text-on-surface-variant bg-background/30 p-3 rounded-lg">
            <TrendingUp className="w-4.5 h-4.5 text-secondary-container mt-0.5 shrink-0" />
            <div>
              <strong className="text-on-surface block mb-0.5">Aviso de Re-valorización:</strong>
              El nuevo material arquitectónico incrementa el valor comercial neto de tu propiedad un promedio del 15% inmediato.
            </div>
          </div>
        </div>

      </section>

      {/* Trigger to restart estimator */}
      <button
        onClick={onReset}
        className="w-full text-center hover:opacity-80 transition-all font-bold text-xs uppercase tracking-widest text-on-surface-variant hover:text-secondary-container border border-outline-variant/10 hover:border-secondary-container/30 py-4 rounded-xl"
        id="restart-estimator-btn"
      >
        Iniciar Nuevo Presupuesto
      </button>

    </div>
  );
}
