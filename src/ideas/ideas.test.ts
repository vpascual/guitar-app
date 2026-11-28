import { describe, it, expect } from 'vitest';
import { parseNote } from '../theory/note';
import { parseChord, romanFor } from './chords';
import { SONGS, getSong, SOURCE_CA, BAND_CA, Progression } from './songs';
import { TECHNIQUES, IDEAS_TOPICS, IDEAS_GROUP, CARDS_TOPIC, getTechnique } from './topics';
import { TOPICS, GROUPS, getTopic, Block } from '../content/theory';

const KEYS = ['C', 'G', 'D', 'A', 'E', 'B', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'F#'];
const progs = (): { song: string; section: string; tonic: string; prog: Progression }[] =>
  SONGS.flatMap((s) => s.sections.flatMap((sec) => [sec.prog, sec.alt].filter((x): x is Progression => !!x)
    .map((prog) => ({ song: s.id, section: sec.name, tonic: sec.tonic ?? s.tonic, prog }))));

/** A Roman numeral token that is not followed by " = chord". Catalan "i" (and) is not a numeral. */
const BARE = /(?<![\w/=·])(?:b|#)?(?:VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii)(?:°|ø7|maj7sus2|maj7|7add11|add9|sus2|sus4|11|7|5|\+)?(?![\w/])(?! =)/g;
const bareIn = (text: string): string[] => text.match(BARE) ?? [];

describe('song cards', () => {
  it('every chord matches its Roman numeral in the key of its section', () => {
    for (const { song, section, tonic, prog } of progs()) {
      const chords = prog.chords.split(' ');
      const romans = prog.romans.split(' ');
      expect(romans.length, `${song} / ${section}: one numeral per chord`).toBe(chords.length);
      const t = parseNote(tonic);
      chords.forEach((c, i) => expect(romanFor(t, parseChord(c)), `${song} / ${section}: ${c}`).toBe(romans[i]));
    }
  });
  it('spot-checks the verified example: Creep is G–B–C–Cm, I – III – IV – iv', () => {
    const creep = getSong('creep')!;
    expect(creep.sections[0].prog!.chords).toBe('G B C Cm');
    expect(creep.sections[0].prog!.src).toBe('wikipedia');
    const t = parseNote('G');
    expect('G B C Cm'.split(' ').map((c) => romanFor(t, parseChord(c)))).toEqual(['I', 'III', 'IV', 'iv']);
  });
  it('power chords are numbered by root, with no quality', () => {
    expect(romanFor(parseNote('F'), parseChord('Db5'))).toBe('bVI5');
    expect(romanFor(parseNote('A'), parseChord('Bm11'))).toBe('ii11');
    expect(romanFor(parseNote('A'), parseChord('Amaj7sus2'))).toBe('Imaj7sus2');
  });
  it('ids are unique and every card has a band, a source and resolvable technique tags', () => {
    expect(new Set(SONGS.map((s) => s.id)).size).toBe(SONGS.length);
    for (const s of SONGS) {
      expect(BAND_CA[s.band]).toBeTruthy();
      expect(s.links.length, s.id).toBeGreaterThan(0);
      expect(s.techniques.length, s.id).toBeGreaterThan(0);
      for (const t of s.techniques) expect(getTechnique(t), `${s.id}: ${t}`).toBeTruthy();
      expect(SOURCE_CA[s.keySrc]).toBeTruthy();
    }
  });
  it('bar counts appear only where a source gives them', () => {
    for (const s of SONGS) {
      if (!s.form) continue;
      const withBars = s.form.parts.some((p) => p.bars !== undefined);
      if (withBars) expect(['wikipedia', 'partitura'], s.id).toContain(s.form.src);
    }
  });
  it('links go only to the sources this collection uses', () => {
    const hosts = new Set(['en.wikipedia.org', 'www.hooktheory.com', 'www.centrolatortuga.com', 'www.rockinspain.es']);
    for (const s of SONGS) for (const l of s.links) expect(hosts, `${s.id}: ${l.url}`).toContain(new URL(l.url).host);
  });
  it('the Copenhague form adds up to the score', () => {
    const c = getSong('copenhague')!;
    expect(c.form!.parts.reduce((n, p) => n + (p.bars ?? 0), 0)).toBe(113);
    expect(c.form!.complete).toBe(true);
  });
  it('card prose never shows a bare Roman numeral', () => {
    for (const s of SONGS) {
      const texts = [...(s.notes ?? []).map((n) => n.text), ...s.sections.flatMap((x) => [x.note ?? '', x.prog?.note ?? '', x.alt?.note ?? '', x.centreCa ?? '']), s.form?.note ?? ''];
      for (const t of texts) expect(bareIn(t), `${s.id}: ${t}`).toEqual([]);
    }
  });
});

describe('idea pages', () => {
  it('are registered under their own group in the theory index', () => {
    expect(GROUPS).toContain(IDEAS_GROUP);
    for (const t of IDEAS_TOPICS) expect(getTopic(t.id)).toBe(t);
    expect(new Set(TOPICS.map((t) => t.id)).size).toBe(TOPICS.length);
  });
  it('cover every technique of the brief', () => {
    for (const id of ['fluix-fort', 'mateixos-acords', 'riff-acords', 'mig-temps', 'iv-manllevat', 'linia-cromatica', 'nota-pedal',
      'menor-major', 'trencament', 'pujada-de-to', 'final-fals', 'outro-llarg']) expect(getTechnique(id), id).toBeTruthy();
  });
  it('every technique example points to a card that carries the tag', () => {
    for (const t of TECHNIQUES) {
      for (const x of t.uses) {
        expect(getSong(x.song), `${t.id} -> ${x.song}`).toBeTruthy();
        expect(getSong(x.song)!.techniques, `${x.song} should be tagged ${t.id}`).toContain(t.id);
      }
      for (const x of t.breaks) expect(getSong(x.song), `${t.id} -> ${x.song}`).toBeTruthy();
      if (!t.uses.length) expect(t.noSong, t.id).toBeTruthy();
      for (const r of t.related ?? []) expect(getTechnique(r), `${t.id} related ${r}`).toBeTruthy();
    }
  });
  it('every card tag is listed on its technique page', () => {
    for (const s of SONGS) for (const tag of s.techniques) {
      const t = getTechnique(tag)!;
      expect([...t.uses, ...t.breaks].some((x) => x.song === s.id), `${s.id} is tagged ${tag} but the page does not mention it`).toBe(true);
    }
  });

  const linksOf = (blocks: Block[]) => blocks.filter((b): b is Extract<Block, { t: 'link' }> => b.t === 'link');
  for (const key of KEYS) {
    it(`build in ${key}, with resolvable links and paired numerals`, () => {
      const tonic = parseNote(key);
      for (const topic of IDEAS_TOPICS) {
        const blocks = topic.build(tonic);
        expect(blocks.length, topic.id).toBeGreaterThan(4);
        for (const l of linksOf(blocks)) {
          const [path, query] = l.topic.split('?');
          expect(getTopic(path), `${topic.id}: link to ${l.topic}`).toBeTruthy();
          const q = new URLSearchParams(query ?? '');
          if (q.get('c')) expect(getSong(q.get('c')!), `${topic.id}: card ${q.get('c')}`).toBeTruthy();
          if (q.get('tecnica')) expect(getTechnique(q.get('tecnica')!), `${topic.id}: technique ${q.get('tecnica')}`).toBeTruthy();
          if (q.get('banda')) expect(SONGS.some((s) => s.band === q.get('banda')), `${topic.id}: band ${q.get('banda')}`).toBe(true);
          if (query) expect(path, `${topic.id}: only the cards take a query`).toBe(CARDS_TOPIC);
        }
        for (const b of blocks) {
          const texts = b.t === 'p' ? [b.text] : b.t === 'list' ? b.items : b.t === 'prog' ? [b.line] : b.t === 'h' ? [b.text] : [];
          for (const text of texts) expect(bareIn(text), `${topic.id} in ${key}: ${text}`).toEqual([]);
          if (b.t === 'prog') expect(b.listen.type === 'progression' && b.listen.chords.every((c) => c.length > 0)).toBe(true);
        }
      }
    });
  }
  it('titles and summaries carry no bare numerals', () => {
    for (const t of IDEAS_TOPICS) expect([...bareIn(t.title), ...bareIn(t.summary)], t.id).toEqual([]);
  });
});
