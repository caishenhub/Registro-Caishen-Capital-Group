export interface RegistrationFormData {
  fecha_registro: string;
  codigo_registro: string;
  asesor_asignado: string;
  nombre_completo: string;
  tipo_documento: string;
  numero_documento: string;
  fecha_expedicion: string;
  fecha_nacimiento: string;
  nacionalidad: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  pais: string;
  actividad_economica: string;
  nivel_ingresos: string;
  origen_fondos: string;
  experiencia_inversion: string;
  tolerancia_riesgo: string;
  horizonte_inversion: string;
  objetivo_inversion: string;
  autoriza_tratamiento_datos: boolean;
  declara_origen_licito: boolean;
  declara_informacion_veraz: boolean;
  autoriza_kyc_biometria: boolean;
  firmante_nombre: string;
}

export type PhaseId = 1 | 2 | 3 | 4 | 5;

export interface PhaseMeta {
  id: PhaseId;
  shortTitle: string;
  title: string;
  subtitle: string;
  icon: string;
}

export const PHASES: PhaseMeta[] = [
  {
    id: 1,
    shortTitle: 'Atención',
    title: 'Canal de Atención y Referencia',
    subtitle: 'Cuéntenos cómo llegó a Caishen Capital Group o quién lo acompaña en este proceso.',
    icon: 'fas fa-handshake'
  },
  {
    id: 2,
    shortTitle: 'Identidad',
    title: 'Identificación y Localización',
    subtitle: 'Datos personales del titular, documento de identidad y ubicación.',
    icon: 'fas fa-id-card'
  },
  {
    id: 3,
    shortTitle: 'Perfil',
    title: 'Perfil Financiero y de Socio',
    subtitle: 'Capacidad patrimonial, origen de fondos y estrategia de inversión.',
    icon: 'fas fa-chart-line'
  },
  {
    id: 4,
    shortTitle: 'Cumplimiento',
    title: 'Cumplimiento Legal y Tratamiento de Datos',
    subtitle: 'Autorización de tratamiento de datos (Ley 1581), declaraciones SARLAFT y verificación KYC.',
    icon: 'fas fa-shield-halved'
  },
  {
    id: 5,
    shortTitle: 'Firma',
    title: 'Revisión y Firma Digital',
    subtitle: 'Validación final de su información, firma manuscrita y envío de solicitud.',
    icon: 'fas fa-file-signature'
  }
];

export const DOCUMENT_TYPES = [
  { value: 'Cédula de Ciudadanía', label: 'Cédula de Ciudadanía', code: 'CC', icon: 'fas fa-address-card' },
  { value: 'Pasaporte', label: 'Pasaporte', code: 'PA', icon: 'fas fa-passport' },
  { value: 'Cédula de Extranjería', label: 'Cédula de Extranjería', code: 'CE', icon: 'fas fa-globe' }
];

export const ECONOMIC_ACTIVITIES = [
  { value: 'Empleado', label: 'Empleado', desc: 'Vinculación laboral activa', icon: 'fas fa-briefcase' },
  { value: 'Independiente', label: 'Independiente', desc: 'Servicios o honorarios profesionales', icon: 'fas fa-laptop-code' },
  { value: 'Empresario', label: 'Empresario', desc: 'Socio o propietario de compañía', icon: 'fas fa-building' },
  { value: 'Pensionado', label: 'Pensionado', desc: 'Mesada pensional o retiro', icon: 'fas fa-landmark' }
];

export const INCOME_LEVELS = [
  { value: '0 - 5.000', label: '0 – 5.000 USD', tag: 'Nivel Inicial' },
  { value: '5.001 - 15.000', label: '5.001 – 15.000 USD', tag: 'Nivel Medio' },
  { value: '15.001 - 50.000', label: '15.001 – 50.000 USD', tag: 'Nivel Ejecutivo' },
  { value: 'Más de 50.000', label: 'Más de 50.000 USD', tag: 'Patrimonial' }
];

export const FUND_ORIGINS = [
  { value: 'Ahorros', label: 'Ahorros', icon: 'fas fa-piggy-bank' },
  { value: 'Venta Activos', label: 'Venta Activos', icon: 'fas fa-exchange-alt' },
  { value: 'Dividendos', label: 'Dividendos', icon: 'fas fa-coins' },
  { value: 'Laboral', label: 'Laboral', icon: 'fas fa-wallet' }
];

export const MARKET_EXPERIENCE = [
  { value: 'Ninguna', label: 'Ninguna', desc: 'Primer acercamiento institucional' },
  { value: 'Básica', label: 'Básica', desc: 'CDT, fondos o ahorro programado' },
  { value: 'Media', label: 'Media', desc: 'Renta fija, acciones o ETFs' },
  { value: 'Avanzada', label: 'Avanzada', desc: 'Derivados, capital privado o FX' }
];

export const RISK_TOLERANCE = [
  { value: 'Conservador', label: 'Conservador', desc: 'Prioriza estabilidad y resguardo de capital', icon: 'fas fa-shield-alt' },
  { value: 'Moderado', label: 'Moderado', desc: 'Balance entre crecimiento y control de volatilidad', icon: 'fas fa-balance-scale' },
  { value: 'Agresivo', label: 'Agresivo', desc: 'Busca mayor retorno aceptando variaciones de mercado', icon: 'fas fa-bolt' }
];

export const INVESTMENT_HORIZONS = [
  { value: '< 1 año', label: 'Menos de 1 año', desc: 'Corto plazo / Liquidez' },
  { value: '1 - 3 años', label: '1 a 3 años', desc: 'Mediano plazo' },
  { value: '> 3 años', label: 'Más de 3 años', desc: 'Largo plazo / Consolidación' }
];

export const INVESTMENT_OBJECTIVES = [
  { value: 'Preservación', label: 'Preservación', desc: 'Proteger el valor real del patrimonio', icon: 'fas fa-vault' },
  { value: 'Crecimiento', label: 'Crecimiento', desc: 'Apreciación sostenida de capital', icon: 'fas fa-seedling' },
  { value: 'Especulación', label: 'Especulación', desc: 'Captura táctica de oportunidades', icon: 'fas fa-crosshairs' }
];

export const REFERENCE_CHANNELS = [
  'Canal Directo',
  'Asesor Patrimonial',
  'Referido Institucional',
  'Evento / QR'
];

export const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbyFP3dmWdL40bNa8LKX1jBC4oQXEwidBMCXQDRiD0Ul0exMiul_Ppf2dt-RArS4BaIWQw/exec';
export const LOGO_URL = 'https://i.ibb.co/zT3RhhT9/CAISHEN-NO-FONDO-AZUL-1.png';
export const LOGO_DARK_URL = '/assets/aistudio/CAISHEN__15__c4b2965a.png';
export const KYC_EXTERNAL_URL = 'https://compliance.caishencapitalgroup.com/';
export const REGISTRATION_URL = 'https://registro.caishencapitalgroup.com/';

export const generateUniqueCode = (): string => {
  const prefix = 'CCG';
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${year}-${random}`;
};

export const createInitialFormData = (): RegistrationFormData => ({
  fecha_registro: new Date().toLocaleDateString('es-CO'),
  codigo_registro: generateUniqueCode(),
  asesor_asignado: '',
  nombre_completo: '',
  tipo_documento: '',
  numero_documento: '',
  fecha_expedicion: '',
  fecha_nacimiento: '',
  nacionalidad: 'Colombiana',
  email: '',
  telefono: '',
  direccion: '',
  ciudad: '',
  pais: 'Colombia',
  actividad_economica: '',
  nivel_ingresos: '',
  origen_fondos: '',
  experiencia_inversion: '',
  tolerancia_riesgo: '',
  horizonte_inversion: '',
  objetivo_inversion: '',
  autoriza_tratamiento_datos: false,
  declara_origen_licito: false,
  declara_informacion_veraz: false,
  autoriza_kyc_biometria: false,
  firmante_nombre: ''
});
