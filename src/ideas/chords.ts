// Chords as the song sources write them. The theory core's chord list feeds the quizzes, the mastery map and
// the daily tips, so the few types that only songs need (power chords, m11, maj7sus2, m7add11) live here
// instead of there. Roman numerals still come from the core: degree from the interval to the tonic, case and
// suffix from romanNumeral, with a small rule for the local types.
import { Note, parseNote, intervalBetween, degreeName } from '../theory/note';
import { CHORDS, Chord, ChordDef, chordSymbol, romanNumeral } from '../theory/chord';

const local = (id: string, suffix: string, nameCa: string, formula: string): ChordDef =>
  ({ id, suffix, nameCa, formula: formula.split(' '), tier: 1 });

/** Chord types used only by song cards. */
export const SONG_CHORDS: ChordDef[] = [
  local('5', '5', 'acord de quinta (power chord): sense tercera, ni major ni menor', '1 5'),
  local('m11', 'm11', 'menor amb 7a, 9a i 11a', '1 b3 5 b7 9 11'),
  local('maj7sus2', 'maj7sus2', 'suspès de segona amb 7a major', '1 2 5 7'),
  local('m7add11', 'm7add11', 'menor amb 7a i 11a afegida', '1 b3 5 b7 11'),
];

const ALL = [...SONG_CHORDS, ...CHORDS];
const normalize = (suffix: string): string => suffix.replace(/♭/g, 'b').replace(/♯/g, '#');
const BY_SUFFIX = new Map(ALL.map((d) => [normalize(d.suffix), d]));

/** Parse a chord symbol in American letters ("F♯m7", "Bb5", "Amaj7sus2"). Throws on anything unknown. */
export function parseChord(symbol: string): Chord {
  const m = /^([A-G](?:#|b|♯|♭)?)(.*)$/.exec(symbol.trim());
  if (!m) throw new Error(`Bad chord: ${symbol}`);
  const def = BY_SUFFIX.get(normalize(m[2]));
  if (!def) throw new Error(`Unknown chord type in ${symbol}`);
  return { root: parseNote(m[1]), def };
}

const isLocal = (d: ChordDef): boolean => SONG_CHORDS.some((x) => x.id === d.id);

/** Roman numeral of a chord relative to a tonic, in the app's convention (bVII, iv, V7…). */
export function romanFor(tonic: Note, ch: Chord): string {
  const degree = degreeName(intervalBetween(tonic, ch.root));
  if (!isLocal(ch.def)) return romanNumeral(degree, ch.def.id);
  // A power chord has no third: the numeral takes the upper case and the "5" says so.
  const quality = ch.def.formula.includes('b3') ? 'm' : 'maj';
  const suffix = ch.def.id === '5' ? '5' : ch.def.suffix.replace(/^m(?!aj)/, '');
  return romanNumeral(degree, quality) + suffix;
}

/** "ii11 = Bm11": the numeral always paired with the chord. */
export const pairOf = (tonic: Note, ch: Chord): string => `${romanFor(tonic, ch)} = ${chordSymbol(ch)}`;
