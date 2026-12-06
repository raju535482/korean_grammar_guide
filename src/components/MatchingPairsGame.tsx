import React, { useState, useEffect } from 'react';
import { VocabItem } from '../types';
import { speakKorean } from '../utils/speech';
import { Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MatchingPairsGameProps {
  vocab: VocabItem[];
  audioSpeed?: 1.0 | 0.7;
}

export const MatchingPairsGame: React.FC<MatchingPairsGameProps> = ({ vocab, audioSpeed = 1.0 }) => {
  const [pairs, setPairs] = useState<VocabItem[]>([]);
  const [koreanCards, setKoreanCards] = useState<VocabItem[]>([]);
  const [englishCards, setEnglishCards] = useState<VocabItem[]>([]);
  const [selectedKorean, setSelectedKorean] = useState<string | null>(null);
  const [selectedEnglish, setSelectedEnglish] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<boolean>(false);

  const initGame = () => {
    const sample = [...vocab].sort(() => 0.5 - Math.random()).slice(0, Math.min(5, vocab.length));
    setPairs(sample);
    setKoreanCards([...sample].sort(() => 0.5 - Math.random()));
    setEnglishCards([...sample].sort(() => 0.5 - Math.random()));
    setSelectedKorean(null);
    setSelectedEnglish(null);
    setMatchedIds([]);
    setWrongPair(false);
  };

  useEffect(() => {
    initGame();
  }, [vocab]);

  useEffect(() => {
    if (selectedKorean && selectedEnglish) {
      if (selectedKorean === selectedEnglish) {
        const nextMatched = [...matchedIds, selectedKorean];
        setMatchedIds(nextMatched);
        setSelectedKorean(null);
        setSelectedEnglish(null);
        if (nextMatched.length === pairs.length && pairs.length > 0) {
          confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
        }
      } else {
        setWrongPair(true);
        setTimeout(() => {
          setSelectedKorean(null);
          setSelectedEnglish(null);
          setWrongPair(false);
        }, 600);
      }
    }
  }, [selectedKorean, selectedEnglish]);

  if (pairs.length < 2) return null;

  const isAllMatched = matchedIds.length === pairs.length;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border-2 border-stone-200 dark:border-slate-700 p-4 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between border-b border-stone-100 dark:border-slate-700 pb-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Matching Pairs Mini-Game
          </span>
          <h4 className="text-base font-bold text-stone-900 dark:text-white">
            Match Korean Words to Their Meaning
          </h4>
        </div>
        <button
          type="button"
          onClick={initGame}
          className="px-3 py-1.5 rounded-xl border border-stone-300 dark:border-slate-600 text-xs font-semibold text-stone-600 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-700 flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Shuffle
        </button>
      </div>

      {isAllMatched ? (
        <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-300 dark:border-emerald-700 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <p className="text-base font-bold text-emerald-900 dark:text-emerald-200">
            All {pairs.length} Pairs Matched! 🎉
          </p>
          <button
            type="button"
            onClick={initGame}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
          >
            Play Again
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Korean Column */}
          <div className="space-y-2">
            {koreanCards.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedKorean === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => {
                    setSelectedKorean(item.id);
                    speakKorean(item.audioText || item.korean, audioSpeed);
                  }}
                  className={`w-full p-3 rounded-xl border-2 font-hangul text-base sm:text-lg font-bold transition-all cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-600 opacity-50'
                      : isSelected
                      ? wrongPair
                        ? 'bg-rose-50 border-rose-500 text-rose-800'
                        : 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-amber-900 dark:text-amber-200 ring-2 ring-amber-200'
                      : 'bg-stone-50 dark:bg-slate-700/60 border-stone-200 dark:border-slate-600 text-stone-900 dark:text-white hover:border-amber-400'
                  }`}
                >
                  {item.korean}
                </button>
              );
            })}
          </div>

          {/* English Column */}
          <div className="space-y-2">
            {englishCards.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedEnglish === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedEnglish(item.id)}
                  className={`w-full p-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 min-h-[52px] ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-600 opacity-50'
                      : isSelected
                      ? wrongPair
                        ? 'bg-rose-50 border-rose-500 text-rose-800'
                        : 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-amber-900 dark:text-amber-200 ring-2 ring-amber-200'
                      : 'bg-stone-50 dark:bg-slate-700/60 border-stone-200 dark:border-slate-600 text-stone-700 dark:text-slate-200 hover:border-amber-400'
                  }`}
                >
                  {item.emoji && <span>{item.emoji}</span>}
                  <span className="truncate">{item.english}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
