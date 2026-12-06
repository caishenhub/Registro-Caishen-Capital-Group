export type PersonType = 'Persona Natural' | 'Persona Jurídica';

export interface RegistrationFormData {
  tipo_persona: PersonType;
  fecha_registro: string;
  codigo_registro: string;
  asesor_asignado: string;

  // Persona Natural
  nombre_completo: string;
  tipo_documento: string;
  numero_documento: string;
  fecha_expedicion: string;
  fecha_nacimiento: string;
  nacionalidad: string;

  // Persona Jurídica (Empresa) - 1. Identificación
  razon_social: string;
  nombre_comercial: string;
  tipo_sociedad: string;
  tipo_documento_empresa: string;
  nit: string;
  rut: string;
  fecha_constitucion: string;
  pais_constitucion: string;
  sector_empresa: string;
  soporte_existencia_rut: string;

  // Persona Jurídica - 2. Representante Legal
  rep_legal_nombre: string;
  rep_legal_cargo: string;
  rep_legal_tipo_doc: string;
  rep_legal_num_doc: string;
  rep_legal_fecha_expedicion: string;
  rep_legal_nacionalidad: string;
  rep_legal_email: string;
  rep_legal_telefono: string;
  soporte_rep_legal: string;

  // Persona Jurídica - 3. Información Societaria y Beneficiarios Finales
  beneficiarios_finales: string;
  beneficiario_no_en_composicion: boolean;
  beneficiario_externo_detalle: string;
  soporte_composicion_accionaria: string;

  // Localización y Contacto (Compartido)
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  pais: string;
  ubicacion_lat: string;
  ubicacion_lng: string;

  // Perfil Financiero, Económico y Comercial
  actividad_economica: string;
  descripcion_negocio: string;
  paises_operacion: string;
  nivel_ingresos: string;
  origen_fondos: string;
  soporte_financiero: string;
  experiencia_inversion: string;
  tolerancia_riesgo: string;
  horizonte_inversion: string;
  objetivo_inversion: string;

  // Cumplimiento, PEP y Autorizaciones (Fase 4)
  es_pep: '' | 'No' | 'Sí';
  pep_detalle: string;
  autoriza_tratamiento_datos: boolean;
  declara_origen_licito: boolean;
  declara_informacion_veraz: boolean;
  acepta_terminos_condiciones: boolean;
  compromiso_actualizacion: boolean;
  autoriza_kyc_biometria: boolean;

  // Firma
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
    shortTitle: 'Modalidad',
    title: 'Modalidad de Registro y Canal',
    subtitle: 'Seleccione si se registra como Persona Natural o Empresa y cómo llegó a Caishen Capital Group.',
    icon: 'fas fa-handshake'
  },
  {
    id: 2,
    shortTitle: 'Identidad',
    title: 'Identificación y Localización',
    subtitle: 'Datos personales del titular, documento de identidad, RUT y ubicación en mapa.',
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
    subtitle: 'Declaración PEP, tratamiento de datos (Ley 1581), declaraciones SARLAFT y verificación KYC.',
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

export const getPhasesForPersonType = (tipoPersona: PersonType): PhaseMeta[] => {
  if (tipoPersona === 'Persona Jurídica') {
    return [
      PHASES[0],
      {
        id: 2,
        shortTitle: 'Empresa',
        title: 'Identificación Societaria y Representación',
        subtitle: 'Datos de la empresa, NIT, RUT, representante legal, beneficiarios finales y ubicación.',
        icon: 'fas fa-building'
      },
      {
        id: 3,
        shortTitle: 'Finanzas',
        title: 'Información Económica y Comercial',
        subtitle: 'Actividad principal, países de operación, ingresos corporativos, origen de recursos y tesorería.',
        icon: 'fas fa-chart-line'
      },
      {
        id: 4,
        shortTitle: 'Cumplimiento',
        title: 'Declaraciones Legales, PEP y Compliance',
        subtitle: 'Declaración PEP, veracidad, origen lícito, tratamiento de datos, términos y debida diligencia KYB.',
        icon: 'fas fa-shield-halved'
      },
      {
        id: 5,
        shortTitle: 'Firma',
        title: 'Revisión y Firma del Representante Legal',
        subtitle: 'Verificación del expediente corporativo, firma manuscrita autorizada y envío de solicitud.',
        icon: 'fas fa-file-signature'
      }
    ];
  }

  return PHASES;
};

export const DOCUMENT_TYPES = [
  { value: 'Cédula de Ciudadanía', label: 'Cédula de Ciudadanía', code: 'CC', icon: 'fas fa-address-card' },
  { value: 'Pasaporte', label: 'Pasaporte', code: 'PA', icon: 'fas fa-passport' },
  { value: 'Cédula de Extranjería', label: 'Cédula de Extranjería', code: 'CE', icon: 'fas fa-globe' }
];

export const COMPANY_SOCIETY_TYPES = [
  { value: 'S.A.S. / S.A.', label: 'S.A.S. / S.A.', desc: 'Sociedad por Acciones o Anónima', icon: 'fas fa-building' },
  { value: 'Ltda. / S.R.L.', label: 'Ltda. / S.R.L.', desc: 'Responsabilidad Limitada', icon: 'fas fa-briefcase' },
  { value: 'Holding / Fondo', label: 'Holding / Fondo', desc: 'Vehículo patrimonial o fideicomiso', icon: 'fas fa-landmark' },
  { value: 'Otra Entidad', label: 'Otra Entidad', desc: 'Fundación, cooperativa o extranjera', icon: 'fas fa-sitemap' }
];

export const COMPANY_DOC_TYPES = [
  { value: 'NIT', label: 'NIT', code: 'CO', icon: 'fas fa-file-invoice' },
  { value: 'RUT', label: 'RUT', code: 'DIAN', icon: 'fas fa-id-badge' },
  { value: 'EIN / Tax ID', label: 'EIN / Tax ID', code: 'INTL', icon: 'fas fa-globe' },
  { value: 'Registro Mercantil', label: 'Registro Mercantil', code: 'REG', icon: 'fas fa-stamp' }
];

export const ECONOMIC_ACTIVITIES = [
  { value: 'Empleado', label: 'Empleado', desc: 'Vinculación laboral activa', icon: 'fas fa-briefcase' },
  { value: 'Independiente', label: 'Independiente', desc: 'Servicios o honorarios profesionales', icon: 'fas fa-laptop-code' },
  { value: 'Empresario', label: 'Empresario', desc: 'Socio o propietario de compañía', icon: 'fas fa-building' },
  { value: 'Pensionado', label: 'Pensionado', desc: 'Mesada pensional o retiro', icon: 'fas fa-landmark' }
];

export const COMPANY_ACTIVITIES = [
  { value: 'Comercial / Industrial', label: 'Comercial / Industrial', desc: 'Comercio, manufactura o distribución', icon: 'fas fa-industry' },
  { value: 'Servicios / Tecnología', label: 'Servicios / Tecnología', desc: 'Consultoría, software o servicios B2B', icon: 'fas fa-laptop-code' },
  { value: 'Inversiones / Holding', label: 'Inversiones / Holding', desc: 'Gestión de portafolio y participaciones', icon: 'fas fa-landmark' },
  { value: 'Financiera / Inmobiliaria', label: 'Financiera / Inmobiliaria', desc: 'Activos reales, construcción o renta', icon: 'fas fa-city' }
];

export const INCOME_LEVELS = [
  { value: '0 - 5.000', label: '0 – 5.000 USD', tag: 'Nivel Inicial' },
  { value: '5.001 - 15.000', label: '5.001 – 15.000 USD', tag: 'Nivel Medio' },
  { value: '15.001 - 50.000', label: '15.001 – 50.000 USD', tag: 'Nivel Ejecutivo' },
  { value: 'Más de 50.000', label: 'Más de 50.000 USD', tag: 'Patrimonial' }
];

export const COMPANY_INCOME_LEVELS = [
  { value: '25.000 - 150.000', label: '25.000 – 150.000 USD', tag: 'Nivel Base (Mín. 25K)' },
  { value: '150.001 - 500.000', label: '150.001 – 500.000 USD', tag: 'Empresa en Expansión' },
  { value: '500.001 - 1.000.000', label: '500.001 – 1.000.000 USD', tag: 'Gran Empresa' },
  { value: 'Más de 1.000.000', label: 'Más de 1.000.000 USD', tag: 'Corporativo +1M' }
];

export const FUND_ORIGINS = [
  { value: 'Ahorros', label: 'Ahorros', icon: 'fas fa-piggy-bank' },
  { value: 'Venta Activos', label: 'Venta Activos', icon: 'fas fa-exchange-alt' },
  { value: 'Dividendos', label: 'Dividendos', icon: 'fas fa-coins' },
  { value: 'Laboral', label: 'Laboral', icon: 'fas fa-wallet' }
];

export const COMPANY_FUND_ORIGINS = [
  { value: 'Utilidades Operacionales', label: 'Utilidades Operacionales', icon: 'fas fa-chart-bar' },
  { value: 'Capital Social / Aportes', label: 'Capital Social / Aportes', icon: 'fas fa-university' },
  { value: 'Dividendos', label: 'Dividendos y Retornos', icon: 'fas fa-coins' },
  { value: 'Venta Activos', label: 'Enajenación de Activos', icon: 'fas fa-exchange-alt' }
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
  tipo_persona: 'Persona Natural',
  fecha_registro: new Date().toLocaleDateString('es-CO'),
  codigo_registro: generateUniqueCode(),
  asesor_asignado: '',

  nombre_completo: '',
  tipo_documento: '',
  numero_documento: '',
  fecha_expedicion: '',
  fecha_nacimiento: '',
  nacionalidad: 'Colombiana',

  razon_social: '',
  nombre_comercial: '',
  tipo_sociedad: '',
  tipo_documento_empresa: 'NIT',
  nit: '',
  rut: '',
  fecha_constitucion: '',
  pais_constitucion: 'Colombia',
  sector_empresa: '',
  soporte_existencia_rut: '',

  rep_legal_nombre: '',
  rep_legal_cargo: 'Representante Legal',
  rep_legal_tipo_doc: '',
  rep_legal_num_doc: '',
  rep_legal_fecha_expedicion: '',
  rep_legal_nacionalidad: 'Colombiana',
  rep_legal_email: '',
  rep_legal_telefono: '',
  soporte_rep_legal: '',

  beneficiarios_finales: '',
  beneficiario_no_en_composicion: false,
  beneficiario_externo_detalle: '',
  soporte_composicion_accionaria: '',

  email: '',
  telefono: '',
  direccion: '',
  ciudad: '',
  pais: 'Colombia',
  ubicacion_lat: '',
  ubicacion_lng: '',

  actividad_economica: '',
  descripcion_negocio: '',
  paises_operacion: 'Colombia',
  nivel_ingresos: '',
  origen_fondos: '',
  soporte_financiero: '',
  experiencia_inversion: '',
  tolerancia_riesgo: '',
  horizonte_inversion: '',
  objetivo_inversion: '',

  es_pep: '',
  pep_detalle: '',
  autoriza_tratamiento_datos: false,
  declara_origen_licito: false,
  declara_informacion_veraz: false,
  acepta_terminos_condiciones: false,
  compromiso_actualizacion: false,
  autoriza_kyc_biometria: false,

  firmante_nombre: ''
});
