import React, { useState } from 'react';
import { composeSyllable } from '../utils/hangul';
import { AudioButton } from './AudioButton';
import { Blocks, Sparkles } from 'lucide-react';

const INITIALS = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅎ'];
const VOWELS = [
  { char: 'ㅏ', rom: 'a', layout: 'vertical' },
  { char: 'ㅓ', rom: 'eo', layout: 'vertical' },
  { char: 'ㅗ', rom: 'o', layout: 'horizontal' },
  { char: 'ㅜ', rom: 'u', layout: 'horizontal' },
  { char: 'ㅡ', rom: 'eu', layout: 'horizontal' },
  { char: 'ㅣ', rom: 'i', layout: 'vertical' },
];
const BATCHIMS = ['', 'ㄱ', 'ㄴ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];

interface SyllableBuilderProps {
  audioSpeed?: 1.0 | 0.7;
}

export const SyllableBuilder: React.FC<SyllableBuilderProps> = ({ audioSpeed = 1.0 }) => {
  const [initial, setInitial] = useState('ㄱ');
  const [vowel, setVowel] = useState(VOWELS[0]);
  const [batchim, setBatchim] = useState('');

  const composed = composeSyllable(initial, vowel.char, batchim) || '가';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-amber-200 dark:border-slate-700 p-4 sm:p-6 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 dark:border-slate-700 pb-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <Blocks className="w-4 h-4" />
            Interactive LEGO Syllable Sandbox
          </span>
          <h3 className="text-base sm:text-lg font-bold text-stone-900 dark:text-white mt-0.5">
            Snap Consonants & Vowels Together
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <AudioButton text={composed} speed={audioSpeed} size="md" variant="primary" label="Hear Block" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Live Preview Box */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center bg-amber-50/70 dark:bg-slate-900/60 border-2 border-dashed border-amber-300 dark:border-amber-700/60 rounded-2xl p-6 space-y-2">
          <span className="font-hangul text-7xl sm:text-8xl font-black text-stone-900 dark:text-white leading-none">
            {composed}
          </span>
          <div className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 pt-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {vowel.layout === 'vertical' ? 'Side-by-Side [C | V]' : 'Top-to-Bottom [C / V]'}
              {batchim ? ' + Basement' : ''}
            </span>
          </div>
        </div>

        {/* Selectors */}
        <div className="lg:col-span-8 space-y-3.5">
          {/* Initial Consonant */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1.5">
              1. Pick Initial Consonant (초성)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {INITIALS.map((c) => (
                <button
                  key={c}
                  onClick={() => setInitial(c)}
                  className={`w-9 h-9 rounded-xl font-hangul text-base font-bold transition-all cursor-pointer ${
                    initial === c
                      ? 'bg-blue-500 text-white shadow-xs scale-105'
                      : 'bg-stone-100 dark:bg-slate-700 text-stone-800 dark:text-stone-200 hover:bg-blue-100 dark:hover:bg-slate-600'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Vowel */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1.5">
              2. Pick Vowel (중성)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {VOWELS.map((v) => (
                <button
                  key={v.char}
                  onClick={() => setVowel(v)}
                  className={`px-3 h-9 rounded-xl font-hangul text-base font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    vowel.char === v.char
                      ? 'bg-emerald-500 text-white shadow-xs scale-105'
                      : 'bg-stone-100 dark:bg-slate-700 text-stone-800 dark:text-stone-200 hover:bg-emerald-100 dark:hover:bg-slate-600'
                  }`}
                >
                  <span>{v.char}</span>
                  <span className="text-[10px] font-mono opacity-80">({v.rom})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Optional Batchim */}
          <div>
            <label className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-1.5">
              3. Optional Basement Batchim (받침)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {BATCHIMS.map((b) => (
                <button
                  key={b || 'none'}
                  onClick={() => setBatchim(b)}
                  className={`px-3 h-9 rounded-xl font-hangul text-sm font-bold transition-all cursor-pointer ${
                    batchim === b
                      ? 'bg-purple-500 text-white shadow-xs scale-105'
                      : 'bg-stone-100 dark:bg-slate-700 text-stone-800 dark:text-stone-200 hover:bg-purple-100 dark:hover:bg-slate-600'
                  }`}
                >
                  {b || 'None'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
