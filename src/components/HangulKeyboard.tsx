import React from 'react';
import { appendJamo, backspaceJamo } from '../utils/hangul';

// Common Hangul jamo layout for on-screen typing assistance
const CONSONANTS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const VOWELS = ['ㅏ', 'ㅑ', 'ㅓ', 'ㅕ', 'ㅗ', 'ㅛ', 'ㅜ', 'ㅠ', 'ㅡ', 'ㅣ', 'ㅐ', 'ㅔ'];

interface HangulKeyboardProps {
  value?: string;
  onChange?: (newValue: string) => void;
  onInsert?: (char: string) => void;
  onBackspace?: () => void;
  onSpace?: () => void;
  onClear?: () => void;
}

export const HangulKeyboard: React.FC<HangulKeyboardProps> = ({
  value,
  onChange,
  onInsert,
  onBackspace,
  onSpace,
  onClear,
}) => {
  const handleJamoClick = (jamo: string) => {
    if (onChange && value !== undefined) {
      onChange(appendJamo(value, jamo));
    } else if (onInsert) {
      onInsert(jamo);
    }
  };

  const handleBackspaceClick = () => {
    if (onChange && value !== undefined) {
      onChange(backspaceJamo(value));
    } else if (onBackspace) {
      onBackspace();
    }
  };

  const handleSpaceClick = () => {
    if (onChange && value !== undefined) {
      onChange(value + ' ');
    } else if (onSpace) {
      onSpace();
    }
  };

  const handleClearClick = () => {
    if (onChange) {
      onChange('');
    } else if (onClear) {
      onClear();
    }
  };

  return (
    <div className="bg-stone-100/90 dark:bg-slate-800/90 border border-stone-200 dark:border-slate-700 rounded-2xl p-2.5 sm:p-3 shadow-inner space-y-2 w-full">
      <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold text-stone-500 dark:text-slate-400 uppercase tracking-wider px-1">
        <span>On-Screen Hangul Keyboard (Auto-Composing)</span>
        <button
          type="button"
          onClick={handleClearClick}
          className="text-stone-400 hover:text-stone-700 dark:hover:text-slate-200 underline cursor-pointer"
        >
          Clear Input
        </button>
      </div>

      {/* Consonants Row */}
      <div className="flex flex-wrap gap-1 sm:gap-1.5 justify-center">
        {CONSONANTS.map((c) => (
          <button
            type="button"
            key={c}
            onClick={() => handleJamoClick(c)}
            className="w-7 sm:w-8 h-8 sm:h-9 rounded-lg bg-white dark:bg-slate-700 border border-stone-300 dark:border-slate-600 font-hangul text-sm sm:text-base font-bold text-stone-800 dark:text-slate-100 hover:bg-amber-100 dark:hover:bg-amber-900/50 hover:border-amber-400 active:scale-95 transition-all shadow-2xs cursor-pointer flex items-center justify-center"
          >
            {c}
          </button>
        ))}
      </div>

      {/* Vowels Row */}
      <div className="flex flex-wrap gap-1 sm:gap-1.5 justify-center">
        {VOWELS.map((v) => (
          <button
            type="button"
            key={v}
            onClick={() => handleJamoClick(v)}
            className="w-7 sm:w-8 h-8 sm:h-9 rounded-lg bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 font-hangul text-sm sm:text-base font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-200 dark:hover:bg-amber-900/60 hover:border-amber-400 active:scale-95 transition-all shadow-2xs cursor-pointer flex items-center justify-center"
          >
            {v}
          </button>
        ))}
      </div>

      {/* Control Buttons (Space, Backspace) */}
      <div className="flex items-center justify-center gap-2 pt-1">
        <button
          type="button"
          onClick={handleSpaceClick}
          className="flex-1 max-w-[160px] py-2 bg-white dark:bg-slate-700 border border-stone-300 dark:border-slate-600 rounded-lg text-xs font-semibold text-stone-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-600 active:scale-95 transition-all cursor-pointer shadow-2xs text-center"
        >
          Space (띄어쓰기)
        </button>
        <button
          type="button"
          onClick={handleBackspaceClick}
          className="px-4 py-2 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 active:scale-95 transition-all cursor-pointer shadow-2xs text-center"
        >
          ⌫ Backspace
        </button>
      </div>
    </div>
  );
};
