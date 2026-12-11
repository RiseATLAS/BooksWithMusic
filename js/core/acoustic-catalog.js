import { narrativeIndex } from './narrative-text.js';

const pack = 'medieval-acoustic';
const sampleSource = 'https://freepats.zenvoid.org/Guitar/acoustic-guitar.html';
const licenseUrl = 'https://creativecommons.org/publicdomain/zero/1.0/';

const entries = [
  {slug:'candlelit-scriptorium', title:'Candlelit Scriptorium', bpm:60, meter:'3/4', mode:'D modal', duration:36, energy:1, intensity:1, tension:1, valence:3, tempo:'slow', texture:'sparse unaccompanied melody and open bass', moods:['peaceful','romantic','sad'], scenes:['reading','study','rest','reflection','dialogue','letter-writing'], settings:['scriptorium','library','monastery','hearth','candlelight'], timeOfDay:['evening','night'], styleTags:['intimate','quiet','warm','gentle','meditative','minimal'], avoid:['battle','chase','festivity']},
  {slug:'market-at-first-light', title:'Market at First Light', bpm:84, meter:'3/4', mode:'G Mixolydian', duration:34.286, energy:3, intensity:2, tension:1, valence:5, tempo:'upbeat', texture:'light dance pulse and answering treble phrases', moods:['joyful','adventure','romantic'], scenes:['market','arrival','celebration','banter','festival'], settings:['village','market square','tavern','town','fair'], timeOfDay:['morning','day'], styleTags:['bright','playful','folk dance','buoyant','rustic'], avoid:['grief','stealth','horror']},
  {slug:'under-the-abbey', title:'Under the Abbey', bpm:54, meter:'3/4', mode:'E Phrygian', duration:40, energy:1, intensity:3, tension:4, valence:2, tempo:'slow', texture:'widely spaced single notes and resonant low strings', moods:['mysterious','magical','dark','sad'], scenes:['discovery','ritual','investigation','grief','secret'], settings:['abbey','crypt','catacomb','ruin','chapel','underground'], timeOfDay:['night','evening'], styleTags:['hushed','solemn','shadowy','haunting','spacious','ominous'], avoid:['festival','comedy','chase']},
  {slug:'across-the-moor', title:'Across the Moor', bpm:75, meter:'4/4', mode:'A Aeolian', duration:38.4, energy:3, intensity:2, tension:2, valence:3, tempo:'moderate', texture:'steady walking bass with unhurried melodic arcs', moods:['adventure','peaceful','magical'], scenes:['travel','journey','exploration','ride','pilgrimage','departure'], settings:['moor','road','heath','hills','forest','countryside'], timeOfDay:['morning','day','evening'], styleTags:['pastoral','wandering','open','earthy','measured','rustic'], avoid:['battle','festival','horror']},
  {slug:'the-keep-at-dusk', title:'The Keep at Dusk', bpm:90, meter:'4/4', mode:'D minor', duration:42.667, energy:4, intensity:4, tension:5, valence:2, tempo:'moderate', texture:'muted-feeling low-string pulse with spare dissonant responses', moods:['tense','dark','epic'], scenes:['stealth','pursuit','siege','confrontation','danger','ambush','battle'], settings:['keep','castle','dungeon','fortress','rampart','gatehouse'], timeOfDay:['evening','night'], styleTags:['suspenseful','urgent','brooding','dramatic','restrained','rhythmic'], avoid:['rest','romance','celebration']}
];

export const MUSIC_SOURCE_LABELS = { acoustic: 'Acoustic (built-in)', freesound: 'Freesound', spotify: 'Spotify' };
export const ACOUSTIC_TRACKS = entries.map(({slug, ...details}) => ({
  ...details, slug, id: 'bwm-' + pack + '-' + slug + '-v1',
  url: new URL('../../public/audio/' + pack + '/' + slug + '-v1.ogg', import.meta.url).href,
  artist: 'BooksWithMusic', source: 'acoustic', pack, loop: true, instrumental: true,
  genre:'medieval-inspired acoustic folk', era:'medieval-inspired',
  instruments:['nylon-string guitar'], timbre:['finger-plucked','natural decay','acoustic','no vocals','no percussion'],
  sampleCredit:{name:'FreePats Spanish classical guitar', creator:'Roberto', url:sampleSource, license:'CC0-1.0', licenseUrl},
  tags:[details.moods[0], ...new Set(['medieval','historical','acoustic','folk','instrumental',...details.moods.slice(1),...details.scenes,...details.settings,...details.styleTags])]
}));

const words = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const matches = (text, terms) => terms.filter(term => text.includes(' ' + words(term) + ' ')).length;

export function rankAcousticTracks(tracks, context = {}, bookProfile = {}) {
  const mood = words(context.toMood || context.primaryMood || context.mood);
  const energy = Number(context.energy ?? 1);
  const intensity = Number(context.moodIntensity ?? context.intensity ?? energy);
  const cueTerms = narrativeIndex([context.scene, context.setting, context.chapterTitle,
    ...(context.keywords || []), ...(context.musicTags || []), ...(context.environmentTags || [])].join(' ; '));
  const pageTerms = narrativeIndex(String(context.sceneText || ''));
  const matchedTerms = terms => [...new Set(terms)].filter(term =>
    cueTerms.count(term, {limit:1}) || pageTerms.count(term, {limit:1})).length;
  const style = ' ' + words([...(bookProfile.bookVibeKeywords || []), ...(context.styleTags || [])].join(' ')) + ' ';
  return tracks.map(track => {
    const scores = {
      mood: mood === track.moods[0] ? 22 : track.moods.includes(mood) ? 12 : 0,
      scene: Math.min(21, 7 * matchedTerms([...track.scenes,...track.settings])),
      style: Math.min(12, 3 * matches(style, track.tags)),
      energy: -4 * Math.abs(track.energy - (Number.isFinite(energy) ? energy : 1)),
      intensity: -1.5 * Math.abs(track.intensity - (Number.isFinite(intensity) ? intensity : 1)),
      tempo: context.tempo === track.tempo ? 4 : 0,
      time: track.timeOfDay.includes(words(context.timeOfDay)) ? 2 : 0,
      avoid: -9 * matchedTerms(track.avoid)
    };
    return {track,scores,score:Object.values(scores).reduce((a,b)=>a+b,0)};
  }).sort((a,b)=>b.score-a.score || a.track.id.localeCompare(b.track.id, 'en'));
}


/** Recency breaks close matches; it never overrides a strong scene fit or an exclusion. */
export function chooseAcousticTrack(tracks, context = {}, profile = {}, recent = new Map()) {
  const ranked = rankAcousticTracks(tracks, context, profile);
  if (!ranked.length) return null;
  const best = ranked[0];
  const close = ranked.filter(candidate =>
    candidate.score >= best.score - 6 && candidate.scores.avoid >= best.scores.avoid
  );
  return close.sort((a,b) =>
    (recent.get(a.track.id) ?? -1) - (recent.get(b.track.id) ?? -1) ||
    b.score - a.score || a.track.id.localeCompare(b.track.id,'en')
  )[0].track;
}

// Deliberate actions, not weapon names: packing a sword or talking about
// soldiers shouldn't score like an encounter. Require distinct evidence.
const conflictVerbs = ['lunged', 'slashed', 'parried', 'stabbed', 'struck at', 'attacked',
  'fought', 'swung at', 'blocked the blow', 'dodged the blow', 'fired at',
  'charged at', 'tackled', 'wrestled', 'thrust at'];
const conflictActors = ['attacker', 'assailant'];

function getLiveConflict(text) {
  const index = narrativeIndex(text);
  const actions = conflictVerbs.filter(term => index.count(term, {limit:1})).length;
  return actions >= 2 || (actions === 1 && conflictActors.some(term => index.count(term, {limit:1})));
}

/**
 * Plan cues for the rendered pages once, in reading order. A normal change
 * needs the same better fit on two successive pages. Clear action can cut in
 * immediately. Neither page navigation nor playback history changes the plan.
 */
export function planAcousticCues(tracks, sections, chapter = {}, profile = {}) {
  const fallback = rankAcousticTracks(tracks, chapter, profile)[0]?.track ?? null;
  if (!sections.length) return fallback ? [fallback] : [];
  const suspense = tracks.filter(track => track.moods.includes('dark') || track.moods.includes('tense'));
  const actionTrack = [...tracks].filter(track => track.scenes.includes('battle'))
    .sort((a,b) => b.tension - a.tension || a.id.localeCompare(b.id, 'en'))[0];
  let current = fallback;
  let pending = null;
  return sections.map((page, i) => {
    const text = page.sceneText || '';
    if (actionTrack && getLiveConflict(text)) {
      pending = null;
      return current = actionTrack;
    }
    // An “epic” hit can come from titles or military vocabulary alone.
    const localMood = page.lead > 0 && page.pageMood !== 'epic' ? page.pageMood : '';
    const context = {...page, primaryMood:localMood, mood:localMood,
      ...(localMood ? {} : {energy:2, moodIntensity:2, tempo:null})};
    const ranked = rankAcousticTracks(tracks, context, profile);
    const ominous = localMood === 'dark' || localMood === 'mysterious';
    const best = (ominous && page.lead >= 2
      ? ranked.find(candidate => suspense.includes(candidate.track)) : null) || ranked[0];
    if (!i) return current = best?.track ?? fallback;
    const activeScore = ranked.find(candidate => candidate.track === current)?.score ?? -Infinity;
    if (!best || best.track === current || best.score - activeScore < 7) {
      pending = null;
    } else if (pending === best.track) {
      current = best.track;
      pending = null;
    } else {
      pending = best.track;
    }
    return current;
  });
}
