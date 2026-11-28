// Song cards: band, key, form, the main progression of each section (numeral paired with chord), technique
// tags and the source of every fact. Filterable by band and technique; `?c=<id>` opens one card,
// `?banda=` and `?tecnica=` preset the filters.
import { useEffect, useMemo, useState } from 'react';
import { parseNote } from '../theory/note';
import { chordSymbol } from '../theory/chord';
import { chordMidi } from '../puzzles/util';
import type { FormVisualBlock } from '../puzzles/types';
import { FormChart } from '../ui/FormChart';
import { ListenButton } from '../ui/ListenButton';
import { parseChord, romanFor } from './chords';
import { SONGS, SongCard, SOURCE_CA, SourceId, BAND_CA, BANDS, BandId, Progression, CardSection } from './songs';
import { TECHNIQUES, getTechnique } from './topics';
import './ideas.css';

const Src = ({ s }: { s: SourceId }) => <span className={`src src-${s}`}>{SOURCE_CA[s]}</span>;

function ProgLine({ prog, tonic, label }: { prog: Progression; tonic: string; label?: string }) {
  const t = parseNote(tonic);
  const chords = prog.chords.split(' ').map(parseChord);
  return (
    <div className="card-prog">
      {label && <small className="muted">{label}</small>}
      {/* Each "numeral = chord" pair stays on one line; the line breaks only between pairs. */}
      <strong className="pairs">
        {chords.map((c, i) => (
          <span key={i}>{i > 0 && ' → '}<span className="pair">{romanFor(t, c)} = {chordSymbol(c)}</span></span>
        ))}
      </strong>
      <div className="card-prog-foot">
        <ListenButton what={{ type: 'progression', chords: chords.map(chordMidi) }} label="Escolta" />
        <Src s={prog.src} />
      </div>
      {prog.note && <small className="muted">{prog.note}</small>}
    </div>
  );
}

function SectionView({ s, card }: { s: CardSection; card: SongCard }) {
  const tonic = s.tonic ?? card.tonic;
  return (
    <div className="card-section">
      <h4>{s.name}{s.centreCa && <small className="muted"> · {s.centreCa}</small>}</h4>
      {s.prog ? <ProgLine prog={s.prog} tonic={tonic} /> : <p className="muted">Acords: <Src s="oida" /></p>}
      {s.alt && <ProgLine prog={s.alt} tonic={tonic} label="Una altra lectura" />}
      {s.note && <p className="muted">{s.note}</p>}
    </div>
  );
}

const formBlocks = (card: SongCard): FormVisualBlock[] => [
  ...card.form!.parts.map((p) => ({ label: p.label, name: p.name, bars: p.bars })),
  ...(card.form!.complete ? [] : [{ label: '?', name: 'cal comprovar-ho' }]),
];

function Card({ card, open }: { card: SongCard; open: boolean }) {
  return (
    <details className="song-card" id={`canco-${card.id}`} open={open} data-testid="song-card">
      <summary>
        <span className="card-title"><strong>{card.title}</strong><small>{BAND_CA[card.band]} · {card.keyCa}</small></span>
      </summary>
      <div className="card-body">
        <p className="card-meta">Tonalitat: {card.keyCa} <Src s={card.keySrc} /></p>
        {card.tempo && <p className="card-meta">Tempo: {card.tempo.bpm} bpm <Src s={card.tempo.src} /></p>}
        <h3>Forma</h3>
        {card.form ? (
          <div className="card-form">
            <FormChart blocks={formBlocks(card)} />
            <Src s={card.form.src} />
            {card.form.note && <p className="muted">{card.form.note}</p>}
          </div>
        ) : (
          <p className="muted">Les seccions d'aquí sota són les que analitza la font; l'ordre de la cançó, <Src s="oida" />.</p>
        )}
        <h3>Seccions</h3>
        {card.sections.map((s, i) => <SectionView key={i} s={s} card={card} />)}
        {card.notes?.length ? (
          <>
            <h3>Notes</h3>
            <ul className="card-notes">{card.notes.map((n, i) => <li key={i}>{n.text} <Src s={n.src} /></li>)}</ul>
          </>
        ) : null}
        <h3>Tècniques</h3>
        <div className="card-tags">
          {card.techniques.map((t) => <a key={t} className="tag" href={`#/teoria/${t}`}>{getTechnique(t)!.title}</a>)}
        </div>
        <h3>Fonts</h3>
        <ul className="card-links">
          {card.links.map((l) => <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer">{SOURCE_CA[l.src].replace(/^font: /, '')}</a></li>)}
        </ul>
      </div>
    </details>
  );
}

const param = (hash: string, k: string): string | null => new URLSearchParams(hash.split('?')[1] ?? '').get(k);

export function SongCards({ hash }: { hash: string }) {
  const openId = param(hash, 'c');
  const [band, setBand] = useState<string>(param(hash, 'banda') ?? '');
  const [tech, setTech] = useState<string>(param(hash, 'tecnica') ?? '');

  useEffect(() => {
    setBand(param(hash, 'banda') ?? '');
    setTech(param(hash, 'tecnica') ?? '');
  }, [hash]);

  // A link to one card opens it and scrolls to it.
  useEffect(() => {
    if (!openId) return;
    const el = document.getElementById(`canco-${openId}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [openId]);

  const shown = useMemo(() => SONGS.filter((s) =>
    (!band || s.band === band) && (!tech || s.techniques.includes(tech))), [band, tech]);

  return (
    <main className="theory ideas" data-testid="song-cards">
      <h1>Cançons</h1>
      <p className="muted lead">
        {SONGS.length} fitxes. Cada dada porta la font: Wikipedia, Hooktheory (anàlisis fetes per usuaris), una partitura,
        o «cal comprovar-ho d'oïda» quan cap font la dona.
      </p>
      <div className="card-filters">
        <label className="keypick">
          Grup
          <select id="filter-band" value={band} onChange={(e) => setBand(e.target.value)}>
            <option value="">Tots</option>
            {BANDS.filter((b) => SONGS.some((s) => s.band === b)).map((b) => <option key={b} value={b}>{BAND_CA[b as BandId]}</option>)}
          </select>
        </label>
        <label className="keypick">
          Tècnica
          <select id="filter-technique" value={tech} onChange={(e) => setTech(e.target.value)}>
            <option value="">Totes</option>
            {TECHNIQUES.filter((t) => SONGS.some((s) => s.techniques.includes(t.id))).map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
      </div>
      <p className="muted" data-testid="card-count">{shown.length === SONGS.length ? `${shown.length} cançons` : `${shown.length} de ${SONGS.length} cançons`}</p>
      {shown.map((s) => <Card key={s.id} card={s} open={s.id === openId} />)}
      {!shown.length && <p className="muted">Cap cançó amb aquest grup i aquesta tècnica.</p>}
    </main>
  );
}
