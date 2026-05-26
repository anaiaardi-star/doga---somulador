/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, PhoneCall } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import StepAddress from './components/StepAddress';
import StepSituation from './components/StepSituation';
import StepMaterial from './components/StepMaterial';
import StepDimensions from './components/StepDimensions';
import StepUrgency from './components/StepUrgency';
import StepAnalysis from './components/StepAnalysis';
import StepLeadForm from './components/StepLeadForm';
import InteractiveDashboard from './components/InteractiveDashboard';
import { AppState, ROOF_MATERIALS, SITUATION_OPTIONS, URGENCY_OPTIONS } from './types';

// Baseline developer states
const initialAppState: AppState = {
  currentStep: 1,
  address: '',
  situation: '',
  material: '',
  floors: 1,
  footprintArea: 2500,
  complexity: 'medium',
  urgency: '',
  fullName: '',
  email: '',
  phone: '',
  squares: 0,
  completed: false,
  scheduledDate: '',
  scheduledTime: ''
};

export default function App() {
  const [state, setState] = useState<AppState>(initialAppState);
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactFormSubmitted, setContactFormSubmitted] = useState(false);
  const [contactNotes, setContactNotes] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  // Handle parameter updating for modular form fields
  const handleUpdate = (updates: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const handleNextStep = () => {
    setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
  };

  const handleBackStep = () => {
    setState((prev) => ({ ...prev, currentStep: Math.max(1, prev.currentStep - 1) }));
  };

  const handleReset = () => {
    if (window.confirm('¿Deseas corregir tu presupuesto e iniciar el cotizador desde el inicio?')) {
      setState(initialAppState);
    }
  };

  const handleDirectReset = () => {
    setState(initialAppState);
  };

  const handleSubmitLead = async () => {
    // Look up human-friendly labels for selected choices
    const chosenMaterialObj = ROOF_MATERIALS.find(m => m.id === state.material) || ROOF_MATERIALS[0];
    const chosenSituationObj = SITUATION_OPTIONS.find(s => s.id === state.situation);
    const chosenUrgencyObj = URGENCY_OPTIONS.find(u => u.id === state.urgency);

    // Dynamic cost range calculation (matches InteractiveDashboard exactly)
    const basePricePerSquare = chosenMaterialObj?.basePricePerSquare || 350;
    const rawMaterialCost = Math.round(state.squares * basePricePerSquare * 0.65);
    const laborCost = Math.round(state.squares * basePricePerSquare * 0.35);
    const discountAmount = 1000;
    const finalPriceMin = Math.max(2500, (rawMaterialCost + laborCost) - discountAmount);
    const finalPriceMax = Math.round(finalPriceMin * 1.22);

    const webhookPayload = {
      timestamp: new Date().toISOString(),
      fullName: state.fullName,
      email: state.email,
      phone: state.phone,
      address: state.address,
      squares: state.squares,
      floors: state.floors,
      footprintAreaSqFt: state.footprintArea,
      complexity: state.complexity,
      situation: {
        id: state.situation,
        text: chosenSituationObj ? chosenSituationObj.text : state.situation
      },
      material: {
        id: state.material,
        name: chosenMaterialObj ? chosenMaterialObj.name : state.material,
        basePricePerSquare: basePricePerSquare
      },
      urgency: {
        id: state.urgency,
        title: chosenUrgencyObj ? chosenUrgencyObj.title : state.urgency,
        timeframe: chosenUrgencyObj ? chosenUrgencyObj.timeframe : '',
        description: chosenUrgencyObj ? chosenUrgencyObj.description : ''
      },
      results: {
        rawMaterialCostUSD: rawMaterialCost,
        laborCostUSD: laborCost,
        discountAmountUSD: discountAmount,
        finalPriceMinUSD: finalPriceMin,
        finalPriceMaxUSD: finalPriceMax,
        formattedRange: `$${finalPriceMin.toLocaleString()} - $${finalPriceMax.toLocaleString()} USD`
      }
    };

    try {
      const response = await fetch('https://n8n.ardi.group/webhook/doga-datos-simulador', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(webhookPayload)
      });
      
      if (!response.ok) {
        console.warn('Webhook request failed with status:', response.status);
      }
    } catch (err) {
      console.error('Failed to submit lead data to webhook:', err);
    }

    // Always transition to step 8 so user gets their experience immediately
    setState((prev) => ({ ...prev, completed: true, currentStep: 8 }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactPhone.trim() || !contactName.trim()) return;
    setContactFormSubmitted(true);
    setTimeout(() => {
      setContactFormSubmitted(false);
      setShowContactModal(false);
      setContactNotes('');
      setContactName('');
      setContactPhone('');
    }, 2500);
  };

  // Render current active step
  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <StepAddress 
            address={state.address} 
            onUpdate={(addr) => handleUpdate({ address: addr })} 
            onNext={handleNextStep} 
          />
        );
      case 2:
        return (
          <StepSituation 
            situationId={state.situation} 
            onUpdate={(sitId) => handleUpdate({ situation: sitId })} 
            onNext={handleNextStep} 
            onBack={handleBackStep} 
          />
        );
      case 3:
        return (
          <StepMaterial 
            materialId={state.material} 
            onUpdate={(matId) => handleUpdate({ material: matId })} 
            onNext={handleNextStep} 
            onBack={handleBackStep} 
          />
        );
      case 4:
        return (
          <StepDimensions 
            floors={state.floors} 
            footprintArea={state.footprintArea} 
            complexity={state.complexity} 
            onUpdate={(dims) => handleUpdate(dims)} 
            onNext={handleNextStep} 
            onBack={handleBackStep} 
          />
        );
      case 5:
        return (
          <StepUrgency 
            urgencyId={state.urgency} 
            onUpdate={(urgId) => handleUpdate({ urgency: urgId })} 
            onNext={handleNextStep} 
            onBack={handleBackStep} 
          />
        );
      case 6:
        return (
          <StepAnalysis 
            address={state.address}
            floors={state.floors} 
            footprintArea={state.footprintArea} 
            complexity={state.complexity} 
            onNext={(computedSquares) => {
              handleUpdate({ squares: computedSquares });
              handleNextStep();
            }} 
            onBack={handleBackStep} 
          />
        );
      case 7:
        return (
          <StepLeadForm 
            address={state.address} 
            fullName={state.fullName} 
            email={state.email} 
            phone={state.phone} 
            onUpdate={(lead) => handleUpdate(lead)} 
            onSubmit={handleSubmitLead} 
            onBack={handleBackStep} 
          />
        );
      case 8:
        return (
          <InteractiveDashboard 
            fullName={state.fullName} 
            email={state.email} 
            phone={state.phone} 
            address={state.address} 
            materialId={state.material} 
            squares={state.squares} 
            onReset={handleDirectReset} 
          />
        );
      default:
        return (
          <StepAddress 
            address={state.address} 
            onUpdate={(addr) => handleUpdate({ address: addr })} 
            onNext={handleNextStep} 
          />
        );
    }
  };

  const handleLegalTrigger = (type: string) => {
    let message = '';
    if (type === 'privacy') {
      message = "Política de Privacidad Integral de DOGA:\n\nTu privacidad es fundamental. Los datos recopilados en este cotizador se utilizan estrictamente para realizar el pre-dimensionamiento de tu techo en Florida y adjudicar el bono de descuento de $1,000 USD. No transferimos tus registros a terceros con fines publicitarios.";
    } else if (type === 'terms') {
      message = "Términos de Servicio de DOGA Construction:\n\nEste cotizador arroja estimaciones digitales referenciales y preliminares basadas en el metraje terrestre. Las cotizaciones definitivas de materiales y mano de obra exigen un diagnóstico físico o satelital firmado por un inspector registrado.";
    } else if (type === 'license') {
      message = "Información de Licencia de DOGA Construction FL:\n\nEstamos registrados ante el DBPR (Department of Business and Professional Regulation) del Estado de Florida.\n\nNúmero de Certificación de Contratista de Techos Activo:\nLIC: CCC1331899\n\nContamos con Póliza Completa de Daños y Seguro de Compensación Laboral contra Accidentes.";
    }
    alert(message);
  };

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container">
      
      {/* Top Navbar */}
      <Header 
        onReset={handleDirectReset} 
        onContactClick={() => setShowContactModal(true)} 
      />

      {/* Main content viewport space */}
      <div className="flex-grow pt-[130px] pb-12 flex flex-col justify-center">
        {renderStep()}
      </div>

      {/* Bottom Footer block */}
      <Footer onLegalClick={handleLegalTrigger} />

      {/* Responsive Contact us / Support Modal */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-surface-container border border-outline-variant/35 p-6 rounded-2xl shadow-3xl text-left">
            <button 
              onClick={() => { setShowContactModal(false); setContactFormSubmitted(false); }}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1.5 focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {!contactFormSubmitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-secondary-container/20 p-2 text-secondary-container rounded-lg">
                    <PhoneCall className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-on-surface uppercase tracking-tight">Atención Telefónica FL</h3>
                    <p className="text-xs text-on-surface-variant">Llama gratis al +1 (305) 555-DOGA o envíanos tus datos.</p>
                  </div>
                </div>

                <div className="h-px bg-outline-variant/20" />

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-on-surface-variant tracking-wider">Tu Nombre</label>
                  <input 
                    type="text" 
                    required 
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Ej: Pedro Morales"
                    className="w-full h-11 bg-background border border-outline-variant/30 rounded-lg px-3.5 text-xs text-on-surface outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-on-surface-variant tracking-wider">Número de Teléfono</label>
                  <input 
                    type="tel" 
                    required 
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+1 (305) 000-0000"
                    className="w-full h-11 bg-background border border-outline-variant/30 rounded-lg px-3.5 text-xs text-on-surface outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-on-surface-variant tracking-wider">Notas o Urgencia (Opcional)</label>
                  <textarea 
                    value={contactNotes}
                    onChange={(e) => setContactNotes(e.target.value)}
                    placeholder="Goteras activas, inspección por seguro..."
                    className="w-full h-20 bg-background border border-outline-variant/30 rounded-lg p-3 text-xs text-on-surface outline-none resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full h-12 bg-secondary-container hover:bg-secondary text-on-secondary font-bold text-xs uppercase tracking-widest rounded-xl transition-all"
                >
                  Solicitar Llamada Directa
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/10">
                  <PhoneCall className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="text-base font-extrabold text-secondary-container uppercase tracking-tight">¡Llamada Solicitada!</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed px-2">Hemos derivado tu solicitud de contacto técnico a la central DOGA en Orlando/Miami. Un especialista asignado a tu zona de Florida te marcará telefónicamente en los próximos 15 minutos.</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
