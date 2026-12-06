import React from 'react';
import { LOGO_URL, PhaseId } from '../types/registration';
import { CaishenWaveBackground } from './PhaseIllustrations';

interface IntroScreenProps {
  onStart: () => void;
  onResumeDraft?: () => void;
  onResetDraft?: () => void;
  onOpenQR: () => void;
  hasSavedDraft: boolean;
  savedFolio?: string;
  savedPhase?: PhaseId;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({
  onStart,
  onResumeDraft,
  onResetDraft,
  onOpenQR,
  hasSavedDraft,
  savedFolio,
  savedPhase
}) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-[#f8fafc] overflow-hidden animate-fade-in">
      <CaishenWaveBackground />
      <div className="relative z-10 max-w-[720px] w-full max-h-[94vh] bg-white rounded-3xl sm:rounded-[2.5rem] md:rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 overflow-y-auto">
        <div className="p-6 sm:p-10 md:p-14 lg:p-16 text-center">
          <div className="mb-6 sm:mb-10 md:mb-12 flex justify-center animate-bounce-slow">
            <img
              src={LOGO_URL}
              alt="Caishen Capital Group"
              referrerPolicy="no-referrer"
              className="h-12 sm:h-16 md:h-24 object-contain"
            />
          </div>

          <h1 className="text-[22px] sm:text-[30px] md:text-[38px] font-black text-[#1d1c2d] leading-tight mb-5 sm:mb-8 md:mb-10 px-2 tracking-tight md:tracking-tighter uppercase">
            BIENVENIDO A<br />
            <span className="text-[#1d1c2d]">CAISHEN CAPITAL GROUP</span>
          </h1>

          <div className="space-y-4 sm:space-y-6 md:space-y-8 mb-7 sm:mb-10 md:mb-12 px-1 sm:px-4 md:px-10">
            <p className="text-[#64748b] text-[13px] sm:text-[15px] md:text-[17px] leading-relaxed font-semibold">
              Está a punto de iniciar el pre-registro de accionistas, un proceso informativo y de verificación inicial que nos permite conocer su perfil antes de cualquier vinculación formal.
            </p>
            <p className="text-[#94a3b8] text-[11px] sm:text-[13px] md:text-[14px] leading-relaxed font-medium uppercase tracking-wide">
              Verificación de identidad y perfil de inversionista en tiempo real.
            </p>
          </div>

          <div className="px-1 sm:px-4 md:px-10 mb-6 sm:mb-8 md:mb-10 flex flex-col sm:flex-row gap-3 sm:gap-3.5 justify-center">
            <button
              id="btn-access-protocol"
              type="button"
              onClick={onStart}
              className="flex-1 bg-[#ceff04] text-[#1d1c2d] py-5 md:py-6 rounded-2xl md:rounded-3xl font-black uppercase tracking-[0.18em] md:tracking-[0.28em] text-[11px] md:text-[13px] shadow-[0_15px_45px_-10px_rgba(206,255,4,0.6)] transition-all hover:shadow-[0_20px_50px_-10px_rgba(206,255,4,0.8)] hover:-translate-y-1 active:scale-[0.96] flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>ACCEDER AL PROTOCOLO</span>
              <i className="fas fa-arrow-right text-xs"></i>
            </button>

            <button
              id="btn-open-qr-intro"
              type="button"
              onClick={onOpenQR}
              className="sm:w-auto px-6 py-5 md:py-6 bg-[#1d1c2d] hover:bg-slate-800 text-white rounded-2xl md:rounded-3xl font-black uppercase tracking-wider text-[11px] md:text-[12px] transition-all hover:-translate-y-1 active:scale-[0.96] flex items-center justify-center space-x-2 border border-slate-700 shadow-md cursor-pointer"
              title="Generar y escanear código QR de registro"
            >
              <i className="fas fa-qrcode text-[#ceff04] text-base"></i>
              <span>CÓDIGO QR</span>
            </button>
          </div>

          {hasSavedDraft && onResumeDraft && (
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-500">
              <button
                type="button"
                onClick={onResumeDraft}
                className="text-[#1d1c2d] underline underline-offset-4 hover:text-black cursor-pointer"
              >
                Continuar borrador ({savedFolio} · Fase {savedPhase}/5)
              </button>
              {onResetDraft && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onResetDraft}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Descartar
                  </button>
                </>
              )}
            </div>
          )}

          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-12 mb-2 text-[9px] md:text-[10px] font-black text-[#1d1c2d] uppercase tracking-widest opacity-80">
            <span className="flex items-center">
              <i className="fas fa-shield-halved mr-1.5 md:mr-2 text-[#ceff04]/60"></i> SECURITY+
            </span>
            <span className="flex items-center">
              <i className="fas fa-fingerprint mr-1.5 md:mr-2 text-[#ceff04]/60"></i> BIOMETRIC
            </span>
            <span className="flex items-center">
              <i className="fas fa-link mr-1.5 md:mr-2 text-[#ceff04]/60"></i> BLOCKCHAIN-SYNC
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
