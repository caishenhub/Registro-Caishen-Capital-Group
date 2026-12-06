import React from 'react';
import {
  COMPANY_ACTIVITIES,
  COMPANY_DOC_TYPES,
  COMPANY_FUND_ORIGINS,
  COMPANY_INCOME_LEVELS,
  COMPANY_SOCIETY_TYPES,
  DOCUMENT_TYPES,
  ECONOMIC_ACTIVITIES,
  FUND_ORIGINS,
  INCOME_LEVELS,
  INVESTMENT_HORIZONS,
  INVESTMENT_OBJECTIVES,
  MARKET_EXPERIENCE,
  PersonType,
  PhaseId,
  RISK_TOLERANCE,
  RegistrationFormData
} from '../types/registration';
import { SignaturePad } from './SignaturePad';
import { AddressMapPicker } from './AddressMapPicker';

interface FieldInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  isValid?: boolean;
  helperAction?: {
    label: string;
    onClick: () => void;
  };
}

const FieldInput: React.FC<FieldInputProps> = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  required = true,
  error,
  isValid = false,
  helperAction
}) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <label
        htmlFor={`field-${name}`}
        className="text-[11px] font-bold text-slate-600 uppercase tracking-wider"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex items-center gap-2">
        {helperAction && (
          <button
            type="button"
            onClick={helperAction.onClick}
            className="text-[11px] font-bold text-[#1d1c2d] bg-slate-100 hover:bg-[#ceff04] px-2.5 py-0.5 rounded-lg transition-colors cursor-pointer"
          >
            {helperAction.label}
          </button>
        )}
        {isValid && !error && (
          <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
            <i className="fas fa-check text-[10px]"></i>
          </span>
        )}
      </div>
    </div>
    <input
      id={`field-${name}`}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className={`w-full px-3.5 py-3 rounded-xl bg-white text-slate-900 text-sm placeholder:text-slate-400 outline-none transition-all border ${
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
          : isValid
          ? 'border-slate-300 focus:border-[#1d1c2d] focus:ring-2 focus:ring-[#ceff04]/50'
          : 'border-slate-200 hover:border-slate-300 focus:border-[#1d1c2d] focus:ring-2 focus:ring-[#ceff04]/50'
      }`}
    />
    {error && (
      <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
        <i className="fas fa-exclamation-circle text-[11px]"></i>
        <span>{error}</span>
      </p>
    )}
  </div>
);

interface TextAreaInputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  isValid?: boolean;
  helperAction?: {
    label: string;
    onClick: () => void;
  };
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = true,
  error,
  isValid = false,
  helperAction
}) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <label
        htmlFor={`field-${name}`}
        className="text-[11px] font-bold text-slate-600 uppercase tracking-wider"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="flex items-center gap-2">
        {helperAction && (
          <button
            type="button"
            onClick={helperAction.onClick}
            className="text-[11px] font-bold text-[#1d1c2d] bg-slate-100 hover:bg-[#ceff04] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
          >
            {helperAction.label}
          </button>
        )}
        {isValid && !error && (
          <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
            <i className="fas fa-check text-[10px]"></i>
          </span>
        )}
      </div>
    </div>
    <textarea
      id={`field-${name}`}
      name={name}
      rows={2}
      value={value}
      onChange={onChange}
      required={required}
      placeholder={placeholder}
      className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm placeholder:text-slate-400 outline-none transition-all border resize-y ${
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
          : isValid
          ? 'border-slate-300 focus:border-[#1d1c2d] focus:ring-2 focus:ring-[#ceff04]/50'
          : 'border-slate-200 hover:border-slate-300 focus:border-[#1d1c2d] focus:ring-2 focus:ring-[#ceff04]/50'
      }`}
    />
    {error && (
      <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
        <i className="fas fa-exclamation-circle text-[11px]"></i>
        <span>{error}</span>
      </p>
    )}
  </div>
);

interface DocumentSupportBoxProps {
  title: string;
  subtitle: string;
  fieldName: keyof RegistrationFormData;
  value: string;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
  optionalBadge?: string;
}

const DocumentSupportBox: React.FC<DocumentSupportBoxProps> = ({
  title,
  subtitle,
  fieldName,
  value,
  onSelectValue,
  optionalBadge
}) => {
  const isConfirmed = Boolean(value && value.trim().length > 0);
  const inputId = `file-support-${fieldName}`;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectValue(fieldName, `Archivo: ${file.name}`);
    }
  };

  return (
    <div
      className={`p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
        isConfirmed
          ? 'bg-emerald-50/60 border-emerald-200'
          : 'bg-slate-50/80 border-slate-200'
      }`}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
            isConfirmed ? 'bg-[#1d1c2d] text-[#ceff04]' : 'bg-white border border-slate-200 text-slate-500'
          }`}
        >
          <i className={`fas ${isConfirmed ? 'fa-file-circle-check' : 'fa-file-alt'} text-sm`}></i>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <p className="text-xs font-bold text-[#1d1c2d]">{title}</p>
            {optionalBadge && (
              <span className="text-[10px] font-semibold text-slate-400">({optionalBadge})</span>
            )}
          </div>
          <p className="text-[11px] text-slate-500 leading-snug mt-0.5">{subtitle}</p>
          {isConfirmed && (
            <p className="text-[11px] font-bold text-emerald-700 mt-1 truncate">
              <i className="fas fa-check-circle mr-1"></i>
              {value}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <label
          htmlFor={inputId}
          className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-bold text-[#1d1c2d] cursor-pointer inline-flex items-center gap-1.5 transition-colors"
        >
          <i className="fas fa-paperclip text-[10px]"></i>
          <span>Adjuntar</span>
        </label>
        <input
          id={inputId}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() =>
            onSelectValue(
              fieldName,
              value === 'Disponible para entrega a Compliance'
                ? ''
                : 'Disponible para entrega a Compliance'
            )
          }
          className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
            isConfirmed
              ? 'bg-[#1d1c2d] text-[#ceff04]'
              : 'bg-slate-200/80 hover:bg-slate-300/80 text-slate-700'
          }`}
        >
          <i className={`fas ${isConfirmed ? 'fa-check' : 'fa-clock'} text-[10px]`}></i>
          <span>{isConfirmed ? 'Confirmado' : 'Entregar luego'}</span>
        </button>
      </div>
    </div>
  );
};

interface OptionCardProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
  icon?: string;
  badgeText?: string;
}

const OptionCard: React.FC<OptionCardProps> = ({
  selected,
  onClick,
  title,
  subtitle,
  icon,
  badgeText
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`text-left p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-2.5 sm:gap-3 w-full ${
      selected
        ? 'bg-[#1d1c2d] border-[#1d1c2d] text-white shadow-sm'
        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 text-slate-800'
    }`}
  >
    <div className="flex items-start gap-3 min-w-0">
      {icon && (
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
            selected ? 'bg-[#ceff04] text-[#1d1c2d]' : 'bg-slate-100 text-slate-600'
          }`}
        >
          <i className={`${icon} text-sm`}></i>
        </div>
      )}
      <div className="min-w-0">
        {badgeText && (
          <p
            className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${
              selected ? 'text-[#ceff04]' : 'text-slate-400'
            }`}
          >
            {badgeText}
          </p>
        )}
        <p className={`text-sm font-bold leading-snug ${selected ? 'text-white' : 'text-[#1d1c2d]'}`}>
          {title}
        </p>
        {subtitle && (
          <p className={`text-xs mt-1 leading-snug ${selected ? 'text-slate-300' : 'text-slate-500'}`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>

    <div
      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
        selected
          ? 'bg-[#ceff04] border-[#ceff04] text-[#1d1c2d]'
          : 'border-slate-300 bg-white text-transparent'
      }`}
    >
      <i className="fas fa-check text-[10px]"></i>
    </div>
  </button>
);

/* -------------------------------------------------------------------------- */
/* FASE 1: MODALIDAD DE REGISTRO Y CANAL DE ATENCIÓN                          */
/* -------------------------------------------------------------------------- */
interface Phase1Props {
  formData: RegistrationFormData;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
  onChangePersonType: (tipo: PersonType) => void;
}

const PERSON_TYPE_CARDS: Array<{
  value: PersonType;
  title: string;
  desc: string;
  badge: string;
  icon: string;
}> = [
  {
    value: 'Persona Natural',
    title: 'Persona Natural',
    badge: 'Individual',
    desc: 'Inversionista individual, independiente o socio a título personal.',
    icon: 'fas fa-user'
  },
  {
    value: 'Persona Jurídica',
    title: 'Persona Jurídica (Empresa)',
    badge: 'Corporativo',
    desc: 'Sociedad comercial (S.A.S., S.A., Ltda.), holding o entidad jurídica.',
    icon: 'fas fa-building'
  }
];

const CHANNEL_CARDS = [
  { value: 'Canal Directo', title: 'Canal Directo', desc: 'Registro autónomo vía web oficial', icon: 'fas fa-globe' },
  { value: 'Asesor Patrimonial', title: 'Asesor Patrimonial', desc: 'Acompañamiento de un consultor', icon: 'fas fa-user-tie' },
  { value: 'Referido Institucional', title: 'Referido Institucional', desc: 'Recomendación de socio o aliado', icon: 'fas fa-handshake' },
  { value: 'Evento / QR', title: 'Evento o Código QR', desc: 'Acceso desde presentación o material', icon: 'fas fa-qrcode' }
];

export const Phase1Audit: React.FC<Phase1Props> = ({
  formData,
  onFieldChange,
  onSelectValue,
  onChangePersonType
}) => {
  return (
    <div className="space-y-6">
      {/* Selector de Tipo de Titular (Persona Natural vs Empresa) */}
      <div className="space-y-3">
        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Modalidad de Vinculación <span className="text-red-500">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PERSON_TYPE_CARDS.map((card) => (
            <OptionCard
              key={card.value}
              selected={formData.tipo_persona === card.value}
              onClick={() => onChangePersonType(card.value)}
              title={card.title}
              subtitle={card.desc}
              badgeText={card.badge}
              icon={card.icon}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-slate-100" />

      <div className="space-y-3">
        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          ¿Cómo llegó a Caishen Capital Group? <span className="text-slate-400 font-normal">(Opcional)</span>
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CHANNEL_CARDS.map((card) => (
            <OptionCard
              key={card.value}
              selected={formData.asesor_asignado === card.value}
              onClick={() =>
                onSelectValue(
                  'asesor_asignado',
                  formData.asesor_asignado === card.value ? '' : card.value
                )
              }
              title={card.title}
              subtitle={card.desc}
              icon={card.icon}
            />
          ))}
        </div>
      </div>

      <FieldInput
        label="Nombre del Asesor o Referencia (Opcional)"
        name="asesor_asignado"
        value={formData.asesor_asignado}
        onChange={onFieldChange}
        placeholder="Escriba el nombre de su asesor si aplica"
        required={false}
        isValid={formData.asesor_asignado.trim().length > 2}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FASE 2: IDENTIFICACIÓN Y LOCALIZACIÓN (NATURAL Y EMPRESA)                  */
/* -------------------------------------------------------------------------- */
interface Phase2Props {
  formData: RegistrationFormData;
  showErrors: boolean;
  hasMapsApiKey: boolean;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
  onToggleValue: (name: keyof RegistrationFormData, value: boolean) => void;
  onChangePersonType: (tipo: PersonType) => void;
  onSelectMapPlace: (selection: {
    address?: string;
    city?: string;
    country?: string;
    lat: number;
    lng: number;
  }) => void;
  onUpdateCoordinates: (lat: string, lng: string) => void;
}

export const Phase2Identity: React.FC<Phase2Props> = ({
  formData,
  showErrors,
  hasMapsApiKey,
  onFieldChange,
  onSelectValue,
  onToggleValue,
  onChangePersonType,
  onSelectMapPlace,
  onUpdateCoordinates
}) => {
  const isJuridica = formData.tipo_persona === 'Persona Jurídica';

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const phoneValid = formData.telefono.trim().length >= 7;

  // Validaciones Persona Natural
  const docValid = formData.numero_documento.trim().length >= 5;
  const nameValid = formData.nombre_completo.trim().length >= 4;

  // Validaciones Persona Jurídica
  const razonSocialValid = formData.razon_social.trim().length >= 3;
  const nitValid = formData.nit.trim().length >= 5;
  const rutValid = formData.rut.trim().length >= 5;
  const sectorValid = formData.sector_empresa.trim().length >= 3;
  const repNombreValid = formData.rep_legal_nombre.trim().length >= 4;
  const repCargoValid = formData.rep_legal_cargo.trim().length >= 3;
  const repDocValid = formData.rep_legal_num_doc.trim().length >= 5;
  const repEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.rep_legal_email.trim());
  const repPhoneValid = formData.rep_legal_telefono.trim().length >= 7;
  const uboValid = formData.beneficiarios_finales.trim().length >= 5;
  const externoUboValid =
    !formData.beneficiario_no_en_composicion || formData.beneficiario_externo_detalle.trim().length >= 5;

  return (
    <div className="space-y-8">
      {/* Switcher rápido de modalidad sin salir de la fase */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#1d1c2d] text-[#ceff04] flex items-center justify-center shrink-0">
            <i className={`fas ${isJuridica ? 'fa-building' : 'fa-user'} text-xs`}></i>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Tipo de Titular
            </p>
            <p className="text-xs font-extrabold text-[#1d1c2d]">
              {formData.tipo_persona}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
          {(['Persona Natural', 'Persona Jurídica'] as PersonType[]).map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => onChangePersonType(tipo)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                formData.tipo_persona === tipo
                  ? 'bg-[#1d1c2d] text-[#ceff04] shadow-xs'
                  : 'text-slate-500 hover:text-[#1d1c2d]'
              }`}
            >
              {tipo === 'Persona Jurídica' ? 'Empresa' : 'Persona Natural'}
            </button>
          ))}
        </div>
      </div>

      {isJuridica ? (
        <>
          {/* 1. IDENTIFICACIÓN DE LA EMPRESA */}
          <div className="space-y-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
              1. Identificación de la Empresa
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Razón Social Completa"
                name="razon_social"
                value={formData.razon_social}
                onChange={onFieldChange}
                placeholder="Ej. Inversiones Horizonte S.A.S."
                isValid={razonSocialValid}
                error={showErrors && !razonSocialValid ? 'Ingrese la razón social completa.' : undefined}
              />
              <FieldInput
                label="Nombre Comercial (Opcional)"
                name="nombre_comercial"
                value={formData.nombre_comercial}
                onChange={onFieldChange}
                placeholder="Nombre comercial o marca si difiere"
                required={false}
                isValid={formData.nombre_comercial.trim().length >= 2}
              />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                Tipo de Sociedad o Entidad <span className="text-red-500">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                {COMPANY_SOCIETY_TYPES.map((soc) => (
                  <OptionCard
                    key={soc.value}
                    selected={formData.tipo_sociedad === soc.value}
                    onClick={() => onSelectValue('tipo_sociedad', soc.value)}
                    title={soc.label}
                    subtitle={soc.desc}
                    icon={soc.icon}
                  />
                ))}
              </div>
              {showErrors && !formData.tipo_sociedad && (
                <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
                  <i className="fas fa-exclamation-circle text-[11px]"></i>
                  <span>Seleccione el tipo de sociedad o entidad.</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                Identificación Tributaria / Societaria <span className="text-red-500">*</span>
              </span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3">
                {COMPANY_DOC_TYPES.map((doc) => (
                  <OptionCard
                    key={doc.value}
                    selected={formData.tipo_documento_empresa === doc.value}
                    onClick={() => onSelectValue('tipo_documento_empresa', doc.value)}
                    title={doc.label}
                    badgeText={doc.code}
                    icon={doc.icon}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label={`Número de ${formData.tipo_documento_empresa || 'NIT'}`}
                name="nit"
                value={formData.nit}
                onChange={onFieldChange}
                placeholder="Ej. 900123456-7"
                isValid={nitValid}
                error={showErrors && !nitValid ? 'Ingrese un NIT o identificación tributaria válida.' : undefined}
              />
              <FieldInput
                label="Número de RUT"
                name="rut"
                value={formData.rut}
                onChange={onFieldChange}
                placeholder="Registro Único Tributario (DIAN)"
                isValid={rutValid}
                error={showErrors && !rutValid ? 'Ingrese el número de RUT de la empresa.' : undefined}
                helperAction={
                  formData.nit.trim().length >= 5 && formData.rut.trim() !== formData.nit.trim()
                    ? {
                        label: 'Igual al NIT',
                        onClick: () => onSelectValue('rut', formData.nit.trim())
                      }
                    : undefined
                }
              />
              <FieldInput
                label="Fecha de Constitución"
                name="fecha_constitucion"
                type="date"
                value={formData.fecha_constitucion}
                onChange={onFieldChange}
                isValid={Boolean(formData.fecha_constitucion)}
                error={showErrors && !formData.fecha_constitucion ? 'Seleccione la fecha de constitución.' : undefined}
              />
              <FieldInput
                label="País de Constitución"
                name="pais_constitucion"
                value={formData.pais_constitucion}
                onChange={onFieldChange}
                placeholder="Ej. Colombia"
                isValid={formData.pais_constitucion.trim().length >= 2}
                error={showErrors && formData.pais_constitucion.trim().length < 2 ? 'Indique el país de constitución.' : undefined}
              />
              <div className="md:col-span-2">
                <FieldInput
                  label="Actividad Comercial Principal"
                  name="sector_empresa"
                  value={formData.sector_empresa}
                  onChange={onFieldChange}
                  placeholder="Ej. Comercio al por mayor, servicios financieros o código CIIU 6499"
                  isValid={sectorValid}
                  error={showErrors && !sectorValid ? 'Indique la actividad comercial principal.' : undefined}
                />
              </div>
            </div>

            <DocumentSupportBox
              title="Certificado de Existencia y Representación Legal y RUT"
              subtitle="Cámara de Comercio (vigencia ≤ 30 días) y Registro Único Tributario."
              fieldName="soporte_existencia_rut"
              value={formData.soporte_existencia_rut}
              onSelectValue={onSelectValue}
              optionalBadge="Opcional en pre-registro"
            />
          </div>

          <div className="border-t border-slate-100" />

          {/* 2. REPRESENTANTE LEGAL */}
          <div className="space-y-5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
              2. Representante Legal
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Nombre Completo del Representante Legal"
                name="rep_legal_nombre"
                value={formData.rep_legal_nombre}
                onChange={onFieldChange}
                placeholder="Nombres y apellidos completos"
                isValid={repNombreValid}
                error={showErrors && !repNombreValid ? 'Ingrese el nombre completo del representante legal.' : undefined}
              />
              <FieldInput
                label="Cargo o Calidad de Representación"
                name="rep_legal_cargo"
                value={formData.rep_legal_cargo}
                onChange={onFieldChange}
                placeholder="Ej. Representante Legal / Gerente General"
                isValid={repCargoValid}
                error={showErrors && !repCargoValid ? 'Indique el cargo del representante.' : undefined}
              />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
                Documento de Identidad del Representante Legal <span className="text-red-500">*</span>
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
                {DOCUMENT_TYPES.map((doc) => (
                  <OptionCard
                    key={doc.value}
                    selected={formData.rep_legal_tipo_doc === doc.value}
                    onClick={() => onSelectValue('rep_legal_tipo_doc', doc.value)}
                    title={doc.label}
                    badgeText={doc.code}
                    icon={doc.icon}
                  />
                ))}
              </div>
              {showErrors && !formData.rep_legal_tipo_doc && (
                <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
                  <i className="fas fa-exclamation-circle text-[11px]"></i>
                  <span>Seleccione el tipo de documento del representante legal.</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FieldInput
                label="Número de Identificación"
                name="rep_legal_num_doc"
                value={formData.rep_legal_num_doc}
                onChange={onFieldChange}
                placeholder="Sin puntos ni guiones"
                isValid={repDocValid}
                error={showErrors && !repDocValid ? 'Ingrese un documento válido.' : undefined}
              />
              <FieldInput
                label="Fecha de Expedición"
                name="rep_legal_fecha_expedicion"
                type="date"
                value={formData.rep_legal_fecha_expedicion}
                onChange={onFieldChange}
                isValid={Boolean(formData.rep_legal_fecha_expedicion)}
                error={showErrors && !formData.rep_legal_fecha_expedicion ? 'Seleccione la fecha.' : undefined}
              />
              <FieldInput
                label="Nacionalidad"
                name="rep_legal_nacionalidad"
                value={formData.rep_legal_nacionalidad}
                onChange={onFieldChange}
                placeholder="Ej. Colombiana"
                isValid={formData.rep_legal_nacionalidad.trim().length >= 3}
                error={showErrors && formData.rep_legal_nacionalidad.trim().length < 3 ? 'Indique nacionalidad.' : undefined}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FieldInput
                label="Correo de Contacto del Representante Legal"
                name="rep_legal_email"
                type="email"
                value={formData.rep_legal_email}
                onChange={onFieldChange}
                placeholder="representante@empresa.com"
                isValid={repEmailValid}
                error={showErrors && !repEmailValid ? 'Ingrese un correo válido del representante.' : undefined}
              />
              <FieldInput
                label="Teléfono / WhatsApp del Representante Legal"
                name="rep_legal_telefono"
                value={formData.rep_legal_telefono}
                onChange={onFieldChange}
                placeholder="+57 300 000 0000"
                isValid={repPhoneValid}
                error={showErrors && !repPhoneValid ? 'Ingrese un teléfono de contacto válido.' : undefined}
              />
            </div>

            <DocumentSupportBox
              title="Documento de Identidad y Acreditación de Representación Legal"
              subtitle="Cédula/Pasaporte del representante y certificación o acta que acredite sus facultades."
              fieldName="soporte_rep_legal"
              value={formData.soporte_rep_legal}
              onSelectValue={onSelectValue}
              optionalBadge="Opcional en pre-registro"
            />
          </div>

          <div className="border-t border-slate-100" />

          {/* 3. INFORMACIÓN SOCIETARIA Y BENEFICIARIOS FINALES */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
              3. Información Societaria y Beneficiarios Finales
            </h3>

            <TextAreaInput
              label="Socios / Accionistas, % de Participación y Beneficiarios Finales"
              name="beneficiarios_finales"
              value={formData.beneficiarios_finales}
              onChange={onFieldChange}
              placeholder="Liste nombres completos, documento de identidad y porcentaje (%) de participación de los socios o beneficiarios finales."
              isValid={uboValid}
              error={showErrors && !uboValid ? 'Indique la composición de socios y beneficiarios finales.' : undefined}
              helperAction={{
                label: 'Rep. Legal es único accionista (100%)',
                onClick: () =>
                  onSelectValue(
                    'beneficiarios_finales',
                    formData.rep_legal_nombre.trim()
                      ? `${formData.rep_legal_nombre.trim()} (${formData.rep_legal_num_doc || 'ID pendiente'}) — 100% Beneficiario Final Único`
                      : 'Representante Legal es Accionista y Beneficiario Final Único (100%)'
                  )
              }}
            />

            {/* Identificación obligatoria si el beneficiario final no figura en la composición accionaria */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  onToggleValue('beneficiario_no_en_composicion', !formData.beneficiario_no_en_composicion)
                }
                aria-pressed={formData.beneficiario_no_en_composicion}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  formData.beneficiario_no_en_composicion
                    ? 'bg-[#1d1c2d] border-[#1d1c2d] text-white shadow-sm'
                    : 'bg-slate-50/90 border-slate-200 hover:border-slate-300 text-slate-800'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      formData.beneficiario_no_en_composicion
                        ? 'bg-[#ceff04] text-[#1d1c2d]'
                        : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    <i className="fas fa-user-check text-xs"></i>
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-bold leading-snug ${
                        formData.beneficiario_no_en_composicion ? 'text-white' : 'text-[#1d1c2d]'
                      }`}
                    >
                      ¿El beneficiario final NO figura en la composición accionaria?
                    </p>
                    <p
                      className={`text-[11px] mt-1 leading-relaxed ${
                        formData.beneficiario_no_en_composicion ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      Si quien ejerce control efectivo o recibe los beneficios finales no aparece en la composición accionaria (ej. holding, fiducia o control indirecto), debe identificar a esa persona natural aquí.
                    </p>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
                    formData.beneficiario_no_en_composicion
                      ? 'bg-[#ceff04] border-[#ceff04] text-[#1d1c2d]'
                      : 'border-slate-300 bg-white text-transparent'
                  }`}
                >
                  <i className="fas fa-check text-[10px]"></i>
                </div>
              </button>

              {formData.beneficiario_no_en_composicion && (
                <TextAreaInput
                  label="Identificación de la Persona (Beneficiario Final Externo a la Composición Accionaria)"
                  name="beneficiario_externo_detalle"
                  value={formData.beneficiario_externo_detalle}
                  onChange={onFieldChange}
                  placeholder="Indique nombre completo, tipo y número de documento de identidad, nacionalidad y vínculo de control o beneficio final con la sociedad."
                  isValid={externoUboValid}
                  error={
                    showErrors && !externoUboValid
                      ? 'Debe identificar a la persona natural que actúa como beneficiario final fuera de la composición accionaria.'
                      : undefined
                  }
                />
              )}
            </div>

            <DocumentSupportBox
              title="Composición Accionaria o Documento Equivalente"
              subtitle="Certificado de composición accionaria suscrito por revisor fiscal, contador o representante legal."
              fieldName="soporte_composicion_accionaria"
              value={formData.soporte_composicion_accionaria}
              onSelectValue={onSelectValue}
              optionalBadge="Opcional en pre-registro"
            />
          </div>
        </>
      ) : (
        /* IDENTIFICACIÓN PERSONA NATURAL */
        <div className="space-y-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
            Identificación del Titular
          </h3>

          <FieldInput
            label="Nombre Completo"
            name="nombre_completo"
            value={formData.nombre_completo}
            onChange={onFieldChange}
            placeholder="Nombres y apellidos tal como figuran en su documento"
            isValid={nameValid}
            error={showErrors && !nameValid ? 'Ingrese su nombre completo (mínimo 4 caracteres).' : undefined}
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                Tipo de Documento de Identidad <span className="text-red-500">*</span>
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
              {DOCUMENT_TYPES.map((doc) => (
                <OptionCard
                  key={doc.value}
                  selected={formData.tipo_documento === doc.value}
                  onClick={() => onSelectValue('tipo_documento', doc.value)}
                  title={doc.label}
                  badgeText={doc.code}
                  icon={doc.icon}
                />
              ))}
            </div>
            {showErrors && !formData.tipo_documento && (
              <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
                <i className="fas fa-exclamation-circle text-[11px]"></i>
                <span>Seleccione un tipo de documento.</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FieldInput
              label="Número de Documento"
              name="numero_documento"
              value={formData.numero_documento}
              onChange={onFieldChange}
              placeholder="Número sin puntos ni guiones"
              isValid={docValid}
              error={showErrors && !docValid ? 'Ingrese un número de documento válido.' : undefined}
            />
            <FieldInput
              label="Nacionalidad"
              name="nacionalidad"
              value={formData.nacionalidad}
              onChange={onFieldChange}
              placeholder="Ej. Colombiana"
              isValid={formData.nacionalidad.trim().length >= 3}
              error={showErrors && formData.nacionalidad.trim().length < 3 ? 'Indique su nacionalidad.' : undefined}
            />
            <FieldInput
              label="Fecha de Expedición"
              name="fecha_expedicion"
              type="date"
              value={formData.fecha_expedicion}
              onChange={onFieldChange}
              isValid={Boolean(formData.fecha_expedicion)}
              error={showErrors && !formData.fecha_expedicion ? 'Seleccione la fecha de expedición.' : undefined}
            />
            <FieldInput
              label="Fecha de Nacimiento"
              name="fecha_nacimiento"
              type="date"
              value={formData.fecha_nacimiento}
              onChange={onFieldChange}
              isValid={Boolean(formData.fecha_nacimiento)}
              error={showErrors && !formData.fecha_nacimiento ? 'Seleccione su fecha de nacimiento.' : undefined}
            />
            <div className="md:col-span-2">
              <FieldInput
                label="Número de RUT (Opcional)"
                name="rut"
                value={formData.rut}
                onChange={onFieldChange}
                placeholder="Registro Único Tributario si aplica"
                required={false}
                isValid={formData.rut.trim().length >= 5}
              />
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-slate-100" />

      {/* Localización y Contacto (Compartido) */}
      <div className="space-y-5">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
          {isJuridica ? '4. Sede Principal y Contacto Corporativo' : 'Localización y Contacto'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldInput
            label={isJuridica ? 'Correo Electrónico Corporativo' : 'Correo Electrónico'}
            name="email"
            type="email"
            value={formData.email}
            onChange={onFieldChange}
            placeholder={isJuridica ? 'contacto@empresa.com' : 'correo@ejemplo.com'}
            isValid={emailValid}
            error={showErrors && !emailValid ? 'Ingrese un correo electrónico válido.' : undefined}
          />
          <FieldInput
            label={isJuridica ? 'Teléfono / WhatsApp Corporativo' : 'WhatsApp / Celular'}
            name="telefono"
            value={formData.telefono}
            onChange={onFieldChange}
            placeholder="+57 300 000 0000"
            isValid={phoneValid}
            error={showErrors && !phoneValid ? 'Ingrese un número de contacto válido.' : undefined}
          />
          <div className="md:col-span-2 space-y-3">
            <FieldInput
              label={isJuridica ? 'Dirección de Sede Principal / Domicilio Fiscal' : 'Dirección de Residencia'}
              name="direccion"
              value={formData.direccion}
              onChange={onFieldChange}
              placeholder={isJuridica ? 'Dirección de oficina o sede fiscal' : 'Calle / Carrera / Apartamento'}
              isValid={formData.direccion.trim().length >= 5}
              error={showErrors && formData.direccion.trim().length < 5 ? 'Ingrese una dirección válida.' : undefined}
            />
            <AddressMapPicker
              hasApiKey={hasMapsApiKey}
              addressValue={formData.direccion}
              latValue={formData.ubicacion_lat}
              lngValue={formData.ubicacion_lng}
              onSelectPlace={onSelectMapPlace}
              onUpdateCoordinates={onUpdateCoordinates}
            />
          </div>
          <FieldInput
            label="Ciudad"
            name="ciudad"
            value={formData.ciudad}
            onChange={onFieldChange}
            placeholder="Ej. Bogotá D.C."
            isValid={formData.ciudad.trim().length >= 2}
            error={showErrors && formData.ciudad.trim().length < 2 ? 'Indique la ciudad.' : undefined}
          />
          <FieldInput
            label="País"
            name="pais"
            value={formData.pais}
            onChange={onFieldChange}
            placeholder="Ej. Colombia"
            isValid={formData.pais.trim().length >= 2}
            error={showErrors && formData.pais.trim().length < 2 ? 'Indique el país.' : undefined}
          />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FASE 3: PERFIL FINANCIERO, ECONÓMICO Y COMERCIAL                           */
/* -------------------------------------------------------------------------- */
interface Phase3Props {
  formData: RegistrationFormData;
  showErrors: boolean;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
}

export const Phase3Profile: React.FC<Phase3Props> = ({
  formData,
  showErrors,
  onFieldChange,
  onSelectValue
}) => {
  const isJuridica = formData.tipo_persona === 'Persona Jurídica';

  const activities = isJuridica ? COMPANY_ACTIVITIES : ECONOMIC_ACTIVITIES;
  const incomeLevels = isJuridica ? COMPANY_INCOME_LEVELS : INCOME_LEVELS;
  const fundOrigins = isJuridica ? COMPANY_FUND_ORIGINS : FUND_ORIGINS;

  const businessDescValid = formData.descripcion_negocio.trim().length >= 5;
  const countriesValid = formData.paises_operacion.trim().length >= 2;

  const getInvestorSynthesis = () => {
    if (!formData.tolerancia_riesgo && !formData.horizonte_inversion && !formData.objetivo_inversion) {
      return null;
    }

    const parts: string[] = [];
    if (formData.tolerancia_riesgo === 'Conservador') parts.push('Enfoque de Resguardo');
    if (formData.tolerancia_riesgo === 'Moderado') parts.push('Enfoque Balanceado');
    if (formData.tolerancia_riesgo === 'Agresivo') parts.push('Enfoque Dinámico');
    if (formData.horizonte_inversion) parts.push(`Horizonte ${formData.horizonte_inversion}`);
    if (formData.objetivo_inversion) parts.push(`Objetivo: ${formData.objetivo_inversion}`);

    return parts.join(' · ');
  };

  const synthesisText = getInvestorSynthesis();

  return (
    <div className="space-y-8">
      {/* Actividad Económica */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            {isJuridica ? 'Actividad Principal / Sector Corporativo' : 'Actividad Económica Principal'}{' '}
            <span className="text-red-500">*</span>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activities.map((item) => (
            <OptionCard
              key={item.value}
              selected={formData.actividad_economica === item.value}
              onClick={() => onSelectValue('actividad_economica', item.value)}
              title={item.label}
              subtitle={item.desc}
              icon={item.icon}
            />
          ))}
        </div>
        {showErrors && !formData.actividad_economica && (
          <p className="text-xs font-medium text-red-600">
            {isJuridica ? 'Seleccione la actividad principal corporativa.' : 'Seleccione su actividad económica.'}
          </p>
        )}
      </div>

      {/* Información económica y comercial adicional para Persona Jurídica */}
      {isJuridica && (
        <div className="space-y-4">
          <TextAreaInput
            label="Descripción del Negocio y Operación Comercial"
            name="descripcion_negocio"
            value={formData.descripcion_negocio}
            onChange={onFieldChange}
            placeholder="Describa brevemente la actividad principal, productos o servicios de la empresa."
            isValid={businessDescValid}
            error={showErrors && !businessDescValid ? 'Describa la actividad comercial de la empresa.' : undefined}
          />
          <FieldInput
            label="Países donde Desarrolla sus Operaciones"
            name="paises_operacion"
            value={formData.paises_operacion}
            onChange={onFieldChange}
            placeholder="Ej. Colombia, Estados Unidos, Panamá"
            isValid={countriesValid}
            error={showErrors && !countriesValid ? 'Indique los países donde opera la sociedad.' : undefined}
          />
        </div>
      )}

      {/* Ingresos Mensuales USD */}
      <div className="space-y-3">
        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          {isJuridica
            ? 'Ingresos Operacionales Mensuales Promedio (USD)'
            : 'Ingresos Mensuales Promedio (USD)'}{' '}
          <span className="text-red-500">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {incomeLevels.map((item) => (
            <OptionCard
              key={item.value}
              selected={formData.nivel_ingresos === item.value}
              onClick={() => onSelectValue('nivel_ingresos', item.value)}
              title={item.label}
              badgeText={item.tag}
            />
          ))}
        </div>
        {showErrors && !formData.nivel_ingresos && (
          <p className="text-xs font-medium text-red-600">
            Seleccione el rango de ingresos mensuales.
          </p>
        )}
      </div>

      {/* Origen de Fondos y Experiencia */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            {isJuridica ? 'Origen de los Recursos Corporativos' : 'Origen de los Fondos'}{' '}
            <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {fundOrigins.map((item) => (
              <OptionCard
                key={item.value}
                selected={formData.origen_fondos === item.value}
                onClick={() => onSelectValue('origen_fondos', item.value)}
                title={item.label}
                icon={item.icon}
              />
            ))}
          </div>
          {showErrors && !formData.origen_fondos && (
            <p className="text-xs font-medium text-red-600">Indique el origen de los recursos.</p>
          )}
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            {isJuridica ? 'Experiencia Institucional en Mercados' : 'Experiencia en Mercados'}{' '}
            <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {MARKET_EXPERIENCE.map((item) => (
              <OptionCard
                key={item.value}
                selected={formData.experiencia_inversion === item.value}
                onClick={() => onSelectValue('experiencia_inversion', item.value)}
                title={item.label}
                subtitle={item.desc}
              />
            ))}
          </div>
          {showErrors && !formData.experiencia_inversion && (
            <p className="text-xs font-medium text-red-600">Indique el nivel de experiencia.</p>
          )}
        </div>
      </div>

      {isJuridica && (
        <DocumentSupportBox
          title="Estados Financieros o Certificación Bancaria"
          subtitle="Soportes financieros recientes o certificación de cuenta corporativa, cuando corresponda."
          fieldName="soporte_financiero"
          value={formData.soporte_financiero}
          onSelectValue={onSelectValue}
          optionalBadge="Cuando corresponda"
        />
      )}

      <div className="border-t border-slate-100" />

      {/* Perfil de Socio Inversionista */}
      <div className="space-y-6">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
          {isJuridica
            ? 'Parámetros de Tesorería y Portafolio Corporativo'
            : 'Parámetros del Socio Inversionista'}
        </h3>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            Tolerancia al Riesgo <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
            {RISK_TOLERANCE.map((item) => (
              <OptionCard
                key={item.value}
                selected={formData.tolerancia_riesgo === item.value}
                onClick={() => onSelectValue('tolerancia_riesgo', item.value)}
                title={item.label}
                subtitle={item.desc}
                icon={item.icon}
              />
            ))}
          </div>
          {showErrors && !formData.tolerancia_riesgo && (
            <p className="text-xs font-medium text-red-600">Seleccione la tolerancia al riesgo.</p>
          )}
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            Horizonte de Inversión <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
            {INVESTMENT_HORIZONS.map((item) => (
              <OptionCard
                key={item.value}
                selected={formData.horizonte_inversion === item.value}
                onClick={() => onSelectValue('horizonte_inversion', item.value)}
                title={item.label}
                subtitle={item.desc}
              />
            ))}
          </div>
          {showErrors && !formData.horizonte_inversion && (
            <p className="text-xs font-medium text-red-600">Seleccione el horizonte temporal.</p>
          )}
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            Objetivo Principal <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3">
            {INVESTMENT_OBJECTIVES.map((item) => (
              <OptionCard
                key={item.value}
                selected={formData.objetivo_inversion === item.value}
                onClick={() => onSelectValue('objetivo_inversion', item.value)}
                title={item.label}
                subtitle={item.desc}
                icon={item.icon}
              />
            ))}
          </div>
          {showErrors && !formData.objetivo_inversion && (
            <p className="text-xs font-medium text-red-600">Seleccione el objetivo principal.</p>
          )}
        </div>

        {/* Live investor profile synthesis */}
        {synthesisText && (
          <div className="p-5 rounded-2xl bg-[#1d1c2d] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#ceff04] mb-1">
                {isJuridica ? 'Síntesis de Portafolio Corporativo' : 'Síntesis Preliminar de Perfil'}
              </p>
              <p className="text-sm font-semibold text-white">{synthesisText}</p>
            </div>
            <i className="fas fa-chart-pie text-[#ceff04] text-xl shrink-0"></i>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FASE 4: CUMPLIMIENTO LEGAL, DECLARACIÓN PEP Y AUTORIZACIONES               */
/* -------------------------------------------------------------------------- */
interface ComplianceCardProps {
  icon: string;
  title: string;
  label: string;
  name: keyof RegistrationFormData;
  checked: boolean;
  onToggle: (name: keyof RegistrationFormData, value: boolean) => void;
  dark?: boolean;
}

const ComplianceCard: React.FC<ComplianceCardProps> = ({
  icon,
  title,
  label,
  name,
  checked,
  onToggle,
  dark = false
}) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    onClick={() => onToggle(name, !checked)}
    className={`w-full text-left flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl sm:rounded-2xl border transition-all cursor-pointer ${
      dark
        ? checked
          ? 'bg-white/10 border-[#ceff04] text-white'
          : 'bg-white/5 border-white/15 hover:bg-white/10 text-white'
        : checked
        ? 'bg-slate-50 border-[#1d1c2d] text-slate-900'
        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800'
    }`}
  >
    <div
      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
        dark
          ? checked
            ? 'bg-[#ceff04] text-[#1d1c2d]'
            : 'bg-white/10 text-[#ceff04]'
          : checked
          ? 'bg-[#1d1c2d] text-[#ceff04]'
          : 'bg-slate-100 text-slate-500'
      }`}
    >
      <i className={`${icon} text-sm`}></i>
    </div>

    <div className="flex-1 min-w-0">
      <p className={`text-xs font-extrabold uppercase tracking-wider mb-1 ${dark ? 'text-white' : 'text-[#1d1c2d]'}`}>
        {title}
      </p>
      <p className={`text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        {label}
      </p>
    </div>

    <div
      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 border transition-colors ${
        checked
          ? 'bg-[#ceff04] border-[#ceff04] text-[#1d1c2d]'
          : dark
          ? 'border-white/30 bg-transparent text-transparent'
          : 'border-slate-300 bg-white text-transparent'
      }`}
    >
      <i className="fas fa-check text-xs"></i>
    </div>
  </button>
);

interface Phase4Props {
  formData: RegistrationFormData;
  showErrors: boolean;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
  onToggle: (name: keyof RegistrationFormData, value: boolean) => void;
}

export const Phase4Compliance: React.FC<Phase4Props> = ({
  formData,
  showErrors,
  onFieldChange,
  onSelectValue,
  onToggle
}) => {
  const isJuridica = formData.tipo_persona === 'Persona Jurídica';

  const checksCompleted = [
    formData.declara_informacion_veraz,
    formData.declara_origen_licito,
    formData.autoriza_tratamiento_datos,
    formData.acepta_terminos_condiciones,
    formData.compromiso_actualizacion,
    formData.autoriza_kyc_biometria
  ].filter(Boolean).length;

  const pepComplete =
    formData.es_pep === 'No' ||
    (formData.es_pep === 'Sí' && formData.pep_detalle.trim().length >= 5);

  const totalCompleted = checksCompleted + (pepComplete ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* Compliance progress counter */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <div>
          <p className="text-xs font-bold text-[#1d1c2d]">
            {isJuridica ? 'Verificación de Declaraciones Corporativas y PEP' : 'Verificación de Declaraciones Legales y PEP'}
          </p>
          <p className="text-xs text-slate-500">
            Complete la declaración PEP y confirme las autorizaciones para habilitar la firma digital.
          </p>
        </div>
        <span className="font-mono text-sm font-extrabold text-[#1d1c2d] tabular-nums shrink-0">
          {totalCompleted} / 7
        </span>
      </div>

      {/* Declaración de Personas Expuestas Políticamente (PEP) — Ambos perfiles */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1d1c2d] text-[#ceff04] flex items-center justify-center shrink-0">
            <i className="fas fa-landmark text-sm"></i>
          </div>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#1d1c2d]">
              Declaración de Personas Expuestas Políticamente (PEP) <span className="text-red-500">*</span>
            </p>
            <p className="text-xs text-slate-600 leading-relaxed mt-1">
              {isJuridica
                ? '¿Alguno de los representantes legales, socios, accionistas o beneficiarios finales ostenta o ha ostentado la calidad de Persona Expuesta Políticamente (PEP), familiar hasta segundo grado o asociado cercano?'
                : '¿Ostenta o ha ostentado usted la calidad de Persona Expuesta Políticamente (PEP), o tiene vínculo familiar hasta segundo grado o de asociado cercano con una PEP?'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          <OptionCard
            selected={formData.es_pep === 'No'}
            onClick={() => onSelectValue('es_pep', 'No')}
            title="No aplica / No es PEP"
            subtitle="Declaro que no existe vinculación PEP."
            icon="fas fa-check-circle"
          />
          <OptionCard
            selected={formData.es_pep === 'Sí'}
            onClick={() => onSelectValue('es_pep', 'Sí')}
            title="Sí, corresponde declaración PEP"
            subtitle="Se especificará nombre, cargo y entidad."
            icon="fas fa-user-tie"
          />
        </div>

        {formData.es_pep === 'Sí' && (
          <TextAreaInput
            label="Detalle de Declaración PEP (Cuando corresponda)"
            name="pep_detalle"
            value={formData.pep_detalle}
            onChange={onFieldChange}
            placeholder="Indique nombre completo, cargo o función pública, entidad, país y vínculo con el titular o la sociedad."
            isValid={formData.pep_detalle.trim().length >= 5}
            error={
              showErrors && formData.pep_detalle.trim().length < 5
                ? 'Especifique el nombre, cargo y entidad de la Persona Expuesta Políticamente.'
                : undefined
            }
          />
        )}

        {showErrors && !formData.es_pep && (
          <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
            <i className="fas fa-exclamation-circle text-[11px]"></i>
            <span>Seleccione una respuesta para la declaración PEP.</span>
          </p>
        )}
      </div>

      {/* Declaraciones y autorizaciones */}
      <div className="space-y-3">
        <ComplianceCard
          icon="fas fa-balance-scale"
          title={isJuridica ? 'Declaración de Veracidad de la Información Societaria' : 'Declaración de Veracidad de la Información'}
          label={
            isJuridica
              ? 'Confirmo que la sociedad se encuentra legalmente constituida y vigente, que cuento con facultades de representación y que la totalidad de los datos corporativos y de beneficiarios finales son reales y verificables por Compliance.'
              : 'Confirmo que la totalidad de los datos suministrados en este pre-registro son reales, vigentes y pueden ser verificados por la Oficialía de Cumplimiento.'
          }
          name="declara_informacion_veraz"
          checked={formData.declara_informacion_veraz}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-hand-holding-usd"
          title={isJuridica ? 'Declaración de Origen Lícito de los Recursos (SAGRILAFT)' : 'Declaración de Origen Lícito de los Recursos (SARLAFT)'}
          label={
            isJuridica
              ? 'Certifico bajo gravedad de juramento que los recursos y el patrimonio de la sociedad provienen de actividades comerciales lícitas y no guardan relación con lavado de activos o financiación del terrorismo.'
              : 'Certifico bajo gravedad de juramento que mis recursos provienen de actividades lícitas y no han sido destinados a la financiación del terrorismo o lavado de activos.'
          }
          name="declara_origen_licito"
          checked={formData.declara_origen_licito}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-database"
          title={isJuridica ? 'Autorización para el Tratamiento de Datos (Ley 1581)' : 'Autorización para el Tratamiento de Datos Personales (Ley 1581)'}
          label={
            isJuridica
              ? 'Como Representante Legal autorizado, consiento el tratamiento de los datos corporativos, del representante legal y de los beneficiarios finales conforme a la Política de Privacidad y Habeas Data de Caishen Capital Group.'
              : 'Autorizo el tratamiento de mis datos personales según la Política de Privacidad de Caishen Capital Group, bajo los estándares de Habeas Data y protección de información sensible.'
          }
          name="autoriza_tratamiento_datos"
          checked={formData.autoriza_tratamiento_datos}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-file-contract"
          title="Aceptación de Términos y Condiciones"
          label="Acepto los términos, condiciones y políticas institucionales aplicables al proceso de pre-registro y evaluación de vinculación de Caishen Capital Group S.A.S."
          name="acepta_terminos_condiciones"
          checked={formData.acepta_terminos_condiciones}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-arrows-rotate"
          title="Compromiso de Mantener la Información Actualizada"
          label={
            isJuridica
              ? 'Me comprometo a notificar oportunamente cualquier modificación en la representación legal, composición accionaria, beneficiarios finales o información económica de la empresa.'
              : 'Me comprometo a actualizar oportunamente mis datos de identificación, contacto, perfil financiero o condición PEP ante cualquier cambio relevante.'
          }
          name="compromiso_actualizacion"
          checked={formData.compromiso_actualizacion}
          onToggle={onToggle}
        />
      </div>

      {/* Security & International Screening Block */}
      <div className="bg-[#1d1c2d] p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl text-white space-y-4 sm:space-y-5 relative overflow-hidden">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ceff04]">
              {isJuridica
                ? 'Debida Diligencia Empresarial (KYB / KYC)'
                : 'Control Preventivo y Validación de Identidad'}
            </p>
            <h3 className="text-lg font-extrabold text-white">
              Verificación en Listas Restrictivas Internacionales
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
              {isJuridica ? (
                <>
                  Al proceder, autoriza a Caishen Capital Group S.A.S. a realizar la validación de la sociedad, su representante legal y beneficiarios finales frente a listas restrictivas internacionales, incluyendo{' '}
                  <strong className="text-white">OFAC (Lista Clinton), ONU, Interpol, Europol</strong> y sistemas SAGRILAFT/SARLAFT.
                </>
              ) : (
                <>
                  Al proceder, autoriza a Caishen Capital Group S.A.S. a realizar el cruce automático de su identidad con listas restrictivas internacionales, incluyendo{' '}
                  <strong className="text-white">OFAC (Lista Clinton), ONU, Interpol, Europol</strong> y sistemas de alertas tempranas SARLAFT/PADM.
                </>
              )}
            </p>
          </div>
          <i className="fas fa-fingerprint text-4xl text-[#ceff04]/30 hidden sm:block shrink-0"></i>
        </div>

        <ComplianceCard
          icon="fas fa-user-shield"
          title={isJuridica ? 'Aceptación de Protocolo KYB y Biometría' : 'Aceptación de Protocolo KYC'}
          label={
            isJuridica
              ? 'Acepto la verificación biométrica del Representante Legal y la debida diligencia corporativa de la entidad para garantizar la transparencia societaria.'
              : 'Acepto la validación de mi identidad mediante sistemas de biometría y escaneo de antecedentes globales para asegurar la transparencia societaria.'
          }
          name="autoriza_kyc_biometria"
          checked={formData.autoriza_kyc_biometria}
          onToggle={onToggle}
          dark
        />

        <p className="text-xs text-[#ceff04]/80 font-semibold flex items-center gap-2">
          <i className="fas fa-arrow-right text-[11px]"></i>
          <span>El enlace de validación biométrica se habilitará al finalizar el formulario.</span>
        </p>
      </div>

      {/* Disclaimer oficial de Compliance */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
        <i className="fas fa-info-circle text-[#1d1c2d] text-sm mt-0.5 shrink-0"></i>
        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="text-[#1d1c2d]">Disclaimer de Debida Diligencia:</strong> La información y documentación solicitada podrá ser complementada si el proceso de debida diligencia lo requiere. En tal caso, el área de Compliance de Caishen Capital Group podrá comunicarse directamente contigo para solicitar información o soportes adicionales necesarios para completar el proceso de vinculación.
        </p>
      </div>

      {showErrors && totalCompleted < 7 && (
        <p className="text-xs font-semibold text-red-600 flex items-center gap-2">
          <i className="fas fa-exclamation-circle"></i>
          <span>Todos los protocolos de cumplimiento y la declaración PEP deben ser completados para continuar con la solicitud de registro.</span>
        </p>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FASE 5: REVISIÓN, FIRMA DIGITAL Y PROTOCOLIZACIÓN                          */
/* -------------------------------------------------------------------------- */
interface Phase5Props {
  formData: RegistrationFormData;
  hasSigned: boolean;
  signatureDataUrl: string | null;
  showErrors: boolean;
  onSignatureChange: (signed: boolean, dataUrl?: string | null) => void;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
  onEditPhase: (phase: PhaseId) => void;
}

export const Phase5Signature: React.FC<Phase5Props> = ({
  formData,
  hasSigned,
  signatureDataUrl,
  showErrors,
  onSignatureChange,
  onFieldChange,
  onSelectValue,
  onEditPhase
}) => {
  const isJuridica = formData.tipo_persona === 'Persona Jurídica';
  const signerValid = formData.firmante_nombre.trim().length >= 4;
  const referenceSignerName = isJuridica ? formData.rep_legal_nombre : formData.nombre_completo;

  return (
    <div className="space-y-8">
      {/* Editable Summary Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
            {isJuridica ? 'Resumen del Expediente Corporativo' : 'Resumen del Expediente'}
          </h3>
          <span className="text-xs text-slate-500">Verifique los datos antes de firmar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isJuridica ? '02 · Sociedad y Representación' : '02 · Titular y Documento'}
              </p>
              <p className="text-sm font-bold text-[#1d1c2d] truncate mt-0.5">
                {isJuridica
                  ? formData.razon_social || 'Sin razón social'
                  : formData.nombre_completo || 'Sin especificar'}
              </p>
              <p className="text-xs text-slate-600 font-mono tabular-nums mt-0.5 truncate">
                {isJuridica
                  ? `${formData.tipo_documento_empresa || 'NIT'} · ${formData.nit || '—'}${
                      formData.rut ? ` · RUT ${formData.rut}` : ''
                    }${formData.rep_legal_nombre ? ` · Rep: ${formData.rep_legal_nombre}` : ''}`
                  : `${formData.tipo_documento || 'Doc'} · ${formData.numero_documento || '—'}${
                      formData.rut ? ` · RUT ${formData.rut}` : ''
                    }`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEditPhase(2)}
              className="text-xs font-bold text-[#1d1c2d] hover:underline shrink-0 cursor-pointer"
            >
              Editar
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isJuridica ? '02 · Sede y Contacto Corporativo' : '02 · Contacto y Ubicación'}
              </p>
              <p className="text-sm font-bold text-[#1d1c2d] truncate mt-0.5">
                {formData.email || 'Sin correo'}
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                {formData.ciudad}, {formData.pais} · {formData.telefono || '—'}
                {formData.ubicacion_lat && formData.ubicacion_lng ? ' · Pin en mapa' : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEditPhase(2)}
              className="text-xs font-bold text-[#1d1c2d] hover:underline shrink-0 cursor-pointer"
            >
              Editar
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isJuridica ? '03 · Perfil Económico Corporativo' : '03 · Perfil Financiero'}
              </p>
              <p className="text-sm font-bold text-[#1d1c2d] truncate mt-0.5">
                {formData.actividad_economica} · {formData.nivel_ingresos} USD
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                Riesgo {formData.tolerancia_riesgo} · {formData.horizonte_inversion}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEditPhase(3)}
              className="text-xs font-bold text-[#1d1c2d] hover:underline shrink-0 cursor-pointer"
            >
              Editar
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isJuridica ? '04 · Cumplimiento, PEP & KYB' : '04 · Cumplimiento y PEP'}
              </p>
              <p className="text-sm font-bold text-emerald-700 mt-0.5 flex items-center gap-1.5">
                <i className="fas fa-check-circle text-xs"></i>
                <span>Declaraciones Confirmadas</span>
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                PEP: {formData.es_pep || 'Pendiente'} · Ley 1581 · T&amp;C · {isJuridica ? 'SAGRILAFT/KYB' : 'SARLAFT/KYC'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEditPhase(4)}
              className="text-xs font-bold text-[#1d1c2d] hover:underline shrink-0 cursor-pointer"
            >
              Revisar
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100" />

      {/* Signature Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <div>
            <FieldInput
              label={
                isJuridica
                  ? 'Nombre Completo del Representante Legal Firmante'
                  : 'Nombre Completo del Firmante'
              }
              name="firmante_nombre"
              value={formData.firmante_nombre}
              onChange={onFieldChange}
              placeholder="Escriba su nombre completo para firmar"
              isValid={signerValid}
              error={showErrors && !signerValid ? 'Escriba su nombre completo como firma electrónica.' : undefined}
            />
            {referenceSignerName.trim().length > 3 &&
              formData.firmante_nombre.trim() !== referenceSignerName.trim() && (
                <button
                  type="button"
                  onClick={() => onSelectValue('firmante_nombre', referenceSignerName)}
                  className="mt-2 text-xs font-bold text-[#1d1c2d] hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <i className="fas fa-magic text-[11px]"></i>
                  <span>
                    {isJuridica
                      ? `Usar nombre del Rep. Legal (${referenceSignerName})`
                      : `Usar nombre del titular (${referenceSignerName})`}
                  </span>
                </button>
              )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-xs font-bold text-[#1d1c2d]">Validez de Firma Electrónica</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isJuridica
                ? 'Esta firma electrónica valida su calidad de Representante Legal autorizado y el consentimiento institucional de la sociedad en esta solicitud de pre-registro.'
                : 'Esta firma electrónica simple valida su identidad y consentimiento en la presente solicitud de pre-registro. Al finalizar, recibirá su folio único de reserva y acceso a la verificación biométrica.'}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <SignaturePad
            hasSigned={hasSigned}
            signatureDataUrl={signatureDataUrl}
            onSignatureChange={onSignatureChange}
          />
          {showErrors && !hasSigned && (
            <p className="text-xs font-medium text-red-600 flex items-center gap-1.5">
              <i className="fas fa-exclamation-circle text-[11px]"></i>
              <span>Realice su trazo manuscrito en el recuadro para continuar.</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
