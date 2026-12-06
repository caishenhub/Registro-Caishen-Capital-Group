import React, { useEffect, useRef, useState } from 'react';

interface SignaturePadProps {
  hasSigned: boolean;
  signatureDataUrl?: string | null;
  onSignatureChange: (signed: boolean, dataUrl?: string | null) => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({
  hasSigned,
  signatureDataUrl,
  onSignatureChange
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastWidthRef = useRef<number>(0);
  const [localHasDrawn, setLocalHasDrawn] = useState(hasSigned);

  useEffect(() => {
    setLocalHasDrawn(hasSigned);
  }, [hasSigned]);

  const drawFromDataUrl = (canvas: HTMLCanvasElement, dataUrl: string) => {
    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    if (!ctx || rect.width === 0 || rect.height === 0) return;

    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 0, 0, rect.width, rect.height);
    };
    img.src = dataUrl;
  };

  const setupCanvas = (preserveExisting = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    if (preserveExisting && Math.abs(rect.width - lastWidthRef.current) < 2) {
      return;
    }

    let snapshot: string | null = signatureDataUrl || null;
    if (preserveExisting && localHasDrawn) {
      try {
        snapshot = canvas.toDataURL();
      } catch {
        // Keep existing snapshot
      }
    }

    lastWidthRef.current = rect.width;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.strokeStyle = '#1d1c2d';
    ctx.lineWidth = 2.25;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (snapshot) {
      drawFromDataUrl(canvas, snapshot);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    setupCanvas(false);

    const resizeObserver = new ResizeObserver(() => {
      setupCanvas(true);
    });
    resizeObserver.observe(canvas);

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    const handleStart = (e: MouseEvent | TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      isDrawing.current = true;
      setLocalHasDrawn(true);

      const { x, y } = getPos(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.1, y + 0.1);
      ctx.stroke();
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing.current) return;
      if (e.cancelable) e.preventDefault();
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { x, y } = getPos(e);
      ctx.lineTo(x, y);
      ctx.stroke();
    };

    const handleEnd = () => {
      if (!isDrawing.current) return;
      isDrawing.current = false;
      try {
        onSignatureChange(true, canvas.toDataURL());
      } catch {
        onSignatureChange(true, null);
      }
    };

    canvas.addEventListener('mousedown', handleStart);
    canvas.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);

    canvas.addEventListener('touchstart', handleStart, { passive: false });
    canvas.addEventListener('touchmove', handleMove, { passive: false });
    canvas.addEventListener('touchend', handleEnd);

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener('mousedown', handleStart);
      canvas.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      canvas.removeEventListener('touchstart', handleStart);
      canvas.removeEventListener('touchmove', handleMove);
      canvas.removeEventListener('touchend', handleEnd);
    };
  }, [onSignatureChange]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    setLocalHasDrawn(false);
    onSignatureChange(false, null);
  };

  return (
    <div className="flex flex-col space-y-3 w-full">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Trazo Digital Manuscrito <span className="text-red-500">*</span>
        </span>
        <span
          className={`text-[11px] font-semibold flex items-center gap-1.5 ${
            localHasDrawn ? 'text-emerald-700' : 'text-slate-400'
          }`}
        >
          <i className={`fas ${localHasDrawn ? 'fa-check-circle' : 'fa-pen-nib'} text-xs`}></i>
          <span>{localHasDrawn ? 'Trazo registrado' : 'Pendiente de trazo'}</span>
        </span>
      </div>

      <div
        className={`relative bg-white rounded-2xl overflow-hidden transition-colors h-36 sm:h-44 cursor-crosshair border-2 ${
          localHasDrawn ? 'border-[#1d1c2d]' : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <div className="absolute left-6 right-6 bottom-8 border-b border-dashed border-slate-200 pointer-events-none" />

        <canvas
          ref={canvasRef}
          className="w-full h-full touch-none relative z-10"
          style={{ touchAction: 'none' }}
        />

        {!localHasDrawn && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center">
            <i className="fas fa-signature text-2xl mb-2 text-slate-300"></i>
            <p className="text-xs font-semibold text-slate-400">
              Realice su trazo digital con el dedo o puntero
            </p>
          </div>
        )}

        {localHasDrawn && (
          <button
            type="button"
            onClick={clearCanvas}
            className="absolute top-3 right-3 z-20 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Borrar y volver a firmar"
          >
            <i className="fas fa-redo-alt text-[10px]"></i>
            <span>Limpiar</span>
          </button>
        )}
      </div>
    </div>
  );
};
