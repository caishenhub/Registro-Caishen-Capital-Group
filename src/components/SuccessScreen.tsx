import React from 'react';
import { KYC_EXTERNAL_URL } from '../types/registration';
import { QRCodeCard } from './QRCodeCard';
import { CaishenWaveBackground } from './PhaseIllustrations';

interface SuccessScreenProps {
  codigoRegistro: string;
  nombreCompleto?: string;
  onOpenQR: () => void;
  onReset: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({
  codigoRegistro,
  onOpenQR,
  onReset
}) => {
  return (
    <div className="min-h-screen bg-[#f8fafc] relative flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-x-hidden">
      <CaishenWaveBackground />
      <div className="relative z-10 max-w-[540px] w-full bg-white rounded-3xl sm:rounded-[3rem] shadow-2xl p-5 sm:p-8 md:p-12 text-center animate-fade-in border-b-[10px] sm:border-b-[12px] border-[#1d1c2d] my-2">
        {/* Círculo Verde con Chulito */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#ceff04] rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 md:mb-8 shadow-[0_10px_40px_rgba(206,255,4,0.5)] relative">
          <div className="absolute inset-0 bg-[#ceff04] rounded-full animate-ping opacity-20"></div>
          <i className="fas fa-check text-[#1d1c2d] text-xl sm:text-2xl md:text-3xl"></i>
        </div>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mb-3 sm:mb-4 uppercase tracking-tight">
          Pre-Registro Exitoso
        </h2>

        <div className="bg-slate-50/80 p-3.5 sm:p-4 md:p-5 rounded-2xl sm:rounded-[2rem] mb-4 sm:mb-6 border border-slate-100 shadow-inner">
          <p className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase mb-1 tracking-[0.2em]">
            Folio de reserva asignado
          </p>
          <p className="text-lg sm:text-xl md:text-2xl font-black text-slate-800 font-mono tracking-tighter">
            {codigoRegistro}
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
          <p className="text-slate-500 text-[11px] md:text-[12px] leading-relaxed font-semibold px-1 sm:px-2 md:px-4">
            Su información ha sido encriptada y cargada a nuestro sistema de cumplimiento. Para finalizar el proceso de blindaje institucional, debe completar la validación biométrica obligatoria.
          </p>
        </div>

        {/* QR Code Card for Mobile Biometric Onboarding */}
        <div className="mb-4 sm:mb-6">
          <QRCodeCard
            url={KYC_EXTERNAL_URL}
            folioCode={codigoRegistro}
            title="Continuar Validación en Celular"
            description="Escanee con la cámara de su smartphone para realizar la verificación biométrica y reconocimiento facial."
            badgeLabel="CÓDIGO QR DE BIOMETRÍA"
          />
        </div>

        <div className="flex flex-col space-y-2.5 sm:space-y-3 md:space-y-4">
          <a
            href={KYC_EXTERNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 sm:py-4 md:py-5 px-4 bg-[#ceff04] text-[#1d1c2d] rounded-2xl sm:rounded-[2rem] font-black uppercase tracking-tight md:tracking-[0.18em] text-[11px] md:text-[12px] shadow-[0_20px_50px_-10px_rgba(206,255,4,0.6)] transition-all hover:shadow-[0_25px_60px_-10px_rgba(206,255,4,0.8)] hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center space-x-2 shrink-0"
          >
            <i className="fas fa-fingerprint text-lg md:text-xl shrink-0"></i>
            <span className="text-center leading-tight">Iniciar Validación Biométrica</span>
          </a>

          <button
            type="button"
            onClick={onOpenQR}
            className="w-full py-3 sm:py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl sm:rounded-2xl font-bold uppercase tracking-wider text-[10px] transition-all flex items-center justify-center space-x-2 cursor-pointer"
          >
            <i className="fas fa-qrcode text-slate-500"></i>
            <span>Compartir o Descargar Código QR</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="w-full py-2.5 sm:py-3 text-slate-400 hover:text-slate-600 font-bold uppercase tracking-widest text-[9px] md:text-[10px] transition-colors cursor-pointer"
          >
            Realizar otro registro
          </button>
        </div>

        <div className="mt-5 sm:mt-8 flex justify-center items-center space-x-3 opacity-30">
          <i className="fas fa-lock text-[10px]"></i>
          <span className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em]">
            End-to-End Encrypted
          </span>
        </div>
      </div>
    </div>
  );
};
