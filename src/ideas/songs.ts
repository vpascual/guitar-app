// Song cards for "Idees de cançons". Facts only from the cited sources; whatever no source gives is marked
// "cal comprovar-ho d'oïda" and never filled in. Chords are written as the source gives them, simplified to
// the triad or seventh where a source piles on colours or inversions (the card says so). Roman numerals are
// relative to the tonic of the card, or of the section when the source says the section has its own centre;
// a unit test recomputes every numeral from the chords with the theory core.
//
// Sources checked in November 2026: Wikipedia articles (en.wikipedia.org), Hooktheory TheoryTabs
// (www.hooktheory.com, analyses written by users), the "Copenhague" score shared by Centro La Tortuga,
// El Giradiscos' review of "Mapas" and Rock in Spain's interview with Vetusta Morla.

export type SourceId = 'wikipedia' | 'hooktheory' | 'partitura' | 'oida' | 'giradiscos' | 'rockinspain';

export const SOURCE_CA: Record<SourceId, string> = {
  wikipedia: 'font: Wikipedia',
  hooktheory: 'font: Hooktheory',
  partitura: 'font: partitura (Centro La Tortuga)',
  oida: 'cal comprovar-ho d\'oïda',
  giradiscos: 'font: El Giradiscos',
  rockinspain: 'font: Rock in Spain',
};

export type BandId = 'radiohead' | 'placebo' | 'muse' | 'foo-fighters' | 'qotsa' | 'nirvana' | 'pixies' | 'smashing-pumpkins' | 'vetusta-morla';

export const BAND_CA: Record<BandId, string> = {
  radiohead: 'Radiohead', placebo: 'Placebo', muse: 'Muse', 'foo-fighters': 'Foo Fighters', qotsa: 'Queens of the Stone Age',
  nirvana: 'Nirvana', pixies: 'Pixies', 'smashing-pumpkins': 'The Smashing Pumpkins', 'vetusta-morla': 'Vetusta Morla',
};

/** Form families of the structure gallery. */
export type FormId = 'breakdown' | 'riff' | 'quiet-loud' | 'multi-part' | 'no-return' | 'complete';

export interface Progression {
  /** Chord symbols as the source writes them, space-separated. */
  chords: string;
  /** Roman numerals, space-separated, one per chord. */
  romans: string;
  src: SourceId;
  note?: string;
}

export interface CardSection {
  name: string;
  /** Tonic of this section when the source puts it in another centre, e.g. "C". */
  tonic?: string;
  centreCa?: string;
  prog?: Progression;
  /** A second reading from another source, shown next to the first. */
  alt?: Progression;
  note?: string;
}

export interface FormPart {
  label: string;
  name: string;
  /** Only when a source gives the bar count. */
  bars?: number;
}

export interface CardForm {
  parts: FormPart[];
  src: SourceId;
  /** False when the source covers only part of the song; the diagram then ends in "?". */
  complete: boolean;
  note?: string;
}

export interface SourceLink {
  src: SourceId;
  url: string;
}

export interface SongCard {
  id: string;
  band: BandId;
  title: string;
  /** Tonic in letters, e.g. "G", "Ab". */
  tonic: string;
  keyCa: string;
  keySrc: SourceId;
  tempo?: { bpm: number; src: SourceId };
  sections: CardSection[];
  form?: CardForm;
  formIds?: FormId[];
  techniques: string[];
  notes?: { text: string; src: SourceId }[];
  links: SourceLink[];
}

const W = (article: string): SourceLink => ({ src: 'wikipedia', url: `https://en.wikipedia.org/wiki/${article}` });
const H = (path: string): SourceLink => ({ src: 'hooktheory', url: `https://www.hooktheory.com/theorytab/view/${path}` });
const SIMPLE = 'Acords simplificats a la tríada o la 7a i sense inversions; la font hi afegeix colors.';

export const SONGS: SongCard[] = [
  // ---------------- Radiohead ----------------
  {
    id: 'creep', band: 'radiohead', title: 'Creep', tonic: 'G', keyCa: 'Sol major', keySrc: 'wikipedia',
    tempo: { bpm: 92, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'G B C Cm', romans: 'I III IV iv', src: 'wikipedia' }, note: 'Acords arpegiats.' },
      { name: 'Tornada', prog: { chords: 'G B C Cm', romans: 'I III IV iv', src: 'wikipedia' }, note: 'Les dues primeres, amb power chords distorsionats; l\'última torna a ser arpegiada.' },
      { name: 'Pont', prog: { chords: 'G B C Cm', romans: 'I III IV iv', src: 'wikipedia' }, note: 'La progressió es repeteix a tota la cançó.' },
    ],
    form: {
      parts: [{ label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' }, { label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' }],
      src: 'oida', complete: false,
      note: 'Wikipedia diu que hi ha versos, tres tornades i un pont (middle eight), però no l\'ordre exacte.',
    },
    formIds: ['quiet-loud'],
    techniques: ['fluix-fort', 'mateixos-acords', 'iv-manllevat', 'linia-cromatica'],
    notes: [
      { text: 'Wikipedia ho llegeix com I = G, V7/vi = B, IV = C, iv = Cm: el Si major fa de dominant de vi = Em, un acord que no arriba mai.', src: 'wikipedia' },
      { text: 'La nota més aguda de cada acord fa una línia cromàtica que puja i baixa: 5a, 5a augmentada, 6a i 6a bemoll de la tonalitat.', src: 'wikipedia' },
    ],
    links: [W('Creep_(Radiohead_song)'), H('radiohead/creep')],
  },
  {
    id: 'karma-police', band: 'radiohead', title: 'Karma Police', tonic: 'A', keyCa: 'ambigua: La menor/dòric al vers, Sol major a la tornada', keySrc: 'wikipedia',
    tempo: { bpm: 74, src: 'hooktheory' },
    sections: [
      { name: 'Vers', centreCa: 'La menor o dòric (o Mi menor/frigi, segons Wikipedia)',
        prog: { chords: 'Am F#m7b5 Em G Am F Em G', romans: 'i viø7 v bVII i bVI v bVII', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', tonic: 'G', centreCa: 'Sol major', prog: { chords: 'C D G F#7', romans: 'IV V I VII7', src: 'hooktheory', note: SIMPLE } },
      { name: 'Secció final', tonic: 'B', centreCa: 'Si menor o Re major', prog: { chords: 'Bm D G D', romans: 'i bIII bVI bIII', src: 'hooktheory' } },
    ],
    form: {
      parts: [{ label: 'I', name: 'Intro' }, { label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' }, { label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' },
        { label: 'C', name: 'Secció nova' }, { label: 'D', name: 'Final' }],
      src: 'wikipedia', complete: true,
      note: 'Després de dues voltes de vers i tornada, una secció nova que no torna enrere. L\'últim minut, la guitarra fa autooscil·lar un delay.',
    },
    formIds: ['no-return'],
    techniques: ['menor-major', 'outro-llarg', 'colors-modals'],
    notes: [{ text: 'Wikipedia la cita com a exemple de forma «terminalment climàctica» (Osborn): la cançó acaba en una secció nova en lloc de tornar a la tornada.', src: 'wikipedia' }],
    links: [W('Karma_Police'), H('radiohead/karma-police')],
  },
  {
    id: 'paranoid-android', band: 'radiohead', title: 'Paranoid Android', tonic: 'G', keyCa: 'canvia a cada part: Sol menor, La menor, Do/Re menor', keySrc: 'wikipedia',
    tempo: { bpm: 82, src: 'wikipedia' },
    sections: [
      { name: 'Part 1', centreCa: 'Sol menor, 82 bpm', note: 'Guitarra acústica i percussió; acords: cal comprovar-ho d\'oïda.' },
      { name: 'Part 2', tonic: 'A', centreCa: 'La menor, mateix tempo', note: 'Ritme diferent i alguns fragments en un altre compàs; acaba amb un solo distorsionat.' },
      { name: 'Part 3', tonic: 'C', centreCa: 'entre Do menor i Re menor, 62 bpm', note: 'Un bucle d\'acords que recorda una passacaglia barroca, amb cor de veus.' },
      { name: 'Part 4', tonic: 'A', centreCa: 'represa de la part 2', note: 'Coda instrumental; acaba amb un motiu cromàtic descendent.' },
    ],
    form: {
      parts: [{ label: 'A', name: 'Part 1' }, { label: 'B', name: 'Part 2' }, { label: 'C', name: 'Part 3' }, { label: 'B', name: 'Part 4 (represa)' }],
      src: 'wikipedia', complete: true,
    },
    formIds: ['multi-part'],
    techniques: ['linia-cromatica', 'outro-llarg'],
    notes: [{ text: 'Els acords de Hooktheory són massa densos per resumir-los sense inventar: cal comprovar-los d\'oïda.', src: 'oida' }],
    links: [W('Paranoid_Android'), H('radiohead/paranoid-android')],
  },
  {
    id: 'just', band: 'radiohead', title: 'Just', tonic: 'C', keyCa: 'Do major', keySrc: 'hooktheory',
    tempo: { bpm: 88, src: 'hooktheory' },
    sections: [
      { name: 'Intro', prog: { chords: 'C Eb D F', romans: 'I bIII II IV', src: 'hooktheory' } },
      { name: 'Vers', prog: { chords: 'Am Ab Eb F', romans: 'vi bVI bIII IV', src: 'hooktheory' } },
      { name: 'Pre-tornada', prog: { chords: 'Am Ab G F', romans: 'vi bVI V IV', src: 'hooktheory', note: 'Sense l\'acord de pas bVsus4 = G♭sus4 que la font posa entre V = G i IV = F.' } },
      { name: 'Tornada', prog: { chords: 'C Eb D F', romans: 'I bIII II IV', src: 'hooktheory' } },
    ],
    techniques: ['linia-cromatica', 'iv-manllevat'],
    notes: [{ text: 'Segons Thom Yorke, Jonny Greenwood volia ficar-hi tants acords com pogués.', src: 'wikipedia' }],
    links: [W('Just_(song)'), H('radiohead/just')],
  },
  {
    id: 'no-surprises', band: 'radiohead', title: 'No Surprises', tonic: 'F', keyCa: 'Fa major', keySrc: 'wikipedia',
    tempo: { bpm: 75, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'F Bb Gm7 C', romans: 'I IV ii7 V', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'Gm7 C7 Gm7 C7', romans: 'ii7 V7 ii7 V7', src: 'hooktheory', note: SIMPLE } },
      { name: 'Pont', prog: { chords: 'C Bbm7 C Bbm7', romans: 'V iv7 V iv7', src: 'hooktheory' }, note: 'El iv7 = B♭m7 arriba al pont, no a la tornada.' },
    ],
    techniques: ['iv-manllevat'],
    links: [W('No_Surprises'), H('radiohead/no-surprises')],
  },
  // ---------------- Placebo ----------------
  {
    id: 'every-you-every-me', band: 'placebo', title: 'Every You Every Me', tonic: 'D', keyCa: 'Re menor', keySrc: 'hooktheory',
    tempo: { bpm: 133, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'Dm Bbmaj7 C7 Dm', romans: 'i bVImaj7 bVII7 i', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'Bbadd9 Dm7 Bb F Am', romans: 'bVIadd9 i7 bVI bIII v', src: 'hooktheory' } },
    ],
    techniques: ['colors-modals'],
    notes: [{ text: 'El v = Am és menor: és el menor natural (eòlic), sense sensible que empenyi cap a la tònica.', src: 'hooktheory' }],
    links: [H('placebo/every-you-every-me')],
  },
  {
    id: 'the-bitter-end', band: 'placebo', title: 'The Bitter End', tonic: 'D#', keyCa: 'Re♯ menor', keySrc: 'hooktheory',
    tempo: { bpm: 184, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'D#m B', romans: 'i bVI', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'D#m B', romans: 'i bVI', src: 'hooktheory', note: SIMPLE } },
    ],
    techniques: ['mateixos-acords'],
    links: [H('placebo/the-bitter-end')],
  },
  {
    id: 'song-to-say-goodbye', band: 'placebo', title: 'Song to Say Goodbye', tonic: 'G#', keyCa: 'Sol♯ menor', keySrc: 'hooktheory',
    tempo: { bpm: 165, src: 'hooktheory' },
    sections: [
      { name: 'Vers', centreCa: 'gira al voltant del 5è grau, en frigi',
        prog: { chords: 'D#m Esus2', romans: 'v bVIsus2', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'E B D# G#m Bmaj7 F#', romans: 'bVI bIII V i bIIImaj7 bVII', src: 'hooktheory', note: SIMPLE } },
    ],
    techniques: ['colors-modals'],
    notes: [{ text: 'Si el vers fa servir una nota pedal: cal comprovar-ho d\'oïda.', src: 'oida' }],
    links: [H('placebo/song-to-say-goodbye')],
  },
  // ---------------- Muse ----------------
  {
    id: 'plug-in-baby', band: 'muse', title: 'Plug In Baby', tonic: 'B', keyCa: 'Si menor', keySrc: 'wikipedia',
    tempo: { bpm: 136, src: 'hooktheory' },
    sections: [
      { name: 'Vers', tonic: 'D', centreCa: 'sona a Re major', prog: { chords: 'G D F#', romans: 'IV I III', src: 'hooktheory' } },
      { name: 'Tornada', centreCa: 'Si menor', prog: { chords: 'G Bm F#m G', romans: 'bVI i v bVI', src: 'hooktheory' } },
    ],
    techniques: ['riff-acords', 'menor-major', 'evitar-tonica'],
    notes: [
      { text: 'El riff de guitarra surt de l\'escala menor harmònica.', src: 'wikipedia' },
      { text: 'La cançó no comença ni acaba en l\'acord de tònica.', src: 'wikipedia' },
    ],
    links: [W('Plug_In_Baby'), H('muse/plug-in-baby')],
  },
  {
    id: 'hysteria', band: 'muse', title: 'Hysteria', tonic: 'A', keyCa: 'La menor', keySrc: 'hooktheory',
    tempo: { bpm: 186, src: 'hooktheory' },
    sections: [
      { name: 'Vers', centreCa: 'La menor harmònica', prog: { chords: 'Am E Dm', romans: 'i V iv', src: 'hooktheory' } },
      { name: 'Tornada', tonic: 'C', centreCa: 'Do major, la relativa', prog: { chords: 'C G Dm Am', romans: 'I V ii vi', src: 'hooktheory' } },
    ],
    techniques: ['menor-major', 'riff-acords'],
    notes: [{ text: 'El riff de baix es va convertir en un patró continu de semicorxeres.', src: 'wikipedia' }],
    links: [W('Hysteria_(Muse_song)'), H('muse/hysteria')],
  },
  {
    id: 'time-is-running-out', band: 'muse', title: 'Time Is Running Out', tonic: 'A', keyCa: 'La menor', keySrc: 'hooktheory',
    tempo: { bpm: 118, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'Am B E7 F G', romans: 'i II V7 bVI bVII', src: 'hooktheory' } },
      { name: 'Tornada', prog: { chords: 'F G Am C', romans: 'bVI bVII i bIII', src: 'hooktheory' } },
      { name: 'Pont', prog: { chords: 'Dm Am Dm Am E', romans: 'iv i iv i V', src: 'hooktheory' } },
    ],
    techniques: ['colors-modals'],
    links: [W('Time_Is_Running_Out_(Muse_song)'), H('muse/time-is-running-out')],
  },
  {
    id: 'uprising', band: 'muse', title: 'Uprising', tonic: 'D', keyCa: 'Re menor', keySrc: 'wikipedia',
    tempo: { bpm: 132, src: 'wikipedia' },
    sections: [
      { name: 'Vers', prog: { chords: 'Dm Gm F A', romans: 'i iv bIII V', src: 'hooktheory' } },
      { name: 'Tornada', prog: { chords: 'Dm Gm F A', romans: 'i iv bIII V', src: 'hooktheory' } },
    ],
    techniques: ['mateixos-acords'],
    links: [W('Uprising_(song)'), H('muse/uprising')],
  },
  {
    id: 'starlight', band: 'muse', title: 'Starlight', tonic: 'B', keyCa: 'Si major al vers, Sol♯ menor a la tornada', keySrc: 'hooktheory',
    tempo: { bpm: 122, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'B C#m G#m E', romans: 'I ii vi IV', src: 'hooktheory' } },
      { name: 'Tornada', tonic: 'G#', centreCa: 'Sol♯ menor, la relativa', prog: { chords: 'G#m D# E B', romans: 'i V bVI bIII', src: 'hooktheory', note: SIMPLE } },
      { name: 'Pont', tonic: 'G#', centreCa: 'Sol♯ menor', prog: { chords: 'C#m F# D# G#m A E A D#', romans: 'iv bVII V i bII bVI bII V', src: 'hooktheory' } },
    ],
    techniques: ['menor-major', 'colors-modals'],
    links: [W('Starlight_(Muse_song)'), H('muse/starlight')],
  },
  {
    id: 'knights-of-cydonia', band: 'muse', title: 'Knights of Cydonia', tonic: 'E', keyCa: 'Mi menor, amb modulacions', keySrc: 'wikipedia',
    sections: [
      { name: 'Intro', note: 'Comença a Mi menor, modula a Do menor i, quan entra el primer vers, a Sol♯ menor; al final del vers torna a Mi menor.' },
      { name: 'Pont', centreCa: 'Mi dòric', prog: { chords: 'Em Bm A Em', romans: 'i v IV i', src: 'hooktheory' } },
    ],
    form: {
      parts: [{ label: 'I', name: 'Intro (Mi m → Do m)' }, { label: 'A', name: 'Vers 1 (Sol♯ m → Mi m)' }],
      src: 'wikipedia', complete: false,
    },
    formIds: ['multi-part'],
    techniques: ['colors-modals'],
    links: [W('Knights_of_Cydonia'), H('muse/knights-of-cydonia')],
  },
  // ---------------- Foo Fighters ----------------
  {
    id: 'everlong', band: 'foo-fighters', title: 'Everlong', tonic: 'B', keyCa: 'Si menor al vers, Re major a la tornada', keySrc: 'hooktheory',
    tempo: { bpm: 158, src: 'hooktheory' },
    sections: [
      { name: 'Vers', centreCa: 'Si menor', prog: { chords: 'Dmaj7 Bsus2 Gsus2 Bsus2', romans: 'bIIImaj7 Isus2 bVIsus2 Isus2', src: 'hooktheory' } },
      { name: 'Tornada', tonic: 'D', centreCa: 'Re major, la relativa', prog: { chords: 'D Bm G D', romans: 'I vi IV I', src: 'hooktheory' } },
    ],
    techniques: ['menor-major'],
    notes: [{ text: 'La guitarra va afinada en Re baixat (drop D).', src: 'wikipedia' }],
    links: [W('Everlong'), H('foo-fighters/everlong')],
  },
  {
    id: 'monkey-wrench', band: 'foo-fighters', title: 'Monkey Wrench', tonic: 'B', keyCa: 'Si major', keySrc: 'wikipedia',
    tempo: { bpm: 174, src: 'wikipedia' },
    sections: [
      { name: 'Intro', prog: { chords: 'B5 F#5 E5', romans: 'I5 V5 IV5', src: 'wikipedia' },
        alt: { chords: 'B E Bm', romans: 'I IV i', src: 'hooktheory', note: SIMPLE },
        note: 'Una línia de guitarra descendent per sobre del riff d\'acords.' },
      { name: 'Vers', note: 'La mateixa idea que la intro, apagada amb el palmell (palm mute) i més tallada.' },
      { name: 'Pre-tornada', prog: { chords: 'E5', romans: 'IV5', src: 'wikipedia' } },
      { name: 'Tornada', prog: { chords: 'B5 G#5 F#5 E5 F#5 E5 C5 B5', romans: 'I5 VI5 V5 IV5 V5 IV5 bII5 I5', src: 'wikipedia' } },
    ],
    form: {
      parts: [{ label: 'I', name: 'Intro', bars: 8 }, { label: '·', name: 'Compàs de 3/4', bars: 1 }, { label: 'A', name: 'Vers' }, { label: 'P', name: 'Pre-tornada' }, { label: 'B', name: 'Tornada' }],
      src: 'wikipedia', complete: false,
      note: 'Intro: una frase de quatre compassos dues vegades. Wikipedia no diu la llargada de les altres seccions.',
    },
    formIds: ['riff'],
    techniques: ['riff-acords', 'linia-cromatica'],
    links: [W('Monkey_Wrench_(song)'), H('foo-fighters/monkey-wrench')],
  },
  {
    id: 'best-of-you', band: 'foo-fighters', title: 'Best of You', tonic: 'E', keyCa: 'Mi major', keySrc: 'hooktheory',
    tempo: { bpm: 126, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'C#m7 Aadd9', romans: 'vi7 IVadd9', src: 'hooktheory' } },
      { name: 'Tornada', prog: { chords: 'C#m B A', romans: 'vi V IV', src: 'hooktheory', note: SIMPLE } },
    ],
    techniques: ['evitar-tonica'],
    notes: [{ text: 'Ni el vers ni la tornada passen per l\'acord de tònica.', src: 'hooktheory' }],
    links: [W('Best_of_You'), H('foo-fighters/best-of-you')],
  },
  {
    id: 'the-pretender', band: 'foo-fighters', title: 'The Pretender', tonic: 'A', keyCa: 'La menor', keySrc: 'wikipedia',
    tempo: { bpm: 173, src: 'hooktheory' },
    sections: [
      { name: 'Intro', prog: { chords: 'Am Em C Am D F', romans: 'i v bIII i IV bVI', src: 'hooktheory', note: SIMPLE } },
      { name: 'Vers', prog: { chords: 'Am D F', romans: 'i IV bVI', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'Am Em C Am D F', romans: 'i v bIII i IV bVI', src: 'hooktheory', note: SIMPLE } },
    ],
    techniques: ['colors-modals'],
    notes: [{ text: 'IV = D (dòric) i bVI = F (eòlic) conviuen a la mateixa frase.', src: 'hooktheory' }],
    links: [W('The_Pretender_(Foo_Fighters_song)'), H('foo-fighters/the-pretender')],
  },
  {
    id: 'learn-to-fly', band: 'foo-fighters', title: 'Learn to Fly', tonic: 'B', keyCa: 'Si mixolidi', keySrc: 'hooktheory',
    tempo: { bpm: 136, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'Bsus2 F#m11 E', romans: 'Isus2 v11 IV', src: 'hooktheory' } },
      { name: 'Pont', centreCa: 'Si menor', prog: { chords: 'Bsus4 G D E', romans: 'Isus4 bVI bIII IV', src: 'hooktheory' } },
    ],
    techniques: ['colors-modals'],
    links: [W('Learn_to_Fly'), H('foo-fighters/learn-to-fly')],
  },
  {
    id: 'times-like-these', band: 'foo-fighters', title: 'Times Like These', tonic: 'D', keyCa: 'Re mixolidi', keySrc: 'wikipedia',
    tempo: { bpm: 145, src: 'wikipedia' },
    sections: [
      { name: 'Vers', prog: { chords: 'D Am C Em', romans: 'I v bVII ii', src: 'hooktheory', note: 'De la versió acústica.' } },
      { name: 'Tornada', note: 'Agrupada en frases de tres compassos en lloc de quatre.' },
    ],
    form: {
      parts: [{ label: 'I', name: 'Intro 8/4', bars: 4 }, { label: 'I', name: 'Intro 7/4', bars: 8 }, { label: 'I', name: 'Intro 8/4', bars: 3 }, { label: 'A', name: 'Vers' }],
      src: 'wikipedia', complete: false,
    },
    techniques: ['colors-modals'],
    links: [W('Times_Like_These_(Foo_Fighters_song)'), H('foo-fighters/times-like-these---acoustic-version')],
  },
  // ---------------- Queens of the Stone Age ----------------
  {
    id: 'go-with-the-flow', band: 'qotsa', title: 'Go with the Flow', tonic: 'E', keyCa: 'Mi, amb acords del menor paral·lel', keySrc: 'hooktheory',
    tempo: { bpm: 159, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'C Am E', romans: 'bVI iv I', src: 'hooktheory' } },
      { name: 'Tornada', prog: { chords: 'C D E', romans: 'bVI bVII I', src: 'hooktheory', note: SIMPLE } },
    ],
    techniques: ['iv-manllevat'],
    notes: [{ text: 'Hooktheory l\'analitza a Mi menor; com que l\'acord on descansa és Mi major, aquí es llegeix des de Mi amb acords manllevats. És una lectura nostra.', src: 'hooktheory' }],
    links: [H('queens-of-the-stone-age/go-with-the-flow')],
  },
  {
    id: 'little-sister', band: 'qotsa', title: 'Little Sister', tonic: 'C#', keyCa: 'Do♯ dòric', keySrc: 'hooktheory',
    tempo: { bpm: 162, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'C#m G#m E G#m', romans: 'i v bIII v', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'F# E G#m', romans: 'IV bIII v', src: 'hooktheory' } },
    ],
    techniques: ['colors-modals'],
    links: [W('Little_Sister_(Queens_of_the_Stone_Age_song)'), H('queens-of-the-stone-age/little-sister')],
  },
  {
    id: 'make-it-wit-chu', band: 'qotsa', title: 'Make It wit Chu', tonic: 'E', keyCa: 'Mi menor', keySrc: 'hooktheory',
    tempo: { bpm: 92, src: 'hooktheory' },
    sections: [{ name: 'Vers', prog: { chords: 'C Am Em', romans: 'bVI iv i', src: 'hooktheory', note: SIMPLE } }],
    techniques: ['colors-modals'],
    notes: [{ text: 'Un bucle sense dominant: el camí cap a i = Em passa per bVI = C i iv = Am.', src: 'hooktheory' }],
    links: [W('Make_It_wit_Chu'), H('queens-of-the-stone-age/make-it-wit-chu')],
  },
  // ---------------- Nirvana ----------------
  {
    id: 'smells-like-teen-spirit', band: 'nirvana', title: 'Smells Like Teen Spirit', tonic: 'F', keyCa: 'Fa menor', keySrc: 'wikipedia',
    tempo: { bpm: 117, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'F5 Bb5 Ab5 Db5', romans: 'I5 IV5 bIII5 bVI5', src: 'wikipedia' }, note: 'Guitarra amb chorus i una línia de dues notes sobre el baix.' },
      { name: 'Pre-tornada', prog: { chords: 'F5 Bb5 Ab5 Db5', romans: 'I5 IV5 bIII5 bVI5', src: 'wikipedia' }, note: 'Les mateixes dues notes a cada temps.' },
      { name: 'Tornada', prog: { chords: 'F5 Bb5 Ab5 Db5', romans: 'I5 IV5 bIII5 bVI5', src: 'wikipedia' }, note: 'Power chords doblats, a tot volum.' },
    ],
    form: {
      parts: [{ label: 'A', name: 'Vers', bars: 8 }, { label: 'P', name: 'Pre-tornada', bars: 8 }, { label: 'B', name: 'Tornada', bars: 12 }, { label: 'C', name: 'Post-tornada' },
        { label: 'A', name: 'Vers', bars: 8 }, { label: 'P', name: 'Pre-tornada', bars: 8 }, { label: 'B', name: 'Tornada', bars: 12 }, { label: 'C', name: 'Post-tornada' },
        { label: 'S', name: 'Solo', bars: 16 }],
      src: 'wikipedia', complete: false,
      note: 'Wikipedia dona els compassos del vers, la pre-tornada, la tornada i el solo, i diu que hi ha una outro; el tram entre el solo i l\'outro cal comprovar-lo d\'oïda.',
    },
    formIds: ['quiet-loud'],
    techniques: ['fluix-fort', 'mateixos-acords', 'nota-pedal'],
    notes: [{ text: 'La progressió és la mateixa a tota la cançó; el que marca les seccions és el volum i la textura.', src: 'wikipedia' }],
    links: [W('Smells_Like_Teen_Spirit'), H('nirvana/smells-like-teen-spirit')],
  },
  {
    id: 'come-as-you-are', band: 'nirvana', title: 'Come as You Are', tonic: 'E', keyCa: 'Mi menor', keySrc: 'wikipedia',
    tempo: { bpm: 120, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'E5 D5', romans: 'I5 bVII5', src: 'wikipedia' }, note: 'El riff amb chorus, sense acords plens.' },
      { name: 'Pre-tornada', prog: { chords: 'Esus4 G', romans: 'Isus4 bIII', src: 'wikipedia' } },
      { name: 'Tornada', prog: { chords: 'A C5', romans: 'IV bVI5', src: 'wikipedia' },
        alt: { chords: 'Am C', romans: 'iv bVI', src: 'hooktheory' },
        note: 'Les fonts no coincideixen: La major (dòric) o La menor. Escolta-ho i decideix.' },
    ],
    form: {
      parts: [{ label: 'R', name: 'Riff sol' }, { label: 'A', name: 'Vers' }, { label: 'P', name: 'Pre-tornada' }, { label: 'B', name: 'Tornada' }],
      src: 'wikipedia', complete: false,
    },
    formIds: ['riff'],
    techniques: ['riff-acords'],
    links: [W('Come_as_You_Are_(Nirvana_song)'), H('nirvana/come-as-you-are')],
  },
  {
    id: 'heart-shaped-box', band: 'nirvana', title: 'Heart-Shaped Box', tonic: 'Ab', keyCa: 'La♭ menor, amb els versos en dòric', keySrc: 'wikipedia',
    tempo: { bpm: 99, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'Ab5 Fb5 Db5 Ab Fb5 Db7', romans: 'I5 bVI5 IV5 I bVI5 IV7', src: 'wikipedia' } },
      { name: 'Tornada', prog: { chords: 'Ab5 Fb5 Db7', romans: 'I5 bVI5 IV7', src: 'wikipedia' } },
    ],
    techniques: ['fluix-fort', 'colors-modals'],
    notes: [{ text: 'Gillian Gaar la descriu com un riff contingut i descendent al vers que creix fins a la tornada.', src: 'wikipedia' }],
    links: [W('Heart-Shaped_Box'), H('nirvana/heart-shaped-box')],
  },
  {
    id: 'lithium', band: 'nirvana', title: 'Lithium', tonic: 'D', keyCa: 'Re major (guitarres afinades un to avall)', keySrc: 'wikipedia',
    tempo: { bpm: 123, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'D5 F#5 B5 G5 Bb5 C5 A5 C5', romans: 'I5 III5 VI5 IV5 bVI5 bVII5 V5 bVII5', src: 'wikipedia' } },
      { name: 'Tornada', prog: { chords: 'D5 F#5 B5 G5 Bb5 C5 A5 C5', romans: 'I5 III5 VI5 IV5 bVI5 bVII5 V5 bVII5', src: 'wikipedia' } },
      { name: 'Pas del pont a la tornada', prog: { chords: 'C5 A5', romans: 'bVII5 V5', src: 'wikipedia' } },
    ],
    techniques: ['mateixos-acords', 'fluix-fort', 'iv-manllevat'],
    notes: [{ text: 'Butch Vig explica que el difícil era que els versos sonessin relaxats i la tornada tan intensa com fos possible.', src: 'wikipedia' }],
    links: [W('Lithium_(Nirvana_song)'), H('nirvana/lithium')],
  },
  {
    id: 'all-apologies', band: 'nirvana', title: 'All Apologies', tonic: 'C#', keyCa: 'Do♯ mixolidi', keySrc: 'hooktheory',
    tempo: { bpm: 112, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'C#', romans: 'I', src: 'hooktheory' }, note: 'Un sol acord: el moviment el fa la melodia.' },
      { name: 'Tornada', prog: { chords: 'F# G#', romans: 'IV V', src: 'hooktheory' } },
    ],
    techniques: ['nota-pedal'],
    links: [W('All_Apologies'), H('nirvana/all-apologies')],
  },
  // ---------------- Pixies ----------------
  {
    id: 'where-is-my-mind', band: 'pixies', title: 'Where Is My Mind?', tonic: 'E', keyCa: 'Mi major', keySrc: 'hooktheory',
    tempo: { bpm: 81, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'E C#m G# A', romans: 'I vi III IV', src: 'hooktheory' } },
      { name: 'Pre-tornada', prog: { chords: 'E G# A Am C#m B', romans: 'I III IV iv vi V', src: 'hooktheory', note: 'Fragment: la segona meitat de la frase, on apareix iv = Am.' } },
      { name: 'Tornada', prog: { chords: 'E C#m G# A', romans: 'I vi III IV', src: 'hooktheory' } },
    ],
    techniques: ['mateixos-acords', 'iv-manllevat'],
    links: [W('Where_Is_My_Mind%3F'), H('pixies/where-is-my-mind')],
  },
  {
    id: 'monkey-gone-to-heaven', band: 'pixies', title: 'Monkey Gone to Heaven', tonic: 'D', keyCa: 'Re major', keySrc: 'wikipedia',
    sections: [{ name: 'Totes', note: 'Acords: cal comprovar-ho d\'oïda. Hi ha violoncels i violins a la gravació.' }],
    form: {
      parts: [{ label: 'I', name: 'Intro' }, { label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' }, { label: 'S', name: 'Solo curt' },
        { label: 'A', name: 'Vers' }, { label: 'B', name: 'Tornada' }, { label: 'S', name: 'Solo' }, { label: 'T', name: 'Trencament' }, { label: 'B', name: 'Tornada final' }],
      src: 'wikipedia', complete: true,
      note: 'Al trencament queda només la guitarra solista uns segons; la progressió torna, dues vegades, i la banda sencera entra just abans de l\'última tornada.',
    },
    formIds: ['breakdown'],
    techniques: ['trencament'],
    links: [W('Monkey_Gone_to_Heaven')],
  },
  // ---------------- The Smashing Pumpkins ----------------
  {
    id: 'today', band: 'smashing-pumpkins', title: 'Today', tonic: 'Eb', keyCa: 'Mi♭ major', keySrc: 'wikipedia',
    tempo: { bpm: 83, src: 'hooktheory' },
    sections: [
      { name: 'Vers', prog: { chords: 'Eb Bb Ab', romans: 'I V IV', src: 'hooktheory', note: SIMPLE } },
      { name: 'Tornada', prog: { chords: 'Fm Ab C', romans: 'ii IV VI', src: 'hooktheory', note: 'Hooktheory la llegeix en Fa dòric.' } },
    ],
    form: {
      parts: [{ label: 'R', name: 'Riff ×4' }, { label: 'A', name: 'Entra la banda' }],
      src: 'wikipedia', complete: false,
    },
    formIds: ['riff'],
    techniques: ['fluix-fort', 'riff-acords'],
    notes: [
      { text: 'La progressió i la melodia ja hi eren; Billy Corgan hi va afegir el riff inicial després, i diu que va canviar el caràcter de la cançó.', src: 'wikipedia' },
      { text: 'Alterna seccions tranquil·les i esclats sorollosos.', src: 'wikipedia' },
    ],
    links: [W('Today_(The_Smashing_Pumpkins_song)'), H('the-smashing-pumpkins/today')],
  },
  // ---------------- Vetusta Morla ----------------
  {
    id: 'copenhague', band: 'vetusta-morla', title: 'Copenhague', tonic: 'A', keyCa: 'La major', keySrc: 'partitura',
    tempo: { bpm: 94, src: 'partitura' },
    sections: [
      { name: 'Intro', prog: { chords: 'F#m D A A', romans: 'vi IV I I', src: 'partitura' } },
      { name: 'Vers', prog: { chords: 'Bm11 Bm11 Asus2 Amaj7sus2', romans: 'ii11 ii11 Isus2 Imaj7sus2', src: 'partitura' }, note: 'Comença a ii11 = Bm11, no a la tònica.' },
      { name: 'Pre-tornada', prog: { chords: 'F#m7add11 D A E F#m7 D', romans: 'vi7add11 IV I V vi7 IV', src: 'partitura' }, note: 'Sis compassos, no quatre ni vuit.' },
      { name: 'Tornada', prog: { chords: 'D A E D A E D A E Bm A E', romans: 'IV I V IV I V IV I V ii I V', src: 'partitura' }, note: 'Comença a IV = D.' },
      { name: 'Pont', prog: { chords: 'F#m7add11 D A E', romans: 'vi7add11 IV I V', src: 'partitura' } },
      { name: 'Outro', prog: { chords: 'Asus2 Amaj7sus2 Asus2 Amaj7sus2 A', romans: 'Isus2 Imaj7sus2 Isus2 Imaj7sus2 I', src: 'partitura' }, note: 'Es queda a la tònica mentre una veu baixa de La a Sol♯ i torna.' },
    ],
    form: {
      parts: [
        { label: 'I', name: 'Intro ×2', bars: 8 }, { label: 'A', name: 'Vers', bars: 16 }, { label: 'P', name: 'Pre-tornada', bars: 6 }, { label: 'B', name: 'Tornada', bars: 8 },
        { label: 'S', name: 'Interludi', bars: 4 }, { label: 'A', name: 'Vers', bars: 8 }, { label: 'P', name: 'Pre-tornada', bars: 6 }, { label: 'B', name: 'Tornada', bars: 8 },
        { label: 'C', name: 'Pont', bars: 4 }, { label: 'P', name: 'Pre-tornada', bars: 6 }, { label: 'B', name: 'Tornada i coda', bars: 14 },
        { label: 'D', name: 'Solo', bars: 16 }, { label: 'E', name: 'Outro', bars: 9 },
      ],
      src: 'partitura', complete: true,
      note: 'Compassos tal com els escriu la partitura, amb les repeticions i el salt al segno desplegats. És material didàctic: no s\'ha comprovat que la tonalitat sigui la de la gravació.',
    },
    formIds: ['complete'],
    techniques: ['evitar-tonica', 'nota-pedal', 'outro-llarg'],
    notes: [{ text: 'A Rock in Spain, el grup diu que és la cançó més senzilla del disc d\'estructura i d\'acords.', src: 'rockinspain' }],
    links: [
      { src: 'partitura', url: 'https://www.centrolatortuga.com/filosofia-y-proyectos/aula-virtual/' },
      { src: 'rockinspain', url: 'https://www.rockinspain.es/entrevistas/vetusta-morla' },
    ],
  },
];

export const getSong = (id: string): SongCard | undefined => SONGS.find((s) => s.id === id);
export const BANDS = Object.keys(BAND_CA) as BandId[];
