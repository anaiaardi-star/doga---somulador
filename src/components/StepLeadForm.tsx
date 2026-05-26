/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Lock, 
  TrendingDown, 
  Clock, 
  ArrowRight,
  ShieldAlert,
  ArrowLeft,
  Loader2
} from 'lucide-react';

interface StepLeadFormProps {
  address: string;
  fullName: string;
  email: string;
  phone: string;
  onUpdate: (data: { fullName: string; email: string; phone: string }) => void;
  onSubmit: () => Promise<void> | void;
  onBack: () => void;
}

export default function StepLeadForm({ 
  address, 
  fullName, 
  email, 
  phone, 
  onUpdate, 
  onSubmit, 
  onBack 
}: StepLeadFormProps) {

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper to extract city beautifully from user address
  const getCityFromAddress = (addr: string) => {
    if (!addr) return "Miami, FL";
    const parts = addr.split(',');
    if (parts.length >= 2) {
      const cityPart = parts[parts.length - 2].trim();
      const statePart = parts[parts.length - 1].trim();
      // If it resembles standard US structure like "Miami Beach, FL 33139" -> return "Miami Beach, FL"
      if (statePart.toUpperCase().includes("FL") || statePart.toUpperCase().includes("FLORIDA")) {
        return `${cityPart}, FL`;
      }
      return `${cityPart}, FL`;
    }
    // fallback if no commas present
    if (addr.toLowerCase().includes("orlando")) return "Orlando, FL";
    if (addr.toLowerCase().includes("tampa")) return "Tampa, FL";
    if (addr.toLowerCase().includes("key west")) return "Key West, FL";
    if (addr.toLowerCase().includes("fort lauderdale")) return "Fort Lauderdale, FL";
    return "Miami, FL";
  };

  const projectCity = getCityFromAddress(address);

  // Validate form credentials
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const errors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      errors.fullName = "El nombre completo es requerido.";
    } else if (fullName.trim().split(' ').length < 2) {
      errors.fullName = "Por favor ingresa nombre y apellido.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errors.email = "El correo electrónico es requerido.";
    } else if (!emailRegex.test(email.trim())) {
      errors.email = "Ingresa un correo electrónico válido.";
    }

    // Phone standard check. Standard US (555) 000-0000 or general
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      errors.phone = "El teléfono celular es requerido.";
    } else if (phoneDigits.length < 10) {
      errors.phone = "Ingresa un número telefónico de 10 dígitos.";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);
    try {
      await onSubmit();
    } catch (err) {
      console.error("Submission failed: ", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-grow pt-4 pb-12 px-4 md:px-8 max-w-5xl mx-auto w-full flex flex-col items-center industrial-check-bg">
      
      {/* Progress Bar Container */}
      <div className="w-full max-w-2xl mt-4">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-bold text-secondary-container uppercase tracking-widest">Step 7 of 7</span>
          <span className="text-xs font-medium text-on-surface-variant uppercase tracking-widest">¡Completado!</span>
        </div>
        <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
          <div 
            className="h-full bg-secondary-container transition-all duration-1000 ease-out" 
            style={{ width: '100%' }} 
          />
        </div>
      </div>

      {/* Success Header & Introduction */}
      <section className="text-center mt-8 max-w-3xl">
        <div className="inline-flex items-center justify-center p-4 bg-secondary-container/10 border border-secondary-container/20 rounded-full mb-4">
          <CheckCircle2 className="w-10 h-10 text-secondary-container" />
        </div>
        <h1 className="text-2.5xl md:text-4.5xl font-extrabold text-on-background mb-3 tracking-tight leading-none text-balance">
          ¡Área Calificada! <span className="text-secondary">Hemos reservado tu espacio.</span>
        </h1>
        <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
          Para asegurar tu cupo de instalación, tarifa congelada de mano de obra en <span className="text-on-surface font-semibold underline decoration-secondary decoration-2">{projectCity}</span> y aplicar tu bono de descuento de <strong className="text-secondary-container font-black">$1,000 USD</strong>, completa tu registro.
        </p>
      </section>

      {/* Form Bento Grid Layout */}
      <div className="mt-8 w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch" id="step-7-grid">
        
        {/* Lead Form Container */}
        <div className="md:col-span-7 bg-surface-container p-6 md:p-8 rounded-2xl border border-outline-variant/15 shadow-2.5xl flex flex-col justify-between">
          <form onSubmit={handleFormSubmit} className="space-y-5" noValidate>
            
            {/* Input Nombre */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-on-surface-variant tracking-wider uppercase pl-0.5">
                Nombre Completo
              </label>
              <input 
                type="text"
                value={fullName}
                disabled={isSubmitting}
                onChange={(e) => {
                  onUpdate({ fullName: e.target.value, email, phone });
                  if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: "" });
                }}
                placeholder="Ej: Juan Pérez"
                className={`w-full h-14 bg-background border rounded-xl px-4 text-base text-on-surface placeholder:text-on-surface-variant/35 focus:ring-1 focus:ring-secondary-container focus:border-secondary-container transition-all outline-none disabled:opacity-50 ${
                  formErrors.fullName ? 'border-red-500' : 'border-outline-variant/30'
                }`}
                id="fullName"
              />
              {formErrors.fullName && (
                <p className="text-xs text-red-400 pl-1">{formErrors.fullName}</p>
              )}
            </div>

            {/* Input Correo */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-on-surface-variant tracking-wider uppercase pl-0.5">
                Correo Electrónico
              </label>
              <input 
                type="email"
                value={email}
                disabled={isSubmitting}
                onChange={(e) => {
                  onUpdate({ fullName, email: e.target.value, phone });
                  if (formErrors.email) setFormErrors({ ...formErrors, email: "" });
                }}
                placeholder="juan@ejemplo.com"
                className={`w-full h-14 bg-background border rounded-xl px-4 text-base text-on-surface placeholder:text-on-surface-variant/35 focus:ring-1 focus:ring-secondary-container focus:border-secondary-container transition-all outline-none disabled:opacity-50 ${
                  formErrors.email ? 'border-red-500' : 'border-outline-variant/30'
                }`}
                id="email"
              />
              {formErrors.email && (
                <p className="text-xs text-red-400 pl-1">{formErrors.email}</p>
              )}
            </div>

            {/* Input Celular */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-on-surface-variant tracking-wider uppercase pl-0.5">
                Teléfono de contacto
              </label>
              <input 
                type="tel"
                value={phone}
                disabled={isSubmitting}
                onChange={(e) => {
                  onUpdate({ fullName, email, phone: e.target.value });
                  if (formErrors.phone) setFormErrors({ ...formErrors, phone: "" });
                }}
                placeholder="+1 (555) 000-0000"
                className={`w-full h-14 bg-background border rounded-xl px-4 text-base text-on-surface placeholder:text-on-surface-variant/35 focus:ring-1 focus:ring-secondary-container focus:border-secondary-container transition-all outline-none disabled:opacity-50 ${
                  formErrors.phone ? 'border-red-500' : 'border-outline-variant/30'
                }`}
                id="phone"
              />
              {formErrors.phone && (
                <p className="text-xs text-red-400 pl-1">{formErrors.phone}</p>
              )}
            </div>

            {/* Submit Savings Button */}
            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full h-16 bg-secondary-container hover:bg-secondary text-on-secondary font-extrabold text-base rounded-xl flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.98] transition-all shadow-lg shadow-secondary-container/10 group mt-4 shrink-0 disabled:opacity-75 disabled:cursor-wait disabled:hover:scale-100"
              id="submit-lead-btn"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Procesando su reporte de ahorro...</span>
                </>
              ) : (
                <>
                  <span>Ver mi reporte de ahorro</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Back Trigger */}
          <button 
            type="button"
            onClick={onBack}
            className="text-xs font-semibold text-on-surface-variant/70 hover:text-on-surface transition-colors mt-4 self-start flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver a análisis técnico</span>
          </button>
        </div>

        {/* Dynamic Trust Sidebar Column matching original mockup exactly */}
        <div className="md:col-span-5 flex flex-col justify-between gap-4">
          
          {/* Privacy Guarantee card */}
          <div className="bg-primary-container p-5 rounded-2xl border border-primary/10 flex flex-col gap-2">
            <h3 className="text-xs font-extrabold text-primary flex items-center gap-2 uppercase tracking-wide">
              <Lock className="w-4 h-4" />
              <span>PRIVACIDAD GARANTIZADA</span>
            </h3>
            <p className="text-xs md:text-sm text-on-primary-container leading-relaxed">
              No compartimos tus datos con terceros. Solo utilizaremos esta información para procesar tu pre-aprobación del bono de ahorro y coordinar tu reporte.
            </p>
          </div>

          {/* Frozen Price Inflation Defense Card */}
          <div className="bg-surface-container-highest p-5 rounded-2xl border border-outline-variant/20 relative overflow-hidden group flex flex-col gap-2">
            <div className="relative z-10">
              <h3 className="text-xs font-extrabold text-secondary-container flex items-center gap-2 uppercase tracking-wide">
                <TrendingDown className="w-4 h-4" />
                <span>PRECIO CONGELADO</span>
              </h3>
              <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                Al asegurar tu espacio en el programa, <span className="text-on-surface font-bold">congelas el precio actual de materiales por 30 días</span>, protegiéndote contra la volatilidad inflacionaria del mercado de construcción.
              </p>
            </div>
            {/* Soft background clock element */}
            <div className="absolute -right-6 -bottom-6 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-300 pointer-events-none">
              <Clock className="w-32 h-32 text-on-surface" />
            </div>
          </div>

          {/* Virtual Project Agent Profile */}
          <div className="flex items-center gap-4 px-3 py-2 bg-background/30 border border-outline-variant/10 rounded-xl">
            <div className="relative">
              <img 
                alt="Agente de Proyecto DOGA" 
                className="w-12 h-12 rounded-full object-cover border-2 border-secondary-container shrink-0" 
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFvwfMv7FTEVcn5XwZGoIBHKfshjhl6B2tZZA8vLZF5so8KC2dDXBBKrr9iDPW0jq6UdMlljY1IuT-yXT1AjGOChg0qC3z9fNXT2CHHPKLojv4Nr0cBHLeG7L3KycNsm7YQi0geTDssrWg5PNYke77EZLZs4XUlN4DDr3Pvrs2gMfBLYYzlcak0F1qm6nUpvIRpPqK2CrnFH-A_Reqk_IBpNNpGSFqJ_QhJZmpiy5qN9W7Glbp0u-lx2sL4U7oMk_qKqKevhH4cPi6" 
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-background rounded-full" />
            </div>
            <div>
              <p className="text-xs font-bold text-on-surface leading-tight">Agente de Proyecto</p>
              <p className="text-[10px] sm:text-xs text-on-surface-variant leading-none">Disponible ahora para revisión de datos</p>
            </div>
          </div>

        </div>
      </div>

      {/* Trust Builder Footnote */}
      <p className="mt-8 text-[11px] md:text-xs text-on-surface-variant text-center max-w-xl italic opacity-75">
        "DOGA Construction ha transformado más de 500 propiedades en Florida con precisión quirúrgica, licencias reglamentarias y honestidad estructural."
      </p>

    </main>
  );
}
