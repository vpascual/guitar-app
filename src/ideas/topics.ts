// "Idees de cançons": the structure gallery, the song cards entry and one page per technique.
// Original prose. Progressions are generated in the reader's key; songs are cited only through their cards,
// which carry the sources. Rules are written as tendencies, each with the reason and a song that breaks it.
import { Note, noteCa, transpose, parseDegree, midiAtOrAbove } from '../theory/note';
import { Chord, chordSymbol, getChord } from '../theory/chord';
import { ChartChord, chartChords, romanIn } from '../theory/form';
import { keyLift } from '../theory/songwriting';
import { chordMidi } from '../puzzles/util';
import type { FormVisualBlock, Listen } from '../puzzles/types';
import type { Block, Topic } from '../content/theory';
import { SONGS, getSong, BAND_CA } from './songs';

export const IDEAS_GROUP = 'Idees de cançons';
export const CARDS_TOPIC = 'cancons';

const p = (text: string): Block => ({ t: 'p', text });
const h = (text: string, id?: string): Block => ({ t: 'h', text, id });
const pair = (c: ChartChord): string => `${c.roman} = ${chordSymbol(c)}`;
const listenOf = (cs: Chord[]): Listen => ({ type: 'progression', chords: cs.map(chordMidi) });
const line = (cs: ChartChord[], label?: string): Block =>
  ({ t: 'prog', line: `${label ? `${label}: ` : ''}${cs.map(pair).join('  →  ')}`, listen: listenOf(cs) });
type Spec = [string, string][];
const prog = (tonic: Note, spec: Spec, label?: string): Block => line(chartChords(tonic, spec), label);
const one = (tonic: Note, deg: string, type: string): string => pair(chartChords(tonic, [[deg, type]])[0]);

/** Link to a song card, or to the card list filtered by a technique. */
export const cardHref = (id: string): string => `${CARDS_TOPIC}?c=${id}`;
const songLabel = (id: string): string => {
  const s = getSong(id)!;
  return `«${s.title}» (${BAND_CA[s.band]})`;
};
const songLink = (id: string): Block => ({ t: 'link', topic: cardHref(id), text: `Fitxa de ${songLabel(id)}` });

export interface Example {
  song: string;
  text: string;
}

export interface Technique {
  id: string;
  title: string;
  summary: string;
  defaultKey: string;
  /** Why it works, in the reader's key. */
  why(tonic: Note): Block[];
  /** Something to play and hear, in the reader's key. */
  demo(tonic: Note): Block[];
  /** The usual tendency, said as a tendency. */
  tendency: string;
  uses: Example[];
  /** Songs that do the opposite, or bend the tendency. */
  breaks: Example[];
  /** Book sections that treat the harmony behind it; empty when the book does not cover it. */
  refs?: string[];
  /** Said instead of an example when no source documents a song for this technique. */
  noSong?: string;
  related?: string[];
}

const NO_SOURCE = 'No he trobat cap cançó d\'aquests grups on una font documenti aquesta tècnica. La progressió d\'aquí sota la pots tocar i escoltar; l\'exemple real, cal comprovar-ho d\'oïda.';

export const TECHNIQUES: Technique[] = [
  {
    id: 'fluix-fort', title: 'Fluix–fort', summary: 'Versos continguts i tornades que esclaten, sovint amb els mateixos acords', defaultKey: 'F',
    why: () => [
      p('L\'oïda nota un canvi de secció encara que l\'harmonia no canviï: n\'hi ha prou que canviï l\'energia. Un vers fluix deixa espai a la veu i fa que la tornada, quan arriba plena i distorsionada, soni més gran del que és. El contrast el fan el volum, la distorsió, la densitat de la bateria i el registre de la veu.'),
      p('Com que el canvi no ve dels acords, la tècnica funciona amb progressions molt curtes. És una de les plantilles del rock alternatiu dels noranta.'),
    ],
    demo: (t) => [
      prog(t, [['1', 'm'], ['4', 'm'], ['b3', 'maj'], ['b6', 'maj']], 'Toca-la dues vegades: primer arpegiada i fluixa, després rasgada i forta'),
      p('El so de l\'app no fa volum ni distorsió: aquí la diferència l\'has de posar tu amb la guitarra.'),
    ],
    tendency: 'Tendència: vers fluix, tornada forta. Funciona perquè l\'oient associa l\'energia a l\'arribada.',
    uses: [
      { song: 'smells-like-teen-spirit', text: 'Versos amb la guitarra neta i una línia de dues notes; tornades a tot volum. La progressió no canvia.' },
      { song: 'heart-shaped-box', text: 'Un riff contingut al vers que creix fins a la tornada.' },
      { song: 'lithium', text: 'Versos relaxats i tornada tan intensa com sigui possible, amb els mateixos acords.' },
      { song: 'today', text: 'Seccions tranquil·les i esclats sorollosos que s\'alternen.' },
    ],
    breaks: [
      { song: 'creep', text: 'Les dues primeres tornades són distorsionades, però l\'última torna a ser arpegiada: la cançó acaba baixant, no pujant.' },
    ],
    related: ['mateixos-acords', 'trencament'],
  },
  {
    id: 'mateixos-acords', title: 'Mateixos acords, textura nova', summary: 'Un sol bucle per a tota la cançó: el contrast el fan la melodia i l\'arranjament', defaultKey: 'G',
    why: (t) => [
      p(`Si el vers i la tornada tenen els mateixos acords, el que els distingeix és tota la resta: la melodia (més aguda a la tornada), el ritme de la guitarra, la bateria, les veus. El bucle fa d'ancoratge i deixa que l'oient se centri en la melodia.`),
      p(`Funciona millor si el bucle ja té alguna cosa que enganxi per si sol, com un acord de fora de la tonalitat: aquí el ${one(t, '4', 'm')}, manllevat del menor.`),
    ],
    demo: (t) => [prog(t, [['1', 'maj'], ['3', 'maj'], ['4', 'maj'], ['4', 'm']], 'Un bucle per a tota la cançó')],
    tendency: 'Tendència: cada secció té els seus acords. Aquí es trenca a propòsit, i el contrast es busca en l\'arranjament.',
    uses: [
      { song: 'creep', text: 'La mateixa progressió de principi a fi, arpegiada o distorsionada.' },
      { song: 'smells-like-teen-spirit', text: 'Vers, pre-tornada i tornada sobre els mateixos quatre power chords.' },
      { song: 'lithium', text: 'Intro, vers i tornada amb la mateixa seqüència de vuit acords.' },
      { song: 'the-bitter-end', text: 'Dos acords a tota la cançó.' },
      { song: 'uprising', text: 'Vers i tornada sobre el mateix bucle.' },
      { song: 'where-is-my-mind', text: 'Vers i tornada iguals; només la pre-tornada porta un acord nou.' },
    ],
    breaks: [
      { song: 'come-as-you-are', text: 'Cada secció té acords propis: riff al vers, uns altres a la pre-tornada i uns altres a la tornada.' },
    ],
    related: ['fluix-fort', 'iv-manllevat'],
  },
  {
    id: 'riff-acords', title: 'Riff contra acords', summary: 'Una línia d\'una sola nota al vers i acords plens a la tornada', defaultKey: 'E',
    why: (t) => [
      p('Un riff d\'una sola veu deixa l\'harmonia insinuada: l\'oient la completa. Quan a la tornada entren acords plens, l\'espai s\'omple de cop i la secció sona més ampla, sense haver de pujar el volum.'),
      p(`Un riff construït sobre l'escala pentatònica menor de ${noteCa(t)} encaixa sobre acords de quinta (power chords) i deixa ambigu si la tonalitat és major o menor.`),
    ],
    demo: (t) => {
      const degs = ['1', 'b3', '4', '1', 'b7', '1'];
      const notes = degs.map((d) => transpose(t, parseDegree(d)));
      const midi = notes.map((n, i) => midiAtOrAbove(n, i === 4 ? 38 : 40));
      return [
        { t: 'scale', label: 'Riff de vers (original)', notes: notes.map(noteCa), formula: degs, listen: { type: 'scale', midi } },
        prog(t, [['1', 'maj'], ['b7', 'maj'], ['4', 'maj'], ['1', 'maj']], 'Tornada amb acords plens'),
      ];
    },
    tendency: 'Tendència: el riff primer i els acords després. No cal: el riff es pot afegir a una progressió que ja existeix.',
    uses: [
      { song: 'come-as-you-are', text: 'Comença amb el riff sol; el vers continua sobre el riff i la tornada passa a acords.' },
      { song: 'monkey-wrench', text: 'Riff d\'acords de quinta a la intro, el mateix riff apagat al vers i una tornada d\'acords.' },
      { song: 'plug-in-baby', text: 'El riff surt de la menor harmònica.' },
      { song: 'hysteria', text: 'El riff és al baix, en semicorxeres contínues.' },
    ],
    breaks: [
      { song: 'today', text: 'Els acords i la melodia hi eren abans; el riff es va escriure després i marca els canvis de secció.' },
    ],
    related: ['fluix-fort'],
  },
  {
    id: 'mig-temps', title: 'Tornada a mig temps', summary: 'La bateria va a la meitat i la tornada pesa més sense alentir el tempo', defaultKey: 'A',
    why: () => [
      p('Al vers, la caixa de la bateria cau als temps 2 i 4. A mig temps (half-time) només cau al 3: el compàs sembla el doble de llarg i la tornada sona més ampla i pesant, encara que el tempo i els acords siguin els mateixos. Al revés també funciona: un vers a mig temps fa que la tornada sembli accelerar.'),
    ],
    demo: () => [
      { t: 'rhythm', groups: [2, 2, 2, 2], listen: { type: 'clicks', accents: [1, 0, 2, 0, 1, 0, 2, 0], bpm: 240 } },
      p('Normal: l\'accent fort als temps 2 i 4, com la caixa.'),
      { t: 'rhythm', groups: [2, 2, 2, 2], listen: { type: 'clicks', accents: [1, 0, 0, 0, 2, 0, 0, 0], bpm: 240 } },
      p('Mig temps: l\'accent fort només al temps 3. El pols no ha canviat.'),
    ],
    tendency: 'Tendència: la tornada a mig temps es reserva per a quan la cançó vol pesar més, sovint al final.',
    uses: [],
    breaks: [],
    noSong: NO_SOURCE,
    related: ['fluix-fort'],
  },
  {
    id: 'iv-manllevat', title: 'Un acord manllevat a la tornada', summary: 'El quart grau fet menor i companyia: acords del menor paral·lel que enfosqueixen la tornada', defaultKey: 'G',
    why: (t) => [
      p(`El ${one(t, '4', 'm')} és el ${one(t, '4', 'maj')} amb la tercera baixada un semitò. Aquesta nota baixa un altre semitò fins a la cinquena de la tònica quan la frase torna a ${one(t, '1', 'maj')}: un moviment molt petit que sona agredolç.`),
      p(`Del mateix menor paral·lel surten el ${one(t, 'b6', 'maj')} i el ${one(t, 'b7', 'maj')}, que porten a la tònica sense passar pel dominant: és la cadència més rockera.`),
    ],
    demo: (t) => [
      prog(t, [['1', 'maj'], ['4', 'maj'], ['4', 'm'], ['1', 'maj']], 'El quart grau fet menor'),
      prog(t, [['b6', 'maj'], ['b7', 'maj'], ['1', 'maj']], 'Cap a la tònica sense passar pel dominant'),
    ],
    refs: ['modal-mixture-songwriters', 'relative-parallel'],
    tendency: 'Tendència: l\'acord manllevat es guarda per a la tornada o el final, perquè és el moment que ha de quedar.',
    uses: [
      { song: 'where-is-my-mind', text: 'El iv = Am apareix a la pre-tornada, en una cançó a Mi major.' },
      { song: 'go-with-the-flow', text: 'El iv = Am al vers, i bVI = C i bVII = D cap a I = E a la tornada.' },
      { song: 'lithium', text: 'bVI5 = B♭5 i bVII5 = C5 dins del bucle, en una cançó a Re major.' },
      { song: 'just', text: 'bVI = A♭ i bIII = E♭ dins d\'una cançó a Do major.' },
    ],
    breaks: [
      { song: 'creep', text: 'El iv = Cm no es guarda per a la tornada: és a tots els compassos de la cançó.' },
      { song: 'no-surprises', text: 'El iv7 = B♭m7 surt al pont, no a la tornada.' },
    ],
    related: ['linia-cromatica', 'colors-modals'],
  },
  {
    id: 'linia-cromatica', title: 'Una línia cromàtica', summary: 'Una veu que es mou de semitò en semitò i lliga els acords', defaultKey: 'G',
    why: (t) => {
      const cs = chartChords(t, [['1', 'maj'], ['3', 'maj'], ['4', 'maj'], ['4', 'm']]);
      const line = ['5', '#5', '6', 'b6'].map((d) => noteCa(transpose(t, parseDegree(d))));
      return [
        p('Quan una nota de cada acord es mou només un semitò respecte de l\'anterior, l\'oïda segueix aquesta veu i els acords sonen lligats, encara que alguns siguin de fora de la tonalitat. La línia pot pujar, baixar o fer les dues coses.'),
        p(`A ${cs.map(pair).join(', ')}, la nota de dalt fa ${line.join(' → ')}: puja dos semitons i en baixa un.`),
      ];
    },
    demo: (t) => [
      prog(t, [['1', 'maj'], ['3', 'maj'], ['4', 'maj'], ['4', 'm']], 'Línia que puja i baixa'),
      prog(t, [['1', 'maj'], ['1', 'maj7'], ['1', '7'], ['4', 'maj']], 'Línia que baixa dins del mateix acord'),
    ],
    refs: ['voice-leading'],
    tendency: 'Tendència: la línia va en una sola direcció. Que pugi i torni a baixar fa que soni com si dubtés.',
    uses: [
      { song: 'creep', text: 'La nota de dalt puja i baixa per semitons al llarg del bucle.' },
      { song: 'paranoid-android', text: 'Acaba amb un motiu cromàtic descendent de guitarra.' },
      { song: 'monkey-wrench', text: 'Una línia descendent a la intro, i bII5 = C5 just abans de tornar a I5 = B5 a la tornada.' },
      { song: 'just', text: 'Aquí el cromatisme el fan les fundamentals: I = C, bIII = E♭, II = D.' },
    ],
    breaks: [],
    related: ['iv-manllevat', 'nota-pedal'],
  },
  {
    id: 'nota-pedal', title: 'Nota pedal', summary: 'Una nota que es manté mentre els acords canvien al voltant', defaultKey: 'D',
    why: (t) => [
      p(`Una nota pedal es queda quieta (al baix, a dalt o al mig) mentre els acords canvien. Uneix acords que no tenen gaire a veure i crea tensió quan l'acord ja no la conté. Si la pedal és la tònica, ${noteCa(t)}, tota la secció sona com si no sortís de casa.`),
    ],
    demo: (t) => {
      const cs = chartChords(t, [['1', 'maj'], ['b7', 'maj'], ['4', 'maj'], ['1', 'maj']]);
      const bass = midiAtOrAbove(t, 33);
      return [{
        t: 'prog', line: `${cs.map(pair).join('  →  ')}, amb ${noteCa(t)} sempre al baix`,
        listen: { type: 'progression', chords: cs.map((c) => [bass, ...chordMidi(c)]) },
      }];
    },
    refs: ['pedal-point-soloing'],
    tendency: 'Tendència: la pedal es fa servir en intros, ponts i finals, on la cançó pot quedar-se quieta.',
    uses: [
      { song: 'smells-like-teen-spirit', text: 'A la pre-tornada, la guitarra repeteix les mateixes dues notes a cada temps mentre els acords canvien a sota.' },
      { song: 'all-apologies', text: 'El vers es queda en un sol acord, I = C♯.' },
      { song: 'copenhague', text: 'L\'outro es queda a la tònica, Isus2 = Asus2, mentre una veu interior baixa de La a Sol♯ i torna.' },
    ],
    breaks: [],
    related: ['linia-cromatica'],
  },
  {
    id: 'menor-major', title: 'Vers menor, tornada major', summary: 'El vers a la relativa menor i la tornada a la major, amb les mateixes notes', defaultKey: 'C',
    why: (t) => {
      const rel = transpose(t, parseDegree('6'));
      return [
        p(`${noteCa(rel)} menor i ${noteCa(t)} major tenen les mateixes notes. Si el vers gira al voltant de ${one(t, '6', 'm')} i la tornada descansa a ${one(t, '1', 'maj')}, la cançó passa de fosca a lluminosa sense ni una nota nova: canvia on se sent el centre.`),
      ];
    },
    demo: (t) => [
      prog(t, [['6', 'm'], ['4', 'maj'], ['6', 'm'], ['5', 'maj']], 'Vers, centre menor'),
      prog(t, [['1', 'maj'], ['5', 'maj'], ['4', 'maj'], ['1', 'maj']], 'Tornada, centre major'),
    ],
    refs: ['relative-parallel'],
    tendency: 'Tendència: el vers fosc i la tornada lluminosa, perquè la tornada ha de sonar a arribada. Al revés, la tornada sona a caiguda, i també pot ser el que vols.',
    uses: [
      { song: 'karma-police', text: 'Vers entre La menor i dòric; tornada a Sol major.' },
      { song: 'hysteria', text: 'Vers a La menor harmònica; tornada a Do major.' },
      { song: 'everlong', text: 'Vers centrat en Si menor; tornada a Re major.' },
    ],
    breaks: [
      { song: 'plug-in-baby', text: 'Al revés: el vers sona a Re major i la tornada cau a Si menor.' },
      { song: 'starlight', text: 'Al revés: vers a Si major, tornada a Sol♯ menor.' },
    ],
    related: ['colors-modals'],
  },
  {
    id: 'trencament', title: 'Un trencament abans de l\'última tornada', summary: 'Gairebé tot calla perquè l\'última tornada arribi amb més força', defaultKey: 'D',
    why: () => [
      p('Després de dues tornades, l\'oïda s\'ha acostumat a la seva energia. Si just abans de l\'última la banda calla (queda una guitarra, la veu, o només la bateria), l\'oïda es reinicia i la tornada final torna a sonar nova. Fa la feina del pont amb molt poc material.'),
    ],
    demo: (t) => [
      prog(t, [['1', 'maj'], ['1', 'maj'], ['1', 'maj'], ['1', 'maj']], 'Trencament: un sol acord, gairebé sense res'),
      prog(t, [['1', 'maj'], ['5', 'maj'], ['6', 'm'], ['4', 'maj']], 'Última tornada, amb tota la banda'),
    ],
    tendency: 'Tendència: el trencament va just abans de l\'última tornada i substitueix el pont.',
    uses: [
      { song: 'monkey-gone-to-heaven', text: 'Després del segon solo, només queda la guitarra solista uns segons; la progressió torna dues vegades i la banda sencera entra abans de l\'última tornada.' },
    ],
    breaks: [
      { song: 'karma-police', text: 'No prepara cap última tornada: després de la segona, la cançó se\'n va a una secció nova i ja no hi torna.' },
    ],
    related: ['fluix-fort', 'outro-llarg'],
  },
  {
    id: 'pujada-de-to', title: 'Pujar de to', summary: 'L\'última tornada un semitò o un to més amunt, preparada pel dominant de la tonalitat nova', defaultKey: 'C',
    why: (t) => {
      const up = keyLift(t, 2);
      return [
        p(`Pujar l'última tornada un to dona una empenta d'energia sense escriure res de nou. A ${noteCa(t)} major, un to amunt és ${noteCa(up.tonic)} major; el canvi sona natural si just abans sona el dominant de la tonalitat nova, ${romanIn(t, up.pivot)} = ${chordSymbol(up.pivot)}.`),
        p('En el rock alternatiu es fa servir poc: sovint sona massa a pop. Aquests grups prefereixen canviar de centre en una secció nova.'),
      ];
    },
    demo: (t) => {
      const up = keyLift(t, 2);
      const home: ChartChord = { root: t, def: getChord('maj'), roman: 'I' };
      const pivot: ChartChord = { ...up.pivot, roman: romanIn(t, up.pivot) };
      const arrive: ChartChord = { root: up.tonic, def: getChord('maj'), roman: romanIn(t, { root: up.tonic, def: getChord('maj') }) };
      return [line([home, pivot, arrive], 'Un to amunt')];
    },
    refs: ['secondary-dominants'],
    tendency: 'Tendència: es fa una sola vegada, a l\'última tornada.',
    uses: [],
    breaks: [
      { song: 'karma-police', text: 'En lloc de pujar de to la tornada, la secció final se\'n va a un altre centre, Si menor o Re major, i s\'hi queda.' },
      { song: 'knights-of-cydonia', text: 'Les modulacions són al principi, a la intro i al primer vers, no al final.' },
    ],
    noSong: NO_SOURCE,
    related: ['menor-major'],
  },
  {
    id: 'final-fals', title: 'Un final fals', summary: 'La cançó sembla que acaba, calla, i torna', defaultKey: 'E',
    why: (t) => [
      p(`Una cadència forta, ${one(t, '5', 'maj')} → ${one(t, '1', 'maj')}, seguida de silenci fa creure que la cançó s'ha acabat. Quan la banda torna, l'última tornada o l'outro sonen com un regal. Funciona millor si el silenci dura prou perquè el públic dubti.`),
    ],
    demo: (t) => [prog(t, [['4', 'maj'], ['5', 'maj'], ['1', 'maj']], 'La cadència que fa de final fals: després, silenci')],
    tendency: 'Tendència: el final fals arriba després de l\'última tornada, abans d\'una represa o d\'un outro.',
    uses: [],
    breaks: [],
    noSong: NO_SOURCE,
    related: ['outro-llarg'],
  },
  {
    id: 'outro-llarg', title: 'Un outro llarg', summary: 'La cançó no tanca: es dissol, o se\'n va a un lloc nou', defaultKey: 'A',
    why: (t) => [
      p(`Acabar amb una cadència a ${one(t, '1', 'maj')} tanca la història. Un outro llarg fa el contrari: deixa un bucle, un color o una secció nova sonant fins que s'esvaeix. És una manera de dir que la cançó continua dins de l'oient.`),
    ],
    demo: (t) => [prog(t, [['1', 'sus2'], ['1', 'maj7'], ['1', 'sus2'], ['1', 'maj7']], 'Un outro quiet sobre la tònica')],
    tendency: 'Tendència: la cançó acaba amb la tornada i una cadència. Aquí no.',
    uses: [
      { song: 'karma-police', text: 'L\'últim minut és una secció nova; la guitarra fa autooscil·lar un delay fins que el so es desfà.' },
      { song: 'paranoid-android', text: 'La quarta part és una represa instrumental de la segona que fa de coda.' },
      { song: 'copenhague', text: 'Nou compassos sobre Isus2 = Asus2 i Imaj7sus2 = Amaj7sus2 després del solo.' },
    ],
    breaks: [
      { song: 'plug-in-baby', text: 'Ni comença ni acaba en l\'acord de tònica.' },
    ],
    related: ['final-fals', 'trencament'],
  },
  {
    id: 'colors-modals', title: 'Colors modals', summary: 'Dòric, frigi, mixolidi: un sol acord característic canvia el color de tota la secció', defaultKey: 'A',
    why: (t) => [
      p(`Dins d'un to menor, un sol acord diu de quin mode ve. ${one(t, '4', 'maj')} sobre la tònica ${one(t, '1', 'm')} és dòric: menys trist, més obert. ${one(t, 'b2', 'maj')} és frigi: fosc, a un semitò de la tònica. En major, ${one(t, '5', 'm')} i ${one(t, 'b7', 'maj')} són mixolidis: sense sensible, la tònica no tanca del tot.`),
    ],
    demo: (t) => [
      prog(t, [['1', 'm'], ['4', 'maj'], ['1', 'm'], ['4', 'maj']], 'Dòric'),
      prog(t, [['1', 'm'], ['b2', 'maj'], ['1', 'm'], ['b2', 'maj']], 'Frigi'),
      prog(t, [['1', 'maj'], ['5', 'm'], ['b7', 'maj'], ['1', 'maj']], 'Mixolidi'),
      { t: 'link', topic: 'harmonia-modal', text: 'Més sobre harmonia modal' },
    ],
    refs: ['modal-harmony-theory', 'modal-mixture-songwriters'],
    tendency: 'Tendència: el mode es delata amb un sol acord característic, i la resta pot ser comú.',
    uses: [
      { song: 'heart-shaped-box', text: 'Versos en dòric: IV7 = D♭7 sobre la tònica menor La♭.' },
      { song: 'karma-police', text: 'El vers dubta entre La menor i La dòric; Wikipedia diu que la tonalitat és ambigua i canvia al llarg de la cançó.' },
      { song: 'the-pretender', text: 'IV = D dòric i bVI = F eòlic a la mateixa frase, a La menor.' },
      { song: 'little-sister', text: 'Dòric: IV = F♯ a la tornada, a Do♯ menor.' },
      { song: 'learn-to-fly', text: 'Mixolidi: v11 = F♯m11 al vers, a Si.' },
      { song: 'times-like-these', text: 'Mixolidi: v = Am i bVII = C, a Re.' },
      { song: 'starlight', text: 'Frigi al pont: bII = A a Sol♯ menor.' },
      { song: 'knights-of-cydonia', text: 'Dòric al pont: i = Em, v = Bm, IV = A.' },
      { song: 'song-to-say-goodbye', text: 'El vers gira sobre el 5è grau en frigi: v = D♯m i bVIsus2 = Esus2.' },
      { song: 'every-you-every-me', text: 'Eòlic: el v = Am és menor, sense sensible.' },
      { song: 'make-it-wit-chu', text: 'Eòlic: bVI = C, iv = Am, i = Em, sense dominant.' },
    ],
    breaks: [
      { song: 'time-is-running-out', text: 'Barreja: II = B major i V7 = E7 de la menor harmònica dins d\'un vers a La menor.' },
    ],
    related: ['iv-manllevat', 'menor-major'],
  },
  {
    id: 'evitar-tonica', title: 'Evitar la tònica', summary: 'Seccions que no comencen, o ni tan sols passen, per l\'acord de casa', defaultKey: 'A',
    why: (t) => [
      p(`Si una secció evita ${one(t, '1', 'maj')}, l'oient no sent que hagi arribat enlloc, i la cançó manté l'impuls. Començar el vers a ${one(t, '2', 'm')} o la tornada a ${one(t, '4', 'maj')} és una manera suau de fer-ho; no tocar-la mai és la manera radical.`),
    ],
    demo: (t) => [
      prog(t, [['2', 'm'], ['2', 'm'], ['1', 'sus2'], ['1', 'maj7']], 'Un vers que comença al segon grau'),
      prog(t, [['6', 'm'], ['5', 'maj'], ['4', 'maj']], 'Una tornada que no arriba mai a casa'),
    ],
    refs: ['unusual-resolutions'],
    tendency: 'Tendència: la tornada arriba a la tònica. Evitar-la fa que la cançó soni inacabada a propòsit.',
    uses: [
      { song: 'best-of-you', text: 'Ni el vers ni la tornada toquen I = E: tot gira entre vi = C♯m, V = B i IV = A.' },
      { song: 'copenhague', text: 'El vers comença a ii11 = Bm11 i la tornada a IV = D.' },
      { song: 'plug-in-baby', text: 'No comença ni acaba en l\'acord de tònica.' },
    ],
    breaks: [],
    related: ['outro-llarg'],
  },
];

export const getTechnique = (id: string): Technique | undefined => TECHNIQUES.find((t) => t.id === id);

const exampleBlocks = (xs: Example[]): Block[] => xs.flatMap((x) => [p(`${songLabel(x.song)}: ${x.text}`), songLink(x.song)]);

const techniqueTopic = (tq: Technique): Topic => ({
  id: tq.id, group: IDEAS_GROUP, title: tq.title, summary: tq.summary, usesKey: true, defaultKey: tq.defaultKey,
  build: (tonic: Note) => [
    h('Per què funciona', 'per-que'),
    ...tq.why(tonic),
    h('Toca-ho', 'toca'),
    ...tq.demo(tonic),
    h('Una cançó que ho fa', 'cancons'),
    ...(tq.uses.length ? exampleBlocks(tq.uses) : [p(tq.noSong ?? NO_SOURCE)]),
    h('La tendència i qui la trenca', 'trenca'),
    p(tq.tendency),
    ...(tq.breaks.length ? exampleBlocks(tq.breaks) : [p('No tinc documentada cap cançó d\'aquests grups que la trenqui.')]),
    ...(tq.uses.length ? [{ t: 'link', topic: `${CARDS_TOPIC}?tecnica=${tq.id}`, text: 'Totes les cançons amb aquesta tècnica' } as Block] : []),
    ...(tq.related ?? []).map((r): Block => ({ t: 'link', topic: r, text: getTechnique(r)!.title })),
    { t: 'ref', concepts: tq.refs ?? [] },
  ],
});

// ---------- Structure gallery ----------

interface GalleryForm {
  id: string;
  title: string;
  blocks: FormVisualBlock[];
  what: string[];
  examples: string[];
}

const B = (label: string, name: string): FormVisualBlock => ({ label, name });

const GALLERY: GalleryForm[] = [
  {
    id: 'breakdown', title: 'Vers–tornada amb un trencament en lloc de pont',
    blocks: [B('A', 'Vers'), B('B', 'Tornada'), B('A', 'Vers'), B('B', 'Tornada'), B('T', 'Trencament'), B('B', 'Tornada')],
    what: [
      'Vers: explica; acords que no tanquen.',
      'Tornada: el ganxo; torna igual cada vegada.',
      'Trencament: gairebé tot calla; reinicia l\'oïda sense material nou.',
      'Última tornada: arriba amb tota la força.',
    ],
    examples: ['monkey-gone-to-heaven'],
  },
  {
    id: 'riff', title: 'Forma de riff',
    blocks: [B('R', 'Riff'), B('A', 'Vers sobre el riff'), B('P', 'Pre-tornada'), B('B', 'Tornada amb acords'), B('R', 'Riff')],
    what: [
      'Riff: presenta la cançó i torna entre seccions com a separador.',
      'Vers: el riff continua, més apagat, sota la veu.',
      'Tornada: el riff dona pas a acords plens.',
    ],
    examples: ['come-as-you-are', 'monkey-wrench', 'today'],
  },
  {
    id: 'quiet-loud', title: 'Fluix–fort',
    blocks: [B('A', 'Vers fluix'), B('P', 'Pre-tornada'), B('B', 'Tornada forta'), B('C', 'Post-tornada'), B('A', 'Vers fluix'), B('P', 'Pre-tornada'), B('B', 'Tornada forta'), B('S', 'Solo')],
    what: [
      'Vers: guitarra neta, espai per a la veu.',
      'Pre-tornada: la tensió puja sense canviar d\'acords.',
      'Tornada: tot a la vegada, distorsió i bateria plena.',
      'Post-tornada: un ganxo curt que deixa caure l\'energia abans del vers.',
    ],
    examples: ['smells-like-teen-spirit', 'creep'],
  },
  {
    id: 'multi-part', title: 'Cançó en diverses parts',
    blocks: [B('A', 'Part 1'), B('B', 'Part 2'), B('C', 'Part 3'), B('B', 'Represa')],
    what: [
      'Cada part té el seu tempo, la seva tonalitat o el seu compàs.',
      'El que les uneix és el so, un motiu que torna o la lletra.',
      'Una represa al final fa que el viatge sembli tancat.',
    ],
    examples: ['paranoid-android', 'knights-of-cydonia'],
  },
  {
    id: 'no-return', title: 'Una cançó que no torna al principi',
    blocks: [B('A', 'Vers'), B('B', 'Tornada'), B('A', 'Vers'), B('B', 'Tornada'), B('C', 'Secció nova'), B('D', 'Final')],
    what: [
      'Comença com una cançó de vers i tornada.',
      'En lloc de l\'última tornada, arriba una secció nova que és el clímax.',
      'La cançó acaba allà: el que importa és on arriba, no on tornar.',
    ],
    examples: ['karma-police'],
  },
];

const galleryTopic: Topic = {
  id: 'galeria-estructures', group: IDEAS_GROUP, title: 'Galeria d\'estructures', summary: 'Cinc formes del rock alternatiu i què fa cada secció, amb cançons per escoltar',
  usesKey: false, defaultKey: 'C',
  build: () => [
    p('Una estructura és un ordre de seccions, i cada secció té una feina. Aquí tens cinc formes habituals del rock alternatiu i de l\'indie. Les llargades dels blocs són orientatives: les cançons reals només tenen compassos on una font els dona.'),
    p('Vetusta Morla, a Rock in Spain, diuen que no creuen en trossejar les cançons: el que importa és la cançó, no les parts. Porten al local un esbós (harmonia, estructura, de vegades una melodia) i la forma es decideix tocant. Fes servir aquestes formes com a punts de partida, no com a motlles.'),
    ...GALLERY.flatMap((g): Block[] => [
      h(g.title, g.id),
      { t: 'form', blocks: g.blocks },
      { t: 'list', items: g.what },
      ...g.examples.map(songLink),
    ]),
    h('Una forma completa, compàs a compàs', 'complete'),
    p('«Copenhague» (Vetusta Morla) és l\'única cançó d\'aquesta col·lecció amb la forma sencera i els compassos d\'una partitura. Té coses que no surten a les plantilles: una pre-tornada de sis compassos, un interludi instrumental amb els acords del vers, i una última tornada que s\'allarga amb una coda.'),
    songLink('copenhague'),
    { t: 'link', topic: CARDS_TOPIC, text: 'Totes les cançons' },
    { t: 'ref', concepts: [] },
  ],
};

/** Index entry for the song card screen; the theory screen draws it with its own component. */
const cardsTopic: Topic = {
  id: CARDS_TOPIC, group: IDEAS_GROUP, title: 'Cançons', summary: `${SONGS.length} fitxes: forma, acords per secció i tècniques, amb la font de cada dada`,
  usesKey: false, defaultKey: 'C',
  // The theory screen draws the cards with their own component; these blocks are the plain version of the same entry.
  build: () => [
    p('Cada fitxa té el grup, la cançó, la tonalitat, la forma, la progressió principal de cada secció amb les xifres romanes al costat dels acords, i les tècniques que fa servir.'),
    p('Cada dada porta la font: Wikipedia, Hooktheory (anàlisis fetes per usuaris), la partitura de «Copenhague», o «cal comprovar-ho d\'oïda» quan cap font la dona.'),
    h('Per grup'),
    ...[...new Set(SONGS.map((s) => s.band))].map((b): Block => ({ t: 'link', topic: `${CARDS_TOPIC}?banda=${b}`, text: BAND_CA[b] })),
    h('Per tècnica'),
    ...TECHNIQUES.filter((t) => SONGS.some((s) => s.techniques.includes(t.id))).map((t): Block => ({ t: 'link', topic: `${CARDS_TOPIC}?tecnica=${t.id}`, text: t.title })),
    { t: 'ref', concepts: [] },
  ],
};

export const IDEAS_TOPICS: Topic[] = [galleryTopic, cardsTopic, ...TECHNIQUES.map(techniqueTopic)];
