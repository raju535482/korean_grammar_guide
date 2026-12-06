import React, { useRef, useState, useEffect } from 'react';
import { RotateCcw, Check, Sparkles, Compass } from 'lucide-react';
import { AudioButton } from './AudioButton';

interface HangulCanvasProps {
  targetCharacter: string;
  romanization: string;
  english: string;
  strokeHint?: string;
}

export const HangulCanvas: React.FC<HangulCanvasProps> = ({
  targetCharacter,
  romanization,
  english,
  strokeHint,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [canvasSize, setCanvasSize] = useState(260);
  const [showGuides, setShowGuides] = useState(true);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        const target = Math.min(Math.max(width - 24, 200), 300);
        setCanvasSize(target);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    clearCanvas();
  }, [targetCharacter, canvasSize]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    ctx.setLineDash([]);
    setHasDrawn(false);
  };

  const getPos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
    setHasDrawn(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  return (
    <div
      ref={containerRef}
      className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-stone-200 dark:border-slate-700 p-4 sm:p-5 shadow-xs space-y-3.5 flex flex-col justify-between w-full"
    >
      <div className="flex items-start justify-between border-b border-stone-100 dark:border-slate-700 pb-2.5 gap-2">
        <div>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 block">
            Writing & Stroke Practice
          </span>
          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2 mt-0.5">
            Trace <span className="font-hangul text-2xl sm:text-3xl text-amber-600 dark:text-amber-400">{targetCharacter}</span>
            <AudioButton text={targetCharacter} size="sm" />
          </h3>
          <p className="text-[11px] sm:text-xs text-stone-500 dark:text-slate-400 font-mono">
            {romanization} • {english}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowGuides(!showGuides)}
            title="Toggle stroke order guides"
            className={`px-2 py-1.5 rounded-lg border text-[11px] font-semibold cursor-pointer transition-all ${
              showGuides
                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                : 'border-stone-300 dark:border-slate-600 text-stone-500 dark:text-slate-400'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={clearCanvas}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-300 dark:border-slate-600 hover:bg-stone-50 dark:hover:bg-slate-700 text-xs font-semibold text-stone-600 dark:text-slate-300 cursor-pointer active:scale-95 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {strokeHint && (
        <div className="text-xs text-stone-600 dark:text-slate-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/50 rounded-lg p-2.5 flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <span>{strokeHint}</span>
        </div>
      )}

      {/* Stroke Order Rule Pill */}
      {showGuides && (
        <div className="text-[11px] font-semibold text-stone-500 dark:text-slate-400 flex items-center justify-center gap-3 bg-stone-50 dark:bg-slate-900/50 py-1.5 px-3 rounded-lg">
          <span>1. Left → Right (→)</span>
          <span>•</span>
          <span>2. Top → Bottom (↓)</span>
        </div>
      )}

      {/* Canvas Area with background watermark guide */}
      <div
        style={{ width: `${canvasSize}px`, height: `${canvasSize}px` }}
        className="relative mx-auto rounded-2xl border-2 border-amber-200 dark:border-amber-800/60 bg-amber-50/20 dark:bg-slate-900/60 overflow-hidden shadow-inner flex items-center justify-center shrink-0"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            style={{ fontSize: `${canvasSize * 0.58}px` }}
            className="font-hangul font-bold text-amber-200/60 dark:text-amber-500/20 leading-none"
          >
            {targetCharacter}
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={canvasSize}
          height={canvasSize}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="relative z-10 cursor-crosshair touch-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between text-[11px] sm:text-xs text-stone-500 dark:text-slate-400 pt-1 gap-1">
        <span>Trace character with finger or mouse</span>
        {hasDrawn && (
          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
            <Check className="w-3.5 h-3.5" /> Looking great!
          </span>
        )}
      </div>
    </div>
  );
};
