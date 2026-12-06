import React, { useEffect, useState, useCallback } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { RegistrationQRModal } from './src/components/RegistrationQRModal';
import { IntroScreen } from './src/components/IntroScreen';
import { CaishenWaveBackground, PhaseIllustration } from './src/components/PhaseIllustrations';
import {
  Phase1Audit,
  Phase2Identity,
  Phase3Profile,
  Phase4Compliance,
  Phase5Signature
} from './src/components/Phases';
import { SuccessScreen } from './src/components/SuccessScreen';
import {
  createInitialFormData,
  getPhasesForPersonType,
  GOOGLE_SCRIPT_URL,
  KYC_EXTERNAL_URL,
  LOGO_URL,
  PersonType,
  PhaseId,
  REGISTRATION_URL,
  RegistrationFormData
} from './src/types/registration';

const DRAFT_STORAGE_KEY = 'caishen_onboarding_draft_v2027';
const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

interface StoredDraft {
  formData: RegistrationFormData;
  currentPhase: PhaseId;
}

const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [currentPhase, setCurrentPhase] = useState<PhaseId>(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ip, setIp] = useState('0.0.0.0');
  const [showQRModal, setShowQRModal] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [showPhaseErrors, setShowPhaseErrors] = useState(false);
  const [transitionDirection, setTransitionDirection] = useState<'forward' | 'backward'>('forward');
  const [pushAlert, setPushAlert] = useState<{ id: number; title: string; message: string } | null>(null);
  const [savedDraft, setSavedDraft] = useState<StoredDraft | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [formData, setFormData] = useState<RegistrationFormData>(() => createInitialFormData());

  // Listen for Google Maps quota/auth failure events at top-level context
  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  // Fetch client IP silently for audit payload
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => {
        if (data?.ip) setIp(data.ip);
      })
      .catch(() => setIp('0.0.0.0'));
  }, []);

  // Load saved local draft if present (backward-compatible with older drafts)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredDraft;
        if (parsed?.formData?.codigo_registro) {
          setSavedDraft({
            currentPhase: parsed.currentPhase || 1,
            formData: {
              ...createInitialFormData(),
              ...parsed.formData
            }
          });
        }
      }
    } catch {
      // Ignore corrupted local storage
    }
  }, []);

  // Persist local draft automatically once user leaves intro screen
  useEffect(() => {
    if (showIntro || submitted) return;
    try {
      const payload: StoredDraft = { formData, currentPhase };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [formData, currentPhase, showIntro, submitted]);

  // Auto-dismiss push validation toast
  useEffect(() => {
    if (!pushAlert) return;
    const timer = setTimeout(() => {
      setPushAlert(null);
    }, 5500);
    return () => clearTimeout(timer);
  }, [pushAlert]);

  const handleFieldChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value, type } = e.target;
      if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData((prev) => ({ ...prev, [name]: checked }));
      } else {
        setFormData((prev) => ({ ...prev, [name]: value }));
      }
    },
    []
  );

  const handleSelectValue = useCallback((name: keyof RegistrationFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleToggleValue = useCallback((name: keyof RegistrationFormData, value: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSelectMapPlace = useCallback(
    (selection: { address?: string; city?: string; country?: string; lat: number; lng: number }) => {
      setFormData((prev) => ({
        ...prev,
        direccion: selection.address || prev.direccion,
        ciudad: selection.city || prev.ciudad,
        pais: selection.country || prev.pais,
        ubicacion_lat: selection.lat.toFixed(6),
        ubicacion_lng: selection.lng.toFixed(6)
      }));
    },
    []
  );

  const handleUpdateCoordinates = useCallback((lat: string, lng: string) => {
    setFormData((prev) => ({
      ...prev,
      ubicacion_lat: lat,
      ubicacion_lng: lng
    }));
  }, []);

  const handleChangePersonType = useCallback((tipo: PersonType) => {
    setShowPhaseErrors(false);
    setPushAlert(null);
    setFormData((prev) => {
      if (prev.tipo_persona === tipo) return prev;
      return {
        ...prev,
        tipo_persona: tipo,
        actividad_economica: '',
        nivel_ingresos: '',
        origen_fondos: ''
      };
    });
  }, []);

  const isPhaseValid = useCallback(
    (phase: PhaseId): boolean => {
      switch (phase) {
        case 1:
          return Boolean(formData.codigo_registro && formData.fecha_registro && formData.tipo_persona);
        case 2: {
          const contactValid =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim()) &&
            formData.telefono.trim().length >= 7 &&
            formData.direccion.trim().length >= 5 &&
            formData.ciudad.trim().length >= 2 &&
            formData.pais.trim().length >= 2;

          if (formData.tipo_persona === 'Persona Jurídica') {
            const externoUboValid =
              !formData.beneficiario_no_en_composicion ||
              formData.beneficiario_externo_detalle.trim().length >= 5;

            return (
              contactValid &&
              formData.razon_social.trim().length >= 3 &&
              Boolean(formData.tipo_sociedad) &&
              Boolean(formData.tipo_documento_empresa) &&
              formData.nit.trim().length >= 5 &&
              formData.rut.trim().length >= 5 &&
              Boolean(formData.fecha_constitucion) &&
              formData.pais_constitucion.trim().length >= 2 &&
              formData.sector_empresa.trim().length >= 3 &&
              formData.rep_legal_nombre.trim().length >= 4 &&
              formData.rep_legal_cargo.trim().length >= 3 &&
              Boolean(formData.rep_legal_tipo_doc) &&
              formData.rep_legal_num_doc.trim().length >= 5 &&
              Boolean(formData.rep_legal_fecha_expedicion) &&
              formData.rep_legal_nacionalidad.trim().length >= 3 &&
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.rep_legal_email.trim()) &&
              formData.rep_legal_telefono.trim().length >= 7 &&
              formData.beneficiarios_finales.trim().length >= 5 &&
              externoUboValid
            );
          }

          return (
            contactValid &&
            formData.nombre_completo.trim().length >= 4 &&
            Boolean(formData.tipo_documento) &&
            formData.numero_documento.trim().length >= 5 &&
            Boolean(formData.fecha_expedicion) &&
            Boolean(formData.fecha_nacimiento) &&
            formData.nacionalidad.trim().length >= 3
          );
        }
        case 3: {
          const baseProfileValid =
            Boolean(formData.actividad_economica) &&
            Boolean(formData.nivel_ingresos) &&
            Boolean(formData.origen_fondos) &&
            Boolean(formData.experiencia_inversion) &&
            Boolean(formData.tolerancia_riesgo) &&
            Boolean(formData.horizonte_inversion) &&
            Boolean(formData.objetivo_inversion);

          if (formData.tipo_persona === 'Persona Jurídica') {
            return (
              baseProfileValid &&
              formData.descripcion_negocio.trim().length >= 5 &&
              formData.paises_operacion.trim().length >= 2
            );
          }

          return baseProfileValid;
        }
        case 4: {
          const pepValid =
            formData.es_pep === 'No' ||
            (formData.es_pep === 'Sí' && formData.pep_detalle.trim().length >= 5);

          return (
            pepValid &&
            formData.autoriza_tratamiento_datos &&
            formData.declara_origen_licito &&
            formData.declara_informacion_veraz &&
            formData.acepta_terminos_condiciones &&
            formData.compromiso_actualizacion &&
            formData.autoriza_kyc_biometria
          );
        }
        case 5:
          return formData.firmante_nombre.trim().length >= 4 && hasSigned;
        default:
          return false;
      }
    },
    [formData, hasSigned]
  );

  // Clear push alert automatically when current phase becomes valid
  useEffect(() => {
    if (pushAlert && isPhaseValid(currentPhase)) {
      setPushAlert(null);
    }
  }, [formData, hasSigned, currentPhase, pushAlert, isPhaseValid]);

  const completedPhases: Record<PhaseId, boolean> = {
    1: isPhaseValid(1),
    2: isPhaseValid(2),
    3: isPhaseValid(3),
    4: isPhaseValid(4),
    5: isPhaseValid(5)
  };

  const isAllValid = () =>
    completedPhases[1] &&
    completedPhases[2] &&
    completedPhases[3] &&
    completedPhases[4] &&
    completedPhases[5];

  const canReachPhase = (targetId: PhaseId): boolean => {
    if (targetId <= currentPhase) return true;
    for (let i = 1; i < targetId; i++) {
      if (!completedPhases[i as PhaseId]) return false;
    }
    return true;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNew = () => {
    const fresh = createInitialFormData();
    setFormData(fresh);
    setCurrentPhase(1);
    setHasSigned(false);
    setSignatureDataUrl(null);
    setShowPhaseErrors(false);
    setError(null);
    setPushAlert(null);
    setSavedDraft(null);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setShowIntro(false);
    scrollToTop();
  };

  const handleResumeDraft = () => {
    if (savedDraft) {
      setFormData(savedDraft.formData);
      setCurrentPhase(savedDraft.currentPhase || 1);
    }
    setShowPhaseErrors(false);
    setError(null);
    setPushAlert(null);
    setShowIntro(false);
    scrollToTop();
  };

  const handleResetApp = () => {
    const fresh = createInitialFormData();
    setFormData(fresh);
    setCurrentPhase(1);
    setHasSigned(false);
    setSignatureDataUrl(null);
    setSubmitted(false);
    setShowPhaseErrors(false);
    setError(null);
    setPushAlert(null);
    setSavedDraft(null);
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setShowIntro(true);
    scrollToTop();
  };

  const triggerPhasePushWarning = (phase: PhaseId) => {
    const messages: Record<PhaseId, { title: string; message: string }> = {
      1: {
        title: 'Canal de Atención',
        message: 'Verifique los datos iniciales para continuar con la solicitud de registro.'
      },
      2: {
        title: 'Campos Obligatorios Pendientes',
        message: 'Por favor complete todos los datos obligatorios de identificación y contacto para continuar con la solicitud de registro.'
      },
      3: {
        title: 'Perfil Financiero Incompleto',
        message: 'Por favor seleccione todas las opciones de perfil financiero y de inversionista para continuar con la solicitud de registro.'
      },
      4: {
        title: 'Protocolos de Cumplimiento Requeridos',
        message: 'Todos los protocolos de cumplimiento deben ser aceptados para continuar con la solicitud de registro.'
      },
      5: {
        title: 'Firma Digital Requerida',
        message: 'Por favor ingrese el nombre completo del firmante, realice su trazo manuscrito y asegúrese de completar todas las fases.'
      }
    };
    setPushAlert({ id: Date.now(), ...messages[phase] });
  };

  const handleNextPhase = () => {
    if (!isPhaseValid(currentPhase)) {
      setShowPhaseErrors(true);
      triggerPhasePushWarning(currentPhase);
      return;
    }
    setShowPhaseErrors(false);
    setPushAlert(null);
    if (currentPhase < 5) {
      setTransitionDirection('forward');
      setCurrentPhase((prev) => (prev + 1) as PhaseId);
      scrollToTop();
    }
  };

  const handlePrevPhase = () => {
    setShowPhaseErrors(false);
    setPushAlert(null);
    if (currentPhase > 1) {
      setTransitionDirection('backward');
      setCurrentPhase((prev) => (prev - 1) as PhaseId);
      scrollToTop();
    }
  };

  const handleSelectPhase = (target: PhaseId) => {
    if (target === currentPhase) return;
    setTransitionDirection(target > currentPhase ? 'forward' : 'backward');
    setShowPhaseErrors(false);
    setPushAlert(null);
    setCurrentPhase(target);
    scrollToTop();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPhase < 5) {
      handleNextPhase();
      return;
    }

    if (!isAllValid()) {
      setShowPhaseErrors(true);
      if (!completedPhases[4]) {
        triggerPhasePushWarning(4);
      } else {
        triggerPhasePushWarning(5);
      }
      return;
    }

    if (loading) return;
    setLoading(true);
    setError(null);

    const isJuridica = formData.tipo_persona === 'Persona Jurídica';
    const payload = {
      ...formData,
      nombre_completo: isJuridica
        ? `${formData.razon_social} (Rep. Legal: ${formData.rep_legal_nombre})`
        : formData.nombre_completo,
      tipo_documento: isJuridica ? formData.tipo_documento_empresa || 'NIT' : formData.tipo_documento,
      numero_documento: isJuridica ? formData.nit : formData.numero_documento,
      fecha_expedicion: isJuridica ? formData.rep_legal_fecha_expedicion : formData.fecha_expedicion,
      fecha_nacimiento: isJuridica ? formData.fecha_constitucion : formData.fecha_nacimiento,
      nacionalidad: isJuridica ? formData.pais_constitucion : formData.nacionalidad,
      ip_registro: ip,
      timestamp: new Date().toLocaleString('es-CO')
    };

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });

      setTimeout(() => {
        try {
          localStorage.removeItem(DRAFT_STORAGE_KEY);
        } catch {
          // Ignore
        }
        setSavedDraft(null);
        setSubmitted(true);
        setLoading(false);
        scrollToTop();
      }, 1500);
    } catch {
      setError('Fallo en la sincronización institucional. Intente nuevamente.');
      setLoading(false);
    }
  };

  const quotaBanner = mapsQuotaExceeded ? (
    <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  ) : null;

  const renderWithProviders = (content: React.ReactNode) => {
    const body = (
      <>
        {quotaBanner}
        {content}
      </>
    );

    if (!MAPS_API_KEY) return body;

    return (
      <APIProvider apiKey={MAPS_API_KEY} libraries={['places', 'marker']} language="es" region="CO">
        {body}
      </APIProvider>
    );
  };

  if (showIntro) {
    return renderWithProviders(
      <>
        <IntroScreen
          onStart={handleStartNew}
          onResumeDraft={savedDraft ? handleResumeDraft : undefined}
          onResetDraft={() => {
            try {
              localStorage.removeItem(DRAFT_STORAGE_KEY);
            } catch {
              // Ignore
            }
            setSavedDraft(null);
          }}
          onOpenQR={() => setShowQRModal(true)}
          hasSavedDraft={Boolean(savedDraft)}
          savedFolio={savedDraft?.formData.codigo_registro}
          savedPhase={savedDraft?.currentPhase}
        />

        <RegistrationQRModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          defaultUrl={REGISTRATION_URL}
          title="Código QR de Registro"
          subtitle="Escanee con su smartphone para diligenciar el pre-registro de inversionistas"
        />
      </>
    );
  }

  if (submitted) {
    return renderWithProviders(
      <>
        <SuccessScreen
          codigoRegistro={formData.codigo_registro}
          nombreCompleto={
            formData.tipo_persona === 'Persona Jurídica'
              ? formData.razon_social
              : formData.nombre_completo
          }
          onOpenQR={() => setShowQRModal(true)}
          onReset={handleResetApp}
        />

        <RegistrationQRModal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          defaultUrl={KYC_EXTERNAL_URL}
          folioCode={formData.codigo_registro}
          title="Validación Biométrica & KYC"
          subtitle="Escanee con su móvil para completar el protocolo de validación y escaneo de identidad"
        />
      </>
    );
  }

  const phases = getPhasesForPersonType(formData.tipo_persona);
  const activePhaseMeta = phases[currentPhase - 1];
  const prevPhaseMeta = currentPhase > 1 ? phases[currentPhase - 2] : null;
  const nextPhaseMeta = currentPhase < 5 ? phases[currentPhase] : null;

  return renderWithProviders(
    <div className="min-h-screen w-full bg-[#f8fafc] flex flex-col relative overflow-x-hidden">
      {/* Flowing Wave Background matching Caishen Web */}
      <CaishenWaveBackground />

      {/* Subtle Floating Transparent Top Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto bg-transparent px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center shrink-0">
          <img
            src={LOGO_URL}
            alt="Caishen Capital Group"
            referrerPolicy="no-referrer"
            className="h-10 sm:h-12 md:h-14 w-auto object-contain"
          />
        </div>

        <div className="flex items-center">
          <span className="text-xs sm:text-sm font-semibold text-slate-500">
            Paso <span className="font-mono font-bold text-[#1d1c2d]">{currentPhase}</span> de {phases.length}
          </span>
        </div>
      </header>

      {/* Full-Width Interactive Card Carousel Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center w-full px-4 sm:px-6 lg:px-8 2xl:px-12 py-4 sm:py-6">
        <div className="w-full max-w-[1440px] flex items-center justify-center gap-4 xl:gap-5 2xl:gap-8">
          {/* Left Preview Card (Desktop XL+ subtle previous step preview) */}
          {prevPhaseMeta ? (
            <button
              type="button"
              onClick={handlePrevPhase}
              className="hidden xl:flex flex-col items-center text-center xl:w-[196px] 2xl:w-[240px] shrink-0 bg-white/85 hover:bg-white backdrop-blur-sm rounded-[1.75rem] 2xl:rounded-[2rem] border border-slate-200/80 xl:p-5 2xl:p-6 shadow-sm opacity-70 hover:opacity-100 transition-all hover:-translate-x-1 cursor-pointer"
              title={`Volver a ${prevPhaseMeta.shortTitle}`}
            >
              <PhaseIllustration phase={prevPhaseMeta.id} compact />
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-3">
                Paso Anterior
              </p>
              <p className="text-xs 2xl:text-sm font-extrabold text-[#1d1c2d] mt-1 leading-snug">
                {prevPhaseMeta.title}
              </p>
              <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-600">
                <i className="fas fa-arrow-left text-[10px]"></i>
                <span>Regresar</span>
              </span>
            </button>
          ) : (
            <div className="hidden xl:block xl:w-[196px] 2xl:w-[240px] shrink-0" aria-hidden="true" />
          )}

          {/* Active Center Onboarding Card */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex-1 min-w-0 w-full max-w-[820px] bg-white rounded-[2.5rem] shadow-[0_25px_70px_-15px_rgba(29,28,45,0.12)] border border-slate-100 overflow-hidden"
          >
            <div className="overflow-x-hidden">
              {/* Illustration & Title Header */}
              <div
                key={`phase-header-${currentPhase}`}
                className="px-4 sm:px-8 md:px-12 pt-5 pb-4 sm:pt-7 sm:pb-5 text-center border-b border-slate-100 flex flex-col items-center animate-header-switch"
              >
                <PhaseIllustration phase={currentPhase} />
                <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold text-[#1d1c2d] tracking-tight mt-2 text-balance">
                  {activePhaseMeta.title}
                </h1>
                <p className="text-xs md:text-sm text-slate-500 mt-1 max-w-lg leading-relaxed">
                  {activePhaseMeta.subtitle}
                </p>
              </div>

              {/* Phase Body */}
              <div
                key={`phase-body-${currentPhase}`}
                className={`px-4 sm:px-8 md:px-12 py-5 sm:py-7 md:py-8 ${
                  transitionDirection === 'forward' ? 'animate-step-forward' : 'animate-step-backward'
                }`}
              >
                {currentPhase === 1 && (
                  <Phase1Audit
                    formData={formData}
                    onFieldChange={handleFieldChange}
                    onSelectValue={handleSelectValue}
                    onChangePersonType={handleChangePersonType}
                  />
                )}

                {currentPhase === 2 && (
                  <Phase2Identity
                    formData={formData}
                    showErrors={showPhaseErrors}
                    hasMapsApiKey={Boolean(MAPS_API_KEY)}
                    onFieldChange={handleFieldChange}
                    onSelectValue={handleSelectValue}
                    onToggleValue={handleToggleValue}
                    onChangePersonType={handleChangePersonType}
                    onSelectMapPlace={handleSelectMapPlace}
                    onUpdateCoordinates={handleUpdateCoordinates}
                  />
                )}

                {currentPhase === 3 && (
                  <Phase3Profile
                    formData={formData}
                    showErrors={showPhaseErrors}
                    onFieldChange={handleFieldChange}
                    onSelectValue={handleSelectValue}
                  />
                )}

                {currentPhase === 4 && (
                  <Phase4Compliance
                    formData={formData}
                    showErrors={showPhaseErrors}
                    onFieldChange={handleFieldChange}
                    onSelectValue={handleSelectValue}
                    onToggle={handleToggleValue}
                  />
                )}

                {currentPhase === 5 && (
                  <Phase5Signature
                    formData={formData}
                    hasSigned={hasSigned}
                    signatureDataUrl={signatureDataUrl}
                    showErrors={showPhaseErrors}
                    onSignatureChange={(signed, dataUrl) => {
                      setHasSigned(signed);
                      setSignatureDataUrl(dataUrl ?? null);
                    }}
                    onFieldChange={handleFieldChange}
                    onSelectValue={handleSelectValue}
                    onEditPhase={handleSelectPhase}
                  />
                )}
              </div>
            </div>

            {error && (
              <div className="px-4 sm:px-8 md:px-12 py-3 bg-red-50 border-t border-red-100 text-xs font-semibold text-red-700 text-center">
                {error}
              </div>
            )}

            {/* Dot Pagination + Card Action Footer */}
            <div className="px-4 sm:px-8 md:px-12 pb-6 sm:pb-8 pt-3 sm:pt-4 flex flex-col items-center gap-4 sm:gap-6">
              {/* Pagination Dots inspired by Onboarding Cards */}
              <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Progreso de fases">
                {phases.map((phase) => {
                  const isCurrent = phase.id === currentPhase;
                  const reachable = canReachPhase(phase.id);
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      disabled={!reachable}
                      onClick={() => reachable && handleSelectPhase(phase.id)}
                      aria-label={`Paso ${phase.id}: ${phase.shortTitle}`}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'w-7 bg-[#1d1c2d]'
                          : completedPhases[phase.id]
                          ? 'w-2 bg-[#ceff04] ring-1 ring-[#1d1c2d]/20 cursor-pointer'
                          : reachable
                          ? 'w-2 bg-slate-300 hover:bg-slate-400 cursor-pointer'
                          : 'w-2 bg-slate-200 cursor-not-allowed'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="w-full flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
                {currentPhase > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevPhase}
                    className="px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <i className="fas fa-arrow-left text-[11px]"></i>
                    <span>Anterior</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowIntro(true)}
                    className="px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <i className="fas fa-arrow-left text-[11px]"></i>
                    <span>Inicio</span>
                  </button>
                )}

                {currentPhase < 5 ? (
                  <button
                    type="button"
                    onClick={handleNextPhase}
                    className="sm:min-w-[220px] px-7 py-3.5 sm:py-4 rounded-full bg-[#ceff04] hover:bg-[#c2f200] text-[#1d1c2d] text-xs font-extrabold uppercase tracking-wider transition-all shadow-[0_10px_25px_-8px_rgba(206,255,4,0.65)] hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Continuar</span>
                    <i className="fas fa-arrow-right text-[11px]"></i>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={loading}
                    className={`sm:min-w-[250px] px-7 py-3.5 sm:py-4 rounded-full text-xs font-extrabold uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap ${
                      isAllValid()
                        ? 'bg-[#1d1c2d] hover:bg-black text-[#ceff04] shadow-lg hover:-translate-y-0.5 active:scale-[0.98]'
                        : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                    }`}
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-sync-alt animate-spin"></i>
                        <span>Protocolizando...</span>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-shield-halved"></i>
                        <span>Protocolizar Pre-Registro</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* Right Preview Card (Desktop XL+ subtle next step preview) */}
          {nextPhaseMeta ? (
            <button
              type="button"
              onClick={handleNextPhase}
              className="hidden xl:flex flex-col items-center text-center xl:w-[196px] 2xl:w-[240px] shrink-0 bg-white/85 hover:bg-white backdrop-blur-sm rounded-[1.75rem] 2xl:rounded-[2rem] border border-slate-200/80 xl:p-5 2xl:p-6 shadow-sm opacity-70 hover:opacity-100 transition-all hover:translate-x-1 cursor-pointer"
              title={`Siguiente: ${nextPhaseMeta.shortTitle}`}
            >
              <PhaseIllustration phase={nextPhaseMeta.id} compact />
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-3">
                Siguiente Paso
              </p>
              <p className="text-xs 2xl:text-sm font-extrabold text-[#1d1c2d] mt-1 leading-snug">
                {nextPhaseMeta.title}
              </p>
              <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1d1c2d]">
                <span>Continuar</span>
                <i className="fas fa-arrow-right text-[10px]"></i>
              </span>
            </button>
          ) : (
            <div className="hidden xl:block xl:w-[196px] 2xl:w-[240px] shrink-0" aria-hidden="true" />
          )}
        </div>
      </main>

      {/* Quiet Institutional Footer */}
      <footer className="relative z-10 px-6 pb-5 pt-2 text-center flex flex-wrap items-center justify-center gap-3 text-[11px] font-medium text-slate-400">
        <span>© {new Date().getFullYear()} Caishen Capital Group S.A.S. · Oficialía de Cumplimiento</span>
        <span aria-hidden="true" className="hidden sm:inline">·</span>
        <button
          type="button"
          onClick={() => setShowQRModal(true)}
          className="text-slate-500 hover:text-[#1d1c2d] font-semibold cursor-pointer inline-flex items-center gap-1.5"
        >
          <i className="fas fa-qrcode text-[10px]"></i>
          <span>Código QR</span>
        </button>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={handleResetApp}
          className="text-slate-500 hover:text-[#1d1c2d] font-semibold cursor-pointer"
        >
          Reiniciar formulario
        </button>
      </footer>

      <RegistrationQRModal
        isOpen={showQRModal}
        onClose={() => setShowQRModal(false)}
        defaultUrl={REGISTRATION_URL}
        folioCode={formData.codigo_registro}
        title="Código QR de Registro"
        subtitle="Escanee con la cámara de su smartphone para diligenciar el pre-registro de inversionistas"
      />

      {/* Push Validation Notification Toast */}
      {pushAlert && (
        <div
          key={pushAlert.id}
          role="alert"
          aria-live="assertive"
          className="fixed top-5 right-5 left-5 sm:left-auto sm:max-w-md z-[120] bg-[#1d1c2d] text-white rounded-2xl border border-[#ceff04]/60 shadow-2xl p-4 flex items-start gap-3.5 animate-header-switch"
        >
          <div className="w-9 h-9 rounded-xl bg-[#ceff04] text-[#1d1c2d] flex items-center justify-center shrink-0 mt-0.5">
            <i className="fas fa-exclamation-triangle text-sm"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#ceff04]">
              {pushAlert.title}
            </p>
            <p className="text-xs text-slate-200 leading-relaxed mt-1">
              {pushAlert.message}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPushAlert(null)}
            aria-label="Cerrar notificación"
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <i className="fas fa-times text-xs"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
