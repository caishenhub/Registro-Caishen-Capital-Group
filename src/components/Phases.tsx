import React from 'react';
import {
  DOCUMENT_TYPES,
  ECONOMIC_ACTIVITIES,
  FUND_ORIGINS,
  INCOME_LEVELS,
  INVESTMENT_HORIZONS,
  INVESTMENT_OBJECTIVES,
  MARKET_EXPERIENCE,
  PhaseId,
  RISK_TOLERANCE,
  RegistrationFormData
} from '../types/registration';
import { SignaturePad } from './SignaturePad';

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
  isValid = false
}) => (
  <div className="flex flex-col space-y-1.5 w-full">
    <div className="flex items-center justify-between gap-2">
      <label
        htmlFor={`field-${name}`}
        className="text-[11px] font-bold text-slate-600 uppercase tracking-wider"
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {isValid && !error && (
        <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
          <i className="fas fa-check text-[10px]"></i>
        </span>
      )}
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
/* FASE 1: CANAL DE ATENCIÓN Y REFERENCIA                                     */
/* -------------------------------------------------------------------------- */
interface Phase1Props {
  formData: RegistrationFormData;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
}

const CHANNEL_CARDS = [
  { value: 'Canal Directo', title: 'Canal Directo', desc: 'Registro autónomo vía web oficial', icon: 'fas fa-globe' },
  { value: 'Asesor Patrimonial', title: 'Asesor Patrimonial', desc: 'Acompañamiento de un consultor', icon: 'fas fa-user-tie' },
  { value: 'Referido Institucional', title: 'Referido Institucional', desc: 'Recomendación de socio o aliado', icon: 'fas fa-handshake' },
  { value: 'Evento / QR', title: 'Evento o Código QR', desc: 'Acceso desde presentación o material', icon: 'fas fa-qrcode' }
];

export const Phase1Audit: React.FC<Phase1Props> = ({
  formData,
  onFieldChange,
  onSelectValue
}) => {
  return (
    <div className="space-y-6">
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
/* FASE 2: IDENTIFICACIÓN Y LOCALIZACIÓN                                      */
/* -------------------------------------------------------------------------- */
interface Phase2Props {
  formData: RegistrationFormData;
  showErrors: boolean;
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
}

export const Phase2Identity: React.FC<Phase2Props> = ({
  formData,
  showErrors,
  onFieldChange,
  onSelectValue
}) => {
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
  const docValid = formData.numero_documento.trim().length >= 5;
  const nameValid = formData.nombre_completo.trim().length >= 4;
  const phoneValid = formData.telefono.trim().length >= 7;

  return (
    <div className="space-y-8">
      {/* Identificación */}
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
        </div>
      </div>

      <div className="border-t border-slate-100" />

      {/* Localización y Contacto */}
      <div className="space-y-5">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
          Localización y Contacto
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FieldInput
            label="Correo Electrónico"
            name="email"
            type="email"
            value={formData.email}
            onChange={onFieldChange}
            placeholder="correo@ejemplo.com"
            isValid={emailValid}
            error={showErrors && !emailValid ? 'Ingrese un correo electrónico válido.' : undefined}
          />
          <FieldInput
            label="WhatsApp / Celular"
            name="telefono"
            value={formData.telefono}
            onChange={onFieldChange}
            placeholder="+57 300 000 0000"
            isValid={phoneValid}
            error={showErrors && !phoneValid ? 'Ingrese un número de contacto válido.' : undefined}
          />
          <div className="md:col-span-2">
            <FieldInput
              label="Dirección de Residencia"
              name="direccion"
              value={formData.direccion}
              onChange={onFieldChange}
              placeholder="Calle / Carrera / Apartamento"
              isValid={formData.direccion.trim().length >= 5}
              error={showErrors && formData.direccion.trim().length < 5 ? 'Ingrese su dirección de residencia.' : undefined}
            />
          </div>
          <FieldInput
            label="Ciudad"
            name="ciudad"
            value={formData.ciudad}
            onChange={onFieldChange}
            placeholder="Ej. Bogotá D.C."
            isValid={formData.ciudad.trim().length >= 2}
            error={showErrors && formData.ciudad.trim().length < 2 ? 'Indique su ciudad de residencia.' : undefined}
          />
          <FieldInput
            label="País"
            name="pais"
            value={formData.pais}
            onChange={onFieldChange}
            placeholder="Ej. Colombia"
            isValid={formData.pais.trim().length >= 2}
            error={showErrors && formData.pais.trim().length < 2 ? 'Indique su país de residencia.' : undefined}
          />
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* FASE 3: PERFIL FINANCIERO Y DE SOCIO                                       */
/* -------------------------------------------------------------------------- */
interface Phase3Props {
  formData: RegistrationFormData;
  showErrors: boolean;
  onSelectValue: (name: keyof RegistrationFormData, value: string) => void;
}

export const Phase3Profile: React.FC<Phase3Props> = ({
  formData,
  showErrors,
  onSelectValue
}) => {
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
            Actividad Económica Principal <span className="text-red-500">*</span>
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ECONOMIC_ACTIVITIES.map((item) => (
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
          <p className="text-xs font-medium text-red-600">Seleccione su actividad económica.</p>
        )}
      </div>

      {/* Ingresos Mensuales USD */}
      <div className="space-y-3">
        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
          Ingresos Mensuales Promedio (USD) <span className="text-red-500">*</span>
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INCOME_LEVELS.map((item) => (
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
          <p className="text-xs font-medium text-red-600">Seleccione su rango de ingresos mensuales.</p>
        )}
      </div>

      {/* Origen de Fondos y Experiencia */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            Origen de los Fondos <span className="text-red-500">*</span>
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {FUND_ORIGINS.map((item) => (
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
            <p className="text-xs font-medium text-red-600">Indique el origen de sus fondos.</p>
          )}
        </div>

        <div className="space-y-3">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block">
            Experiencia en Mercados <span className="text-red-500">*</span>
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
            <p className="text-xs font-medium text-red-600">Indique su nivel de experiencia.</p>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100" />

      {/* Perfil de Socio Inversionista */}
      <div className="space-y-6">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
          Parámetros del Socio Inversionista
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
            <p className="text-xs font-medium text-red-600">Seleccione su tolerancia al riesgo.</p>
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
            <p className="text-xs font-medium text-red-600">Seleccione su horizonte temporal.</p>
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
            <p className="text-xs font-medium text-red-600">Seleccione su objetivo principal.</p>
          )}
        </div>

        {/* Live investor profile synthesis */}
        {synthesisText && (
          <div className="p-5 rounded-2xl bg-[#1d1c2d] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#ceff04] mb-1">
                Síntesis Preliminar de Perfil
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
/* FASE 4: CUMPLIMIENTO LEGAL Y TRATAMIENTO DE DATOS                         */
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
  onToggle: (name: keyof RegistrationFormData, value: boolean) => void;
}

export const Phase4Compliance: React.FC<Phase4Props> = ({
  formData,
  showErrors,
  onToggle
}) => {
  const checkedCount = [
    formData.autoriza_tratamiento_datos,
    formData.declara_origen_licito,
    formData.declara_informacion_veraz,
    formData.autoriza_kyc_biometria
  ].filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Compliance progress counter */}
      <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <div>
          <p className="text-xs font-bold text-[#1d1c2d]">Verificación de Declaraciones Legales</p>
          <p className="text-xs text-slate-500">Debe confirmar los 4 numerales para habilitar la firma digital.</p>
        </div>
        <span className="font-mono text-sm font-extrabold text-[#1d1c2d] tabular-nums shrink-0">
          {checkedCount} / 4
        </span>
      </div>

      <div className="space-y-3">
        <ComplianceCard
          icon="fas fa-database"
          title="Tratamiento de Datos (Ley 1581)"
          label="Autorizo el tratamiento de mis datos personales según la Política de Privacidad de Caishen, bajo los estándares de Habeas Data y protección de información sensible."
          name="autoriza_tratamiento_datos"
          checked={formData.autoriza_tratamiento_datos}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-hand-holding-usd"
          title="Declaración SARLAFT"
          label="Certifico bajo gravedad de juramento que mis recursos provienen de actividades lícitas y no han sido destinados a la financiación del terrorismo o lavado de activos."
          name="declara_origen_licito"
          checked={formData.declara_origen_licito}
          onToggle={onToggle}
        />
        <ComplianceCard
          icon="fas fa-balance-scale"
          title="Veracidad de Información"
          label="Confirmo que la totalidad de los datos suministrados en este pre-registro son reales, vigentes y pueden ser verificados por la Oficialía de Cumplimiento."
          name="declara_informacion_veraz"
          checked={formData.declara_informacion_veraz}
          onToggle={onToggle}
        />
      </div>

      {/* Security & International Screening Block */}
      <div className="bg-[#1d1c2d] p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl text-white space-y-4 sm:space-y-5 relative overflow-hidden">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#ceff04]">
              Control Preventivo y Validación de Identidad
            </p>
            <h3 className="text-lg font-extrabold text-white">
              Verificación en Listas Restrictivas Internacionales
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
              Al proceder, autoriza a Caishen Capital Group S.A.S. a realizar el cruce automático de su identidad con listas restrictivas internacionales, incluyendo{' '}
              <strong className="text-white">OFAC (Lista Clinton), ONU, Interpol, Europol</strong> y sistemas de alertas tempranas SARLAFT/PADM.
            </p>
          </div>
          <i className="fas fa-fingerprint text-4xl text-[#ceff04]/30 hidden sm:block shrink-0"></i>
        </div>

        <ComplianceCard
          icon="fas fa-user-shield"
          title="Aceptación de Protocolo KYC"
          label="Acepto la validación de mi identidad mediante sistemas de biometría y escaneo de antecedentes globales para asegurar la transparencia societaria."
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

      {showErrors && checkedCount < 4 && (
        <p className="text-xs font-semibold text-red-600 flex items-center gap-2">
          <i className="fas fa-exclamation-circle"></i>
          <span>Todos los protocolos de cumplimiento deben ser aceptados para continuar con la solicitud de registro.</span>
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
  onFieldChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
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
  const signerValid = formData.firmante_nombre.trim().length >= 4;

  return (
    <div className="space-y-8">
      {/* Editable Summary Preview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1d1c2d]">
            Resumen del Expediente
          </h3>
          <span className="text-xs text-slate-500">Verifique sus datos antes de firmar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                02 · Titular y Documento
              </p>
              <p className="text-sm font-bold text-[#1d1c2d] truncate mt-0.5">
                {formData.nombre_completo || 'Sin especificar'}
              </p>
              <p className="text-xs text-slate-600 font-mono tabular-nums mt-0.5 truncate">
                {formData.tipo_documento || 'Doc'} · {formData.numero_documento || '—'}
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
                02 · Contacto y Ubicación
              </p>
              <p className="text-sm font-bold text-[#1d1c2d] truncate mt-0.5">
                {formData.email || 'Sin correo'}
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                {formData.ciudad}, {formData.pais} · {formData.telefono || '—'}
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
                03 · Perfil Financiero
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
                04 · Cumplimiento Legal
              </p>
              <p className="text-sm font-bold text-emerald-700 mt-0.5 flex items-center gap-1.5">
                <i className="fas fa-check-circle text-xs"></i>
                <span>4 de 4 Autorizaciones Confirmadas</span>
              </p>
              <p className="text-xs text-slate-600 truncate mt-0.5">
                Ley 1581 · SARLAFT · Veracidad · KYC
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
              label="Nombre Completo del Firmante"
              name="firmante_nombre"
              value={formData.firmante_nombre}
              onChange={onFieldChange}
              placeholder="Escriba su nombre completo para firmar"
              isValid={signerValid}
              error={showErrors && !signerValid ? 'Escriba su nombre completo como firma electrónica.' : undefined}
            />
            {formData.nombre_completo.trim().length > 3 &&
              formData.firmante_nombre.trim() !== formData.nombre_completo.trim() && (
                <button
                  type="button"
                  onClick={() => onSelectValue('firmante_nombre', formData.nombre_completo)}
                  className="mt-2 text-xs font-bold text-[#1d1c2d] hover:underline flex items-center gap-1.5 cursor-pointer"
                >
                  <i className="fas fa-magic text-[11px]"></i>
                  <span>Usar nombre del titular ({formData.nombre_completo})</span>
                </button>
              )}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <p className="text-xs font-bold text-[#1d1c2d]">Validez de Firma Electrónica</p>
            <p className="text-xs text-slate-600 leading-relaxed">
              Esta firma electrónica simple valida su identidad y consentimiento en la presente solicitud de pre-registro. Al finalizar, recibirá su folio único de reserva y acceso a la verificación biométrica.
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
