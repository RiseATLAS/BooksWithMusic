import { narrativeIndex } from './narrative-text.js';

const pack = 'medieval-acoustic';
const sampleSource = 'https://freepats.zenvoid.org/Guitar/acoustic-guitar.html';
const licenseUrl = 'https://creativecommons.org/publicdomain/zero/1.0/';

const entries = [
  {slug:'candlelit-scriptorium', title:'Candlelit Scriptorium', bpm:60, meter:'3/4', mode:'D modal', duration:36, energy:1, intensity:1, tension:1, valence:3, tempo:'slow', texture:'sparse unaccompanied melody and open bass', moods:['peaceful','romantic','sad'], scenes:['reading','study','rest','reflection','dialogue','letter-writing'], settings:['scriptorium','library','monastery','hearth','candlelight'], timeOfDay:['evening','night'], styleTags:['intimate','quiet','warm','gentle','meditative','minimal'], avoid:['battle','chase','festivity']},
  {slug:'market-at-first-light', title:'Market at First Light', bpm:84, meter:'3/4', mode:'G Mixolydian', duration:34.286, energy:3, intensity:2, tension:1, valence:5, tempo:'upbeat', texture:'light dance pulse and answering treble phrases', moods:['joyful','adventure','romantic'], scenes:['market','arrival','celebration','banter','festival'], settings:['village','market square','tavern','town','fair'], timeOfDay:['morning','day'], styleTags:['bright','playful','folk dance','buoyant','rustic'], avoid:['grief','stealth','horror']},
  {slug:'under-the-abbey', title:'Under the Abbey', bpm:54, meter:'3/4', mode:'E Phrygian', duration:40, energy:1, intensity:3, tension:4, valence:2, tempo:'slow', texture:'widely spaced single notes and resonant low strings', moods:['mysterious','magical','dark','sad'], scenes:['discovery','ritual','investigation','grief','secret'], settings:['abbey','crypt','catacomb','ruin','chapel','underground'], timeOfDay:['night','evening'], styleTags:['hushed','solemn','shadowy','haunting','spacious','ominous'], avoid:['festival','comedy','chase']},
  {slug:'across-the-moor', title:'Across the Moor', bpm:75, meter:'4/4', mode:'A Aeolian', duration:38.4, energy:3, intensity:2, tension:2, valence:3, tempo:'moderate', texture:'steady walking bass with unhurried melodic arcs', moods:['adventure','peaceful','magical'], scenes:['travel','journey','exploration','ride','pilgrimage','departure'], settings:['moor','road','heath','hills','forest','countryside'], timeOfDay:['morning','day','evening'], styleTags:['pastoral','wandering','open','earthy','measured','rustic'], avoid:['battle','festival','horror']},
  {slug:'the-keep-at-dusk', title:'The Keep at Dusk', bpm:90, meter:'4/4', mode:'D minor', duration:42.667, energy:4, intensity:4, tension:5, valence:2, tempo:'moderate', texture:'muted-feeling low-string pulse with spare dissonant responses', moods:['tense','dark','epic'], scenes:['stealth','pursuit','siege','confrontation','danger','ambush','battle'], settings:['keep','castle','dungeon','fortress','rampart','gatehouse'], timeOfDay:['evening','night'], styleTags:['suspenseful','urgent','brooding','dramatic','restrained','rhythmic'], avoid:['rest','romance','celebration']},
  {
    slug: "a-hearth-gone-cold", title: "A Hearth Gone Cold", bpm: 48, meter: "3/4", mode: "E Phrygian", duration: 45.0,
    energy: 1, intensity: 1, tension: 3, valence: 1, tempo: "slow",
    texture: "Low pedal and isolated upper notes with long rests",
    moods: ["dark", "peaceful", "sad", "mysterious"], scenes: ["silence", "stillness", "watching"],
    settings: ["cold hearth", "empty inn", "waystone inn"], timeOfDay: ["night"],
    styleTags: ["hushed", "somber", "sparse", "atmospheric"], avoid: ["festival", "banter", "celebration"],
    scenePhrases: ["silence of three parts", "long dead fire", "silence remained"]
  },
  {
    slug: "a-room-above-the-inn", title: "A Room Above the Inn", bpm: 58, meter: "4/4", mode: "A Dorian", duration: 33.103,
    energy: 1, intensity: 2, tension: 2, valence: 3, tempo: "slow",
    texture: "Fingerpicked open fifths beneath short, conversational answers",
    moods: ["peaceful", "mysterious", "sad"], scenes: ["conversation", "confession", "storytelling", "reflection"],
    settings: ["waystone inn", "innkeeper", "bar counter"], timeOfDay: ["evening", "night"],
    styleTags: ["plainspoken", "intimate", "restrained"], avoid: ["chase", "celebration", "screaming"],
    scenePhrases: ["room above the inn", "chronicler dipped his pen"]
  },
  {
    slug: "under-canvas", title: "Under Canvas", bpm: 78, meter: "3/4", mode: "G Mixolydian", duration: 36.923,
    energy: 2, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "Rolling triplet-like lift and open bass for a travelling company",
    moods: ["adventure", "joyful", "peaceful"], scenes: ["caravan", "rehearsal", "camping", "travelling troupe"],
    settings: ["wagon", "troupe", "campfire", "canvas"], timeOfDay: ["day", "evening"],
    styleTags: ["communal", "rustic", "light-footed"], avoid: ["pursuit", "grief", "ambush"],
    scenePhrases: ["edema ruh troupe", "wagon train", "troupe rehearsed"]
  },
  {
    slug: "lessons-on-the-road", title: "Lessons on the Road", bpm: 72, meter: "4/4", mode: "D Dorian", duration: 40.0,
    energy: 2, intensity: 2, tension: 2, valence: 4, tempo: "moderate",
    texture: "Patient alternating-thumb pattern with a questioning upper line",
    moods: ["magical", "peaceful", "adventure"], scenes: ["lesson", "demonstration", "experiment", "learning"],
    settings: ["caravan", "roadside", "lesson"], timeOfDay: ["morning", "day"],
    styleTags: ["curious", "measured", "warm"], avoid: ["battle", "grief", "chase"],
    scenePhrases: ["abenthy taught", "lessons in sympathy", "sympathetic link"]
  },
  {
    slug: "a-verse-half-remembered", title: "A Verse Half Remembered", bpm: 57, meter: "3/4", mode: "A Aeolian", duration: 37.895,
    energy: 1, intensity: 2, tension: 3, valence: 2, tempo: "slow",
    texture: "A low two-note drone underneath an uneven ballad fragment",
    moods: ["mysterious", "magical", "dark"], scenes: ["folklore", "legend", "rhyme", "oral history"],
    settings: ["firelight", "story circle", "camp"], timeOfDay: ["evening", "night"],
    styleTags: ["old ballad", "uneasy", "haunting"], avoid: ["market", "pursuit", "celebration"],
    scenePhrases: ["children's rhyme", "blue flame", "the chandrian"]
  },
  {
    slug: "where-the-fire-went-out", title: "Where the Fire Went Out", bpm: 52, meter: "4/4", mode: "D Aeolian", duration: 36.923,
    energy: 1, intensity: 2, tension: 3, valence: 1, tempo: "slow",
    texture: "Thin low resonance with descending single-note replies",
    moods: ["sad", "dark", "peaceful"], scenes: ["grief", "mourning", "loss", "aftermath"],
    settings: ["abandoned camp", "cold ashes", "burned wagon"], timeOfDay: ["evening", "night"],
    styleTags: ["bereft", "still", "exposed", "somber"], avoid: ["dance", "festival", "banter"],
    scenePhrases: ["empty campsite", "cold ashes", "burned wagon"]
  },
  {
    slug: "a-roof-against-the-rain", title: "A Roof Against the Rain", bpm: 62, meter: "3/4", mode: "A Aeolian", duration: 34.839,
    energy: 1, intensity: 2, tension: 2, valence: 2, tempo: "slow",
    texture: "Close, muted plucks and gaps between small rising phrases",
    moods: ["sad", "peaceful", "dark"], scenes: ["hunger", "shelter", "survival", "loneliness"],
    settings: ["rooftop", "doorway", "attic", "alley"], timeOfDay: ["evening", "night"],
    styleTags: ["weary", "close", "muted"], avoid: ["revelry", "festival", "celebration"],
    scenePhrases: ["tarbean rooftops", "begging for food", "slept under"]
  },
  {
    slug: "a-heel-on-the-cobblestones", title: "A Heel on the Cobblestones", bpm: 93, meter: "4/4", mode: "E Aeolian", duration: 41.29,
    energy: 4, intensity: 4, tension: 4, valence: 2, tempo: "upbeat",
    texture: "Soft staccato bass and syncopated upper fragments with steady momentum",
    moods: ["tense", "dark", "adventure"], scenes: ["pursuit", "escape", "running", "street fight"],
    settings: ["tarbean", "alleyway", "cobblestones", "rooftop"], timeOfDay: ["evening", "night"],
    styleTags: ["clipped", "restless", "urgent"], avoid: ["repose", "celebration", "study"],
    scenePhrases: ["footsteps behind", "through the alley", "chased through"]
  },
  {
    slug: "road-to-the-university", title: "Road to the University", bpm: 76, meter: "4/4", mode: "D Mixolydian", duration: 37.895,
    energy: 3, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "An open, unhurried walking bass with a broad upward answer",
    moods: ["adventure", "peaceful", "joyful"], scenes: ["departure", "journey", "hope", "approach"],
    settings: ["university road", "bridge", "crossroads"], timeOfDay: ["morning", "day"],
    styleTags: ["open", "steady", "hopeful"], avoid: ["grief", "stealth", "confrontation"],
    scenePhrases: ["road to the university", "on the great stone road", "across the bridge"]
  },
  {
    slug: "a-place-at-the-table", title: "A Place at the Table", bpm: 68, meter: "3/4", mode: "A Dorian", duration: 42.353,
    energy: 2, intensity: 3, tension: 3, valence: 3, tempo: "moderate",
    texture: "A restrained three-beat question and answer over a hesitant bass",
    moods: ["tense", "mysterious", "peaceful"], scenes: ["admissions", "examination", "negotiation", "interview"],
    settings: ["university", "masters", "admissions hall"], timeOfDay: ["morning", "day", "afternoon"],
    styleTags: ["contained", "uncertain", "attentive"], avoid: ["festival", "brawl", "revelry"],
    scenePhrases: ["admissions interview", "board of masters", "master linguist"]
  },
  {
    slug: "lamps-in-the-stacks", title: "Lamps in the Stacks", bpm: 55, meter: "4/4", mode: "G Aeolian", duration: 34.909,
    energy: 1, intensity: 1, tension: 2, valence: 3, tempo: "slow",
    texture: "Sparse arpeggios and two quiet lines, with room to breathe",
    moods: ["peaceful", "mysterious", "magical"], scenes: ["research", "cataloguing", "searching shelves"],
    settings: ["archives", "stacks", "bookshelves", "tomes"], timeOfDay: ["day", "evening"],
    styleTags: ["studious", "hushed", "spacious"], avoid: ["chase", "festival", "battle"],
    scenePhrases: ["archives stacks", "rows of shelves", "tomes and scrolls"]
  },
  {
    slug: "brass-and-binding", title: "Brass and Binding", bpm: 82, meter: "4/4", mode: "E Dorian", duration: 46.829,
    energy: 3, intensity: 2, tension: 2, valence: 4, tempo: "moderate",
    texture: "Even alternating plucks with gently interlocking treble figures",
    moods: ["magical", "adventure", "joyful"], scenes: ["artificing", "crafting", "workshop", "calibration"],
    settings: ["fishery", "workbench", "forge", "artificery"], timeOfDay: ["day", "afternoon"],
    styleTags: ["precise", "nimble", "focused"], avoid: ["bereavement", "repose", "romance"],
    scenePhrases: ["the fishery", "artificer's workshop", "sympathy lamp"]
  },
  {
    slug: "the-weight-of-a-promise", title: "The Weight of a Promise", bpm: 64, meter: "4/4", mode: "B Aeolian", duration: 30.0,
    energy: 2, intensity: 3, tension: 3, valence: 2, tempo: "slow",
    texture: "Dry bass and a clipped pair of high notes, with an uneasy suspension",
    moods: ["tense", "sad", "mysterious"], scenes: ["debt", "bargain", "promise", "worry"],
    settings: ["lender", "pawnshop", "private room"], timeOfDay: ["day", "evening"],
    styleTags: ["careful", "uneasy", "restrained"], avoid: ["chase", "dance", "party"],
    scenePhrases: ["borrowed money", "pay the interest", "the moneylender"]
  },
  {
    slug: "across-the-common-room", title: "Across the Common Room", bpm: 79, meter: "3/4", mode: "C Mixolydian", duration: 36.456,
    energy: 2, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "A small, warm dance with soft bass and gentle chord brushes",
    moods: ["joyful", "peaceful", "romantic"], scenes: ["supper", "companionship", "banter", "socializing"],
    settings: ["common room", "inn table", "alehouse"], timeOfDay: ["afternoon", "evening"],
    styleTags: ["companionable", "rustic", "easygoing"], avoid: ["grief", "silence", "horror"],
    scenePhrases: ["shared a drink", "common room buzzed", "mugs of ale"]
  },
  {
    slug: "before-the-first-chord", title: "Before the First Chord", bpm: 61, meter: "3/4", mode: "E Aeolian", duration: 47.213,
    energy: 2, intensity: 3, tension: 3, valence: 3, tempo: "slow",
    texture: "Quiet harmonics-like upper pitches in between isolated bass notes",
    moods: ["tense", "mysterious", "romantic"], scenes: ["anticipation", "audition", "tuning", "preparation"],
    settings: ["backstage", "eolian", "stage"], timeOfDay: ["evening", "night"],
    styleTags: ["poised", "expectant", "suspended"], avoid: ["street fight", "battle", "grief"],
    scenePhrases: ["tuned his lute", "waited to play", "take the stage"]
  },
  {
    slug: "the-second-voice", title: "The Second Voice", bpm: 71, meter: "4/4", mode: "G Ionian", duration: 40.563,
    energy: 2, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "Two guitar lines trading phrases above a slow fingerpicked bass",
    moods: ["romantic", "joyful", "peaceful"], scenes: ["duet", "recital", "performance", "applause"],
    settings: ["eolian", "stage", "music hall"], timeOfDay: ["evening", "night"],
    styleTags: ["lyrical", "expressive", "warm"], avoid: ["brawl", "horror", "ambush"],
    scenePhrases: ["second singer", "sang in harmony", "silver pipes"]
  },
  {
    slug: "on-the-far-bank", title: "On the Far Bank", bpm: 56, meter: "4/4", mode: "D Ionian", duration: 34.286,
    energy: 1, intensity: 1, tension: 1, valence: 4, tempo: "slow",
    texture: "A quiet, open-string dialogue between bass and treble",
    moods: ["romantic", "peaceful", "sad"], scenes: ["courtship", "parting", "reunion", "private conversation"],
    settings: ["riverbank", "stream", "willow tree"], timeOfDay: ["afternoon", "evening"],
    styleTags: ["tender", "uncertain", "unhurried"], avoid: ["conflict", "danger", "chase"],
    scenePhrases: ["sat beside the river", "by the riverbank", "walked with denna"]
  },
  {
    slug: "a-village-gone-quiet", title: "A Village Gone Quiet", bpm: 53, meter: "4/4", mode: "D Phrygian", duration: 36.226,
    energy: 1, intensity: 2, tension: 4, valence: 2, tempo: "slow",
    texture: "Hollow low intervals under a barely stated melody",
    moods: ["mysterious", "dark", "sad"], scenes: ["investigation", "aftermath", "unease"],
    settings: ["trebon", "abandoned village", "burned farm", "wedding site"], timeOfDay: ["day", "evening"],
    styleTags: ["hollow", "shadowy", "uneasy"], avoid: ["revelry", "fair", "laughter"],
    scenePhrases: ["ruined wedding", "burned farm", "mauthen farm"]
  },
  {
    slug: "beneath-the-broken-stone", title: "Beneath the Broken Stone", bpm: 59, meter: "3/4", mode: "C Dorian", duration: 48.814,
    energy: 1, intensity: 2, tension: 3, valence: 2, tempo: "slow",
    texture: "A quietly repeating bass under widely spaced, questioning plucks",
    moods: ["magical", "mysterious", "dark"], scenes: ["exploration", "hidden passage", "discovery"],
    settings: ["underthing", "barrow", "stone corridor", "buried chamber"], timeOfDay: ["evening", "night"],
    styleTags: ["resonant", "uncanny", "spacious"], avoid: ["revelry", "banter", "street fight"],
    scenePhrases: ["beneath the university", "hidden passage", "stone passage"]
  },
  {
    slug: "the-ground-gives-way", title: "The Ground Gives Way", bpm: 96, meter: "4/4", mode: "D Aeolian", duration: 40.0,
    energy: 4, intensity: 4, tension: 5, valence: 2, tempo: "upbeat",
    texture: "Tight low ostinato and answering offbeats, with the treble kept soft",
    moods: ["tense", "dark", "epic"], scenes: ["peril", "fire", "flight", "emergency"],
    settings: ["trebon", "ridge", "ravine", "burning village"], timeOfDay: ["evening", "night"],
    styleTags: ["pressing", "urgent", "insistent"], avoid: ["meditation", "study", "romance"],
    scenePhrases: ["draccus charged", "draccus roared", "buildings were burning"]
  }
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
  const titleTerms = narrativeIndex(String(context.chapterTitle || ''));
  const matchedTerms = terms => [...new Set(terms)].filter(term =>
    cueTerms.count(term, {limit:1}) || pageTerms.count(term, {limit:1})).length;
  const style = ' ' + words([...(bookProfile.bookVibeKeywords || []), ...(context.styleTags || [])].join(' ')) + ' ';
  return tracks.map(track => {
    // Distinctive scene phrases carry more weight than a generic mood hit.
    const phraseCount = (track.scenePhrases || []).filter(phrase =>
      pageTerms.count(phrase, {limit:1}) || titleTerms.count(phrase, {limit:1})).length;
    const sceneMatches = matchedTerms([...track.scenes,...track.settings]);
    const scores = {
      mood: mood === track.moods[0] ? 22 : track.moods.includes(mood) ? 12 : 0,
      scene: Math.min(21, 7 * sceneMatches),
      scenePhrase: phraseCount ? Math.min(48, 27 + 7 * phraseCount) : 0,
      specificity: track.scenePhrases?.length && !phraseCount && sceneMatches < 2 ? -10 : 0,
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
    const context = {...page, ...(i === 0 && chapter.chapterTitle ? {chapterTitle:chapter.chapterTitle} : {}),
      primaryMood:localMood, mood:localMood,
      ...(localMood ? {} : {energy:2, moodIntensity:2, tempo:null})};
    const ranked = rankAcousticTracks(tracks, context, profile);
    const ominous = localMood === 'dark' || localMood === 'mysterious';
    const best = (ominous && page.lead >= 2 && !ranked[0]?.scores.scenePhrase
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
