import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  Map as GoogleMap,
  MapMouseEvent,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary
} from '@vis.gl/react-google-maps';
import { isMapsQuotaError, useAutocompleteSuggestions } from '../hooks/useAutocompleteSuggestions';

interface AddressSelection {
  address?: string;
  city?: string;
  country?: string;
  lat: number;
  lng: number;
}

interface AddressMapPickerProps {
  hasApiKey: boolean;
  addressValue: string;
  latValue: string;
  lngValue: string;
  onSelectPlace: (selection: AddressSelection) => void;
  onUpdateCoordinates: (lat: string, lng: string) => void;
}

const DEFAULT_CENTER = { lat: 4.711, lng: -74.0721 };

const InteractiveAddressMap: React.FC<Omit<AddressMapPickerProps, 'hasApiKey'>> = ({
  addressValue,
  latValue,
  lngValue,
  onSelectPlace,
  onUpdateCoordinates
}) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();

  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);

  const { suggestions, isLoading, error, retry, resetSession } = useAutocompleteSuggestions(
    searchQuery,
    { language: 'es' }
  );

  const parsedPosition = useMemo(() => {
    const lat = Number.parseFloat(latValue);
    const lng = Number.parseFloat(lngValue);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      return { lat, lng };
    }
    return null;
  }, [latValue, lngValue]);

  useEffect(() => {
    if (error && isMapsQuotaError(error)) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [error]);

  const handleSuggestionClick = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;

      const place = suggestion.placePrediction.toPlace();
      setFetchError(null);

      try {
        await place.fetchFields({
          fields: ['displayName', 'formattedAddress', 'addressComponents', 'location', 'viewport']
        });

        const loc = place.location;
        if (!loc) {
          setFetchError('No se pudieron obtener las coordenadas del lugar seleccionado.');
          return;
        }

        const lat = loc.lat();
        const lng = loc.lng();

        let city = '';
        let country = '';
        for (const comp of place.addressComponents ?? []) {
          if (!city && (comp.types.includes('locality') || comp.types.includes('administrative_area_level_2'))) {
            city = comp.longText ?? comp.shortText ?? '';
          }
          if (!country && comp.types.includes('country')) {
            country = comp.longText ?? comp.shortText ?? '';
          }
        }

        const resolvedAddress = place.formattedAddress || suggestion.placePrediction.text.text;

        onSelectPlace({
          address: resolvedAddress,
          city: city || undefined,
          country: country || undefined,
          lat,
          lng
        });

        setSearchQuery(resolvedAddress);
        setDropdownOpen(false);
        resetSession();

        if (map) {
          if (place.viewport) {
            map.fitBounds(place.viewport);
          } else {
            map.panTo({ lat, lng });
            map.setZoom(16);
          }
        }
      } catch (err: unknown) {
        if (isMapsQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setFetchError('No se pudo cargar el detalle de la dirección seleccionada.');
      }
    },
    [placesLib, map, onSelectPlace, resetSession]
  );

  const handleMapClick = useCallback(
    (ev: MapMouseEvent) => {
      const latLng = ev.detail.latLng;
      if (!latLng) return;
      onUpdateCoordinates(latLng.lat.toFixed(6), latLng.lng.toFixed(6));
      if (map) {
        map.panTo(latLng);
      }
    },
    [map, onUpdateCoordinates]
  );

  const handleUseCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setFetchError('Su navegador no admite geolocalización.');
      return;
    }

    setGeoLoading(true);
    setFetchError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        onUpdateCoordinates(lat.toFixed(6), lng.toFixed(6));
        if (map) {
          map.panTo({ lat, lng });
          map.setZoom(16);
        }
        setGeoLoading(false);
      },
      () => {
        setFetchError('No se pudo acceder a su ubicación actual. Verifique los permisos.');
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [map, onUpdateCoordinates]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
        <i className="fas fa-map-marked-alt text-slate-400"></i>
        <span>
          El mapa de Google Maps no pudo cargarse en este momento; puede continuar digitando su dirección manualmente.
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#1d1c2d] text-[#ceff04] flex items-center justify-center shrink-0">
            <i className="fas fa-map-pin text-xs"></i>
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1d1c2d]">
              Ubicar Dirección en Google Maps
            </p>
            <p className="text-[11px] text-slate-500">
              Busque una dirección o haga clic en el mapa para fijar el marcador.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {addressValue.trim().length >= 3 && searchQuery.trim() !== addressValue.trim() && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery(addressValue.trim());
                setDropdownOpen(true);
              }}
              className="px-3 py-1.5 rounded-lg bg-[#ceff04] hover:bg-[#c2f200] text-[11px] font-bold text-[#1d1c2d] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <i className="fas fa-search-location text-[10px]"></i>
              <span>Buscar dirección digitada</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={geoLoading}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-bold text-[#1d1c2d] inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
          >
            <i className={`fas ${geoLoading ? 'fa-spinner animate-spin' : 'fa-crosshairs'} text-[10px]`}></i>
            <span>Mi ubicación</span>
          </button>
        </div>
      </div>

      {/* Places Autocomplete Search Box */}
      <div className="relative">
        <div className="relative">
          <i className="fas fa-search text-xs text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setDropdownOpen(true);
            }}
            onFocus={() => setDropdownOpen(true)}
            onBlur={() => {
              window.setTimeout(() => setDropdownOpen(false), 150);
            }}
            placeholder={
              addressValue
                ? `Buscar en mapa (actual: ${addressValue})`
                : 'Buscar dirección, edificio o ciudad en Google Maps...'
            }
            className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 border border-slate-200 focus:border-[#1d1c2d] focus:ring-2 focus:ring-[#ceff04]/50 outline-none transition-all"
          />
          {isLoading && (
            <i className="fas fa-spinner animate-spin text-xs text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2"></i>
          )}
        </div>

        {error && (
          <div role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-2">
            <span>No se pudieron cargar sugerencias de direcciones.</span>
            <button
              type="button"
              onClick={retry}
              className="underline font-bold text-[#1d1c2d] cursor-pointer"
            >
              Reintentar
            </button>
          </div>
        )}

        {fetchError && (
          <p className="mt-1.5 text-xs text-red-600 font-medium">{fetchError}</p>
        )}

        {dropdownOpen && suggestions.length > 0 && (
          <ul className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-lg max-h-56 overflow-y-auto divide-y divide-slate-100">
            {suggestions.map((suggestion) => {
              const pred = suggestion.placePrediction;
              if (!pred) return null;
              return (
                <li key={pred.placeId || pred.text.text}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      void handleSuggestionClick(suggestion);
                    }}
                    className="w-full text-left px-3.5 py-2.5 hover:bg-slate-50 transition-colors flex items-start gap-2.5 cursor-pointer"
                  >
                    <i className="fas fa-location-dot text-xs text-[#1d1c2d] mt-1 shrink-0"></i>
                    <span className="text-xs text-slate-700 leading-snug">{pred.text.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Interactive Google Map Container with explicit height (CF2) */}
      <div className="h-60 sm:h-72 w-full rounded-xl overflow-hidden border border-slate-200 relative bg-slate-100">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={parsedPosition ?? DEFAULT_CENTER}
          defaultZoom={parsedPosition ? 16 : 5}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          onClick={handleMapClick}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          {parsedPosition && (
            <AdvancedMarker
              position={parsedPosition}
              title={addressValue || 'Ubicación seleccionada'}
            >
              <Pin background="#1d1c2d" borderColor="#ceff04" glyphColor="#ceff04" />
            </AdvancedMarker>
          )}
        </GoogleMap>
      </div>

      {/* Selected Coordinates Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        {parsedPosition ? (
          <span className="font-mono text-emerald-700 font-semibold flex items-center gap-1.5">
            <i className="fas fa-check-circle"></i>
            <span>
              Ubicación fijada: {parsedPosition.lat.toFixed(5)}, {parsedPosition.lng.toFixed(5)}
            </span>
          </span>
        ) : (
          <span className="text-slate-500">
            Haga clic en el mapa o busque su dirección para registrar las coordenadas exactas.
          </span>
        )}

        {parsedPosition && (
          <button
            type="button"
            onClick={() => onUpdateCoordinates('', '')}
            className="text-slate-500 hover:text-red-600 font-semibold cursor-pointer"
          >
            Quitar marcador
          </button>
        )}
      </div>
    </div>
  );
};

export const AddressMapPicker: React.FC<AddressMapPickerProps> = ({
  hasApiKey,
  ...rest
}) => {
  if (!hasApiKey) {
    return (
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center gap-2.5">
        <i className="fas fa-map-marked-alt text-slate-400"></i>
        <span>
          Configure <code className="font-mono text-slate-700">VITE_GOOGLE_MAPS_API_KEY</code> para habilitar la ubicación interactiva en Google Maps.
        </span>
      </div>
    );
  }

  return <InteractiveAddressMap {...rest} />;
};
