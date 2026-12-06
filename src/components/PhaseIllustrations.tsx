import React from 'react';
import { PhaseId } from '../types/registration';

/**
 * Ondas fluidas sutiles de fondo inspiradas en la web oficial de Caishen Capital Group.
 */
export const CaishenWaveBackground: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
    <svg
      viewBox="0 0 1440 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className="w-full h-full opacity-95"
    >
      {/* Left & bottom flowing contour waves */}
      {Array.from({ length: 14 }).map((_, i) => {
        const offset = i * 18;
        return (
          <path
            key={`wave-a-${i}`}
            d={`M-120 ${540 + offset} C 240 ${360 + offset * 0.7}, 540 ${760 - offset * 0.6}, 960 ${550 + offset * 0.5} C 1220 ${420 + offset * 0.4}, 1360 ${220 + offset * 0.8}, 1560 ${350 + offset}`}
            stroke="#c7d2fe"
            strokeWidth="1.65"
            strokeOpacity={Math.max(0.25, 0.82 - i * 0.035)}
          />
        );
      })}
      {/* Upper subtle counter-curves */}
      {Array.from({ length: 9 }).map((_, i) => {
        const offset = i * 22;
        return (
          <path
            key={`wave-b-${i}`}
            d={`M-80 ${200 + offset} C 320 ${90 + offset * 0.5}, 720 ${330 - offset * 0.5}, 1520 ${140 + offset}`}
            stroke="#cbd5e1"
            strokeWidth="1.4"
            strokeOpacity={Math.max(0.22, 0.68 - i * 0.04)}
          />
        );
      })}
    </svg>
  </div>
);

/**
 * Ilustraciones vectoriales por fase en el estilo lineal (#1d1c2d + #ceff04) de la web de Caishen.
 */
export const PhaseIllustration: React.FC<{ phase: PhaseId; compact?: boolean }> = ({
  phase,
  compact = false
}) => {
  const sizeClass = compact
    ? 'w-28 h-20 2xl:w-32 2xl:h-24'
    : 'w-36 h-24 sm:w-44 sm:h-28 md:w-52 md:h-34';

  switch (phase) {
    case 1:
      // Canal de Atención y Conexión Asesor-Inversionista
      return (
        <svg viewBox="0 0 240 150" fill="none" className={sizeClass} aria-hidden="true">
          <ellipse cx="120" cy="128" rx="88" ry="12" fill="#f1f5f9" />
          {/* Hexagonal background grid */}
          <polygon points="184,32 198,40 198,56 184,64 170,56 170,40" stroke="#cbd5e1" strokeWidth="1.5" fill="#ffffff" />
          <polygon points="198,56 212,64 212,80 198,88 184,80 184,64" stroke="#cbd5e1" strokeWidth="1.5" fill="#ceff04" />
          <polygon points="170,56 184,64 184,80 170,88 156,80 156,64" stroke="#cbd5e1" strokeWidth="1.5" fill="#1d1c2d" />
          {/* Advisor card */}
          <rect x="44" y="34" width="96" height="68" rx="12" fill="#ffffff" stroke="#1d1c2d" strokeWidth="2" />
          <circle cx="72" cy="60" r="11" fill="#ceff04" stroke="#1d1c2d" strokeWidth="1.75" />
          <path d="M56 88 C56 79, 88 79, 88 88" stroke="#1d1c2d" strokeWidth="1.75" strokeLinecap="round" />
          <line x1="96" y1="54" x2="126" y2="54" stroke="#1d1c2d" strokeWidth="2" strokeLinecap="round" />
          <line x1="96" y1="64" x2="122" y2="64" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="96" y1="74" x2="116" y2="74" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          {/* Signal arc */}
          <path d="M148 48 C158 42, 166 42, 174 48" stroke="#1d1c2d" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="136" cy="36" r="6" fill="#ceff04" stroke="#1d1c2d" strokeWidth="1.5" />
        </svg>
      );

    case 2:
      // Identificación y Localización Global
      return (
        <svg viewBox="0 0 240 150" fill="none" className={sizeClass} aria-hidden="true">
          <ellipse cx="120" cy="128" rx="88" ry="12" fill="#f1f5f9" />
          {/* Globe lines */}
          <circle cx="174" cy="64" r="28" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <ellipse cx="174" cy="64" rx="13" ry="28" stroke="#cbd5e1" strokeWidth="1.25" />
          <line x1="146" y1="64" x2="202" y2="64" stroke="#cbd5e1" strokeWidth="1.25" />
          {/* Identity Card */}
          <rect x="42" y="34" width="112" height="72" rx="12" fill="#ffffff" stroke="#1d1c2d" strokeWidth="2" />
          <rect x="54" y="48" width="26" height="30" rx="6" fill="#f8fafc" stroke="#1d1c2d" strokeWidth="1.75" />
          <circle cx="67" cy="59" r="5" fill="#ceff04" stroke="#1d1c2d" strokeWidth="1.5" />
          <path d="M59 74 C59 69, 75 69, 75 74" stroke="#1d1c2d" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="90" y1="52" x2="138" y2="52" stroke="#1d1c2d" strokeWidth="2" strokeLinecap="round" />
          <line x1="90" y1="62" x2="130" y2="62" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="90" y1="72" x2="122" y2="72" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <rect x="54" y="88" width="84" height="6" rx="3" fill="#f1f5f9" />
          {/* Verified pin */}
          <circle cx="152" cy="96" r="14" fill="#ceff04" stroke="#1d1c2d" strokeWidth="2" />
          <path d="M146 96 L150 100 L158 92" stroke="#1d1c2d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 3:
      // Perfil Financiero y Estrategia (estilo analista Caishen)
      return (
        <svg viewBox="0 0 240 150" fill="none" className={sizeClass} aria-hidden="true">
          <ellipse cx="120" cy="128" rx="90" ry="12" fill="#f1f5f9" />
          {/* Chart screen */}
          <rect x="44" y="30" width="114" height="76" rx="12" fill="#ffffff" stroke="#1d1c2d" strokeWidth="2" />
          {/* Bars */}
          <rect x="60" y="76" width="12" height="18" rx="3" fill="#e2e8f0" stroke="#1d1c2d" strokeWidth="1.5" />
          <rect x="78" y="64" width="12" height="30" rx="3" fill="#1d1c2d" />
          <rect x="96" y="54" width="12" height="40" rx="3" fill="#e2e8f0" stroke="#1d1c2d" strokeWidth="1.5" />
          <rect x="114" y="44" width="12" height="50" rx="3" fill="#ceff04" stroke="#1d1c2d" strokeWidth="1.75" />
          <path d="M62 66 L84 52 L102 58 L124 38" stroke="#1d1c2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="124" cy="38" r="4" fill="#ceff04" stroke="#1d1c2d" strokeWidth="1.5" />
          {/* Side honeycomb */}
          <polygon points="182,44 195,52 195,67 182,75 169,67 169,52" stroke="#1d1c2d" strokeWidth="1.75" fill="#ceff04" />
          <polygon points="182,75 195,83 195,98 182,106 169,98 169,83" stroke="#cbd5e1" strokeWidth="1.5" fill="#ffffff" />
          <polygon points="195,67 208,75 208,90 195,98 182,90 182,75" stroke="#1d1c2d" strokeWidth="1.5" fill="#1d1c2d" />
        </svg>
      );

    case 4:
      // Cumplimiento Legal y Tratamiento de Datos
      return (
        <svg viewBox="0 0 240 150" fill="none" className={sizeClass} aria-hidden="true">
          <ellipse cx="120" cy="128" rx="88" ry="12" fill="#f1f5f9" />
          {/* Legal document behind */}
          <rect x="54" y="28" width="84" height="86" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.75" />
          <line x1="68" y1="46" x2="112" y2="46" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="58" x2="120" y2="58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <line x1="68" y1="70" x2="106" y2="70" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          {/* Central compliance shield */}
          <path
            d="M128 36 L166 50 V78 C166 98 148 112 128 118 C108 112 90 98 90 78 V50 L128 36 Z"
            fill="#1d1c2d"
            stroke="#1d1c2d"
            strokeWidth="2"
          />
          <path
            d="M128 48 L154 58 V77 C154 91 142 101 128 106 C114 101 102 91 102 77 V58 L128 48 Z"
            fill="#ceff04"
          />
          <path d="M119 77 L125 83 L138 69" stroke="#1d1c2d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Biometric rings */}
          <circle cx="184" cy="56" r="14" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="184" cy="56" r="7" stroke="#1d1c2d" strokeWidth="1.5" />
        </svg>
      );

    case 5:
      // Revisión y Firma Digital
      return (
        <svg viewBox="0 0 240 150" fill="none" className={sizeClass} aria-hidden="true">
          <ellipse cx="120" cy="128" rx="88" ry="12" fill="#f1f5f9" />
          {/* Document pad */}
          <rect x="58" y="28" width="112" height="86" rx="12" fill="#ffffff" stroke="#1d1c2d" strokeWidth="2" />
          <line x1="74" y1="46" x2="138" y2="46" stroke="#1d1c2d" strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="58" x2="152" y2="58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          {/* Signature line & stroke */}
          <line x1="74" y1="94" x2="152" y2="94" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="3 3" />
          <path
            d="M78 88 C88 74, 94 92, 104 82 C112 74, 118 90, 128 84 C134 80, 140 84, 146 82"
            stroke="#1d1c2d"
            strokeWidth="2.25"
            strokeLinecap="round"
          />
          {/* Digital stylus */}
          <path d="M150 78 L184 42 L192 50 L158 86 L146 88 L150 78 Z" fill="#ceff04" stroke="#1d1c2d" strokeWidth="2" strokeLinejoin="round" />
          {/* Seal */}
          <circle cx="72" cy="108" r="10" fill="#1d1c2d" />
          <path d="M68 108 L71 111 L77 105" stroke="#ceff04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};
