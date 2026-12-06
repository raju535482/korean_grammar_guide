// Unicode Hangul Syllable Composition & Decomposition Utilities
// Hangul Syllables block: U+AC00 to U+D7A3
// Formula: 0xAC00 + (initialIndex * 21 * 28) + (medialIndex * 28) + finalIndex

const INITIAL_CONSONANTS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const MEDIAL_VOWELS = [
  'ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ',
  'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ',
];

const FINAL_CONSONANTS = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ',
  'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ',
  'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

const COMPOUND_VOWELS: Record<string, string> = {
  'ㅗㅏ': 'ㅘ', 'ㅗㅐ': 'ㅙ', 'ㅗㅣ': 'ㅚ',
  'ㅜㅓ': 'ㅝ', 'ㅜㅔ': 'ㅞ', 'ㅜㅣ': 'ㅟ',
  'ㅡㅣ': 'ㅢ',
};

const COMPOUND_FINALS: Record<string, string> = {
  'ㄱㅅ': 'ㄳ', 'ㄴㅈ': 'ㄵ', 'ㄴㅎ': 'ㄶ',
  'ㄹㄱ': 'ㄺ', 'ㄹㅁ': 'ㄻ', 'ㄹㅂ': 'ㄼ',
  'ㄹㅅ': 'ㄽ', 'ㄹㅌ': 'ㄾ', 'ㄹㅍ': 'ㄿ',
  'ㄹㅎ': 'ㅀ', 'ㅂㅅ': 'ㅄ',
};

const SPLIT_COMPOUND_FINAL: Record<string, [string, string]> = {
  'ㄳ': ['ㄱ', 'ㅅ'], 'ㄵ': ['ㄴ', 'ㅈ'], 'ㄶ': ['ㄴ', 'ㅎ'],
  'ㄺ': ['ㄹ', 'ㄱ'], 'ㄻ': ['ㄹ', 'ㅁ'], 'ㄼ': ['ㄹ', 'ㅂ'],
  'ㄽ': ['ㄹ', 'ㅅ'], 'ㄾ': ['ㄹ', 'ㅌ'], 'ㄿ': ['ㄹ', 'ㅍ'],
  'ㅀ': ['ㄹ', 'ㅎ'], 'ㅄ': ['ㅂ', 'ㅅ'],
};

export function isHangulSyllable(ch: string): boolean {
  if (!ch) return false;
  const code = ch.charCodeAt(0);
  return code >= 0xac00 && code <= 0xd7a3;
}

export function composeSyllable(initial: string, medial: string, final: string = ''): string | null {
  const i = INITIAL_CONSONANTS.indexOf(initial);
  const m = MEDIAL_VOWELS.indexOf(medial);
  const f = FINAL_CONSONANTS.indexOf(final);
  if (i === -1 || m === -1 || f === -1) return null;
  return String.fromCharCode(0xac00 + i * 21 * 28 + m * 28 + f);
}

export function decomposeSyllable(ch: string): { initial: string; medial: string; final: string } | null {
  if (!isHangulSyllable(ch)) return null;
  const code = ch.charCodeAt(0) - 0xac00;
  const f = code % 28;
  const m = ((code - f) / 28) % 21;
  const i = Math.floor((code - f) / 28 / 21);
  return {
    initial: INITIAL_CONSONANTS[i],
    medial: MEDIAL_VOWELS[m],
    final: FINAL_CONSONANTS[f],
  };
}

/**
 * Appends a single Jamo (consonant or vowel) to an existing Korean string,
 * automatically composing syllable blocks (e.g., ㄱ + ㅏ -> 가, 가 + ㅂ -> 갑).
 */
export function appendJamo(text: string, jamo: string): string {
  if (!text) return jamo;
  const lastChar = text[text.length - 1];
  const prefix = text.slice(0, -1);

  const isConsonant = INITIAL_CONSONANTS.includes(jamo);
  const isVowel = MEDIAL_VOWELS.includes(jamo);

  // Case 1: Last char is a standalone initial consonant + new vowel -> compose [C + V]
  if (INITIAL_CONSONANTS.includes(lastChar) && isVowel) {
    const composed = composeSyllable(lastChar, jamo);
    return composed ? prefix + composed : text + jamo;
  }

  // Case 2: Last char is a composed Hangul syllable
  if (isHangulSyllable(lastChar)) {
    const parts = decomposeSyllable(lastChar);
    if (!parts) return text + jamo;

    // 2a: No final consonant yet
    if (!parts.final) {
      // Combine compound vowel if possible (e.g. 고 + ㅏ -> 과)
      if (isVowel && COMPOUND_VOWELS[parts.medial + jamo]) {
        const composed = composeSyllable(parts.initial, COMPOUND_VOWELS[parts.medial + jamo]);
        return composed ? prefix + composed : text + jamo;
      }
      // Add final consonant (batchim) if valid
      if (isConsonant && FINAL_CONSONANTS.includes(jamo)) {
        const composed = composeSyllable(parts.initial, parts.medial, jamo);
        return composed ? prefix + composed : text + jamo;
      }
    } else {
      // 2b: Already has a final consonant
      if (isVowel) {
        // Check if final is compound (e.g., 값 + ㅏ -> 갑사)
        if (SPLIT_COMPOUND_FINAL[parts.final]) {
          const [stay, move] = SPLIT_COMPOUND_FINAL[parts.final];
          const first = composeSyllable(parts.initial, parts.medial, stay);
          const second = composeSyllable(move, jamo);
          if (first && second) return prefix + first + second;
        }
        // Move single final consonant to next syllable's initial (e.g., 감 + ㅏ -> 가마)
        if (INITIAL_CONSONANTS.includes(parts.final)) {
          const first = composeSyllable(parts.initial, parts.medial, '');
          const second = composeSyllable(parts.final, jamo);
          if (first && second) return prefix + first + second;
        }
      } else if (isConsonant && COMPOUND_FINALS[parts.final + jamo]) {
        const composed = composeSyllable(parts.initial, parts.medial, COMPOUND_FINALS[parts.final + jamo]);
        return composed ? prefix + composed : text + jamo;
      }
    }
  }

  return text + jamo;
}

/**
 * Smart backspace: if the last character is a composed syllable,
 * peels off the last jamo instead of deleting the whole block.
 */
export function backspaceJamo(text: string): string {
  if (!text) return '';
  const lastChar = text[text.length - 1];
  const prefix = text.slice(0, -1);

  if (isHangulSyllable(lastChar)) {
    const parts = decomposeSyllable(lastChar);
    if (parts) {
      if (parts.final) {
        if (SPLIT_COMPOUND_FINAL[parts.final]) {
          const [stay] = SPLIT_COMPOUND_FINAL[parts.final];
          const updated = composeSyllable(parts.initial, parts.medial, stay);
          if (updated) return prefix + updated;
        }
        const updated = composeSyllable(parts.initial, parts.medial, '');
        if (updated) return prefix + updated;
      }
      return prefix + parts.initial;
    }
  }

  return prefix;
}
