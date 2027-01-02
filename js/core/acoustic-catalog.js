import { narrativeIndex } from './narrative-text.js';

const pack = 'medieval-acoustic';
const sampleSource = 'https://freepats.zenvoid.org/Guitar/acoustic-guitar.html';
const licenseUrl = 'https://creativecommons.org/publicdomain/zero/1.0/';

// Each recording source is CC0; finished arrangements are original to the project.
const guitarCredit = {name:'FreePats Spanish classical guitar', creator:'Roberto', url:sampleSource, license:'CC0-1.0', licenseUrl};
const credit = (name, creator, url) => ({name, creator, url, license:'CC0-1.0', licenseUrl});
const harpCredit = credit('FreePats Concert Harp / VCSL', 'K. Smith; Versilian Studios; Roberto', 'https://freepats.zenvoid.org/OrchestralStrings/harp.html');
const celloCredit = credit('VSCO 2 CE cello section', 'Sam Gossner and Simon Dalzell; edited by Elan Hickler / Soundemote', 'https://github.com/sgossner/VSCO-2-CE/tree/52ceb8232052f43e60090dbdccc6eff7d0252ac2/Strings/Cello%20Section');
const recorderCredit = credit('FreePats wooden recorder', 'Eugene Vlaskin; Roberto', 'https://freepats.zenvoid.org/Wind/recorder.html');
const percussionCredit = credit('FreePats world percussion', 'Xavimart, Gonzalo and Roberto', 'https://freepats.zenvoid.org/Percussion/world-and-rare-percussion.html');
const ocarinaCredit = credit('FreePats ocarina', 'Xavimart, Gonzalo and Roberto', 'https://freepats.zenvoid.org/Wind/ocarina.html');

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
    scenePhrases: ["silence of three parts", "long dead fire", "silence remained"],
    sceneSignals: [
      [["waystone inn", "empty inn", "cold hearth"], ["silence", "stillness", "quiet", "hushed", "no music"]]
    ]
  },
  {
    slug: "a-room-above-the-inn", title: "A Room Above the Inn", bpm: 58, meter: "4/4", mode: "A Dorian", duration: 33.103,
    energy: 1, intensity: 2, tension: 2, valence: 3, tempo: "slow",
    texture: "Fingerpicked open fifths beneath short, conversational answers",
    moods: ["peaceful", "mysterious", "sad"], scenes: ["conversation", "confession", "storytelling", "reflection"],
    settings: ["waystone inn", "innkeeper", "bar counter"], timeOfDay: ["evening", "night"],
    styleTags: ["plainspoken", "intimate", "restrained"], avoid: ["chase", "celebration", "screaming"],
    scenePhrases: ["room above the inn", "chronicler dipped his pen"],
    sceneSignals: [
      [["waystone inn", "innkeeper"], ["bar", "hearth", "ale", "bast", "served", "polished"]],
      [["chronicler"], ["kvothe", "bast", "ink", "quill", "parchment"]]
    ]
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
    scenePhrases: ["abenthy taught", "lessons in sympathy", "sympathetic link"],
    sceneSignals: [
      [["alar", "sympathy"], ["lesson", "taught", "showed", "explained", "experiment", "demonstration"]],
      [["alar"], ["belief", "believe", "believed", "stone"]]
    ]
  },
  {
    slug: "a-verse-half-remembered", title: "A Verse Half Remembered", bpm: 57, meter: "3/4", mode: "A Aeolian", duration: 37.895,
    energy: 1, intensity: 2, tension: 3, valence: 2, tempo: "slow",
    texture: "A low two-note drone underneath an uneven ballad fragment",
    moods: ["mysterious", "magical", "dark"], scenes: ["folklore", "legend", "rhyme", "oral history"],
    settings: ["firelight", "story circle", "camp"], timeOfDay: ["evening", "night"],
    styleTags: ["old ballad", "uneasy", "haunting"], avoid: ["market", "pursuit", "celebration"],
    scenePhrases: ["children's rhyme", "blue flame"],
    sceneSignals: [
      [["chandrian", "legend", "folklore", "old tale"],
        ["storyteller", "told a story", "told us", "told the tale", "recited", "sang about", "old rhyme", "passed down"]]
    ]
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
    scenePhrases: ["footsteps behind", "through the alley", "chased through"],
    sceneSignals: [
      [["tarbean", "alley", "alleyway", "cobblestones", "rooftop"], ["attacker", "assailant", "chase", "pursue", "flee", "lunged"]]
    ]
  },
  {
    slug: "road-to-the-university", title: "Road to the University", bpm: 76, meter: "4/4", mode: "D Mixolydian", duration: 37.895,
    energy: 3, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "An open, unhurried walking bass with a broad upward answer",
    moods: ["adventure", "peaceful", "joyful"], scenes: ["departure", "journey", "hope", "approach"],
    settings: ["university road", "bridge", "crossroads"], timeOfDay: ["morning", "day"],
    styleTags: ["open", "steady", "hopeful"], avoid: ["grief", "stealth", "confrontation"],
    scenePhrases: ["road to the university", "on the great stone road", "across the bridge"],
    sceneSignals: [
      [["university", "imre"], ["road", "journey", "bridge"],
        ["toward", "towards", "across", "followed", "headed", "approached", "walked", "walking", "crossed"]],
      [["imre"], ["university"], ["made my way", "set out", "walked", "walking", "headed"]]
    ]
  },
  {
    slug: "a-place-at-the-table", title: "A Place at the Table", bpm: 68, meter: "3/4", mode: "A Dorian", duration: 42.353,
    energy: 2, intensity: 3, tension: 3, valence: 3, tempo: "moderate",
    texture: "A restrained three-beat question and answer over a hesitant bass",
    moods: ["tense", "mysterious", "peaceful"], scenes: ["admissions", "examination", "negotiation", "interview", "hearing"],
    settings: ["university", "masters", "admissions hall", "masters hall"], timeOfDay: ["morning", "day", "afternoon"],
    styleTags: ["contained", "uncertain", "attentive"], avoid: ["festival", "brawl", "revelry"],
    scenePhrases: ["admissions interview", "board of masters", "master linguist"],
    sceneSignals: [
      [["university", "masters", "admissions hall"], ["admission", "admissions", "tuition", "examination", "interview"]],
      [["masters hall", "masters", "chancellor", "university"],
        ["accused", "accusation", "charge", "complaint", "grievance", "hearing", "vote", "expulsion", "official rules"]]
    ]
  },
  {
    slug: "lamps-in-the-stacks", title: "Lamps in the Stacks", bpm: 55, meter: "4/4", mode: "G Aeolian", duration: 34.909,
    energy: 1, intensity: 1, tension: 2, valence: 3, tempo: "slow",
    texture: "Sparse arpeggios and two quiet lines, with room to breathe",
    moods: ["peaceful", "mysterious", "magical"], scenes: ["research", "cataloguing", "searching shelves"],
    settings: ["archives", "stacks", "bookshelves", "tomes"], timeOfDay: ["day", "evening"],
    styleTags: ["studious", "hushed", "spacious"], avoid: ["chase", "festival", "battle"],
    scenePhrases: ["archives stacks", "rows of shelves", "tomes and scrolls"],
    sceneSignals: [
      [["archives", "tomes", "bookshelves"],
        ["shelves", "read", "reading", "research", "catalogue", "opened a book", "turned the page", "shelved"]]
    ]
  },
  {
    slug: "brass-and-binding", title: "Brass and Binding", bpm: 82, meter: "4/4", mode: "E Dorian", duration: 46.829,
    energy: 3, intensity: 2, tension: 2, valence: 4, tempo: "moderate",
    texture: "Even alternating plucks with gently interlocking treble figures",
    moods: ["magical", "adventure", "joyful"], scenes: ["artificing", "crafting", "workshop", "calibration"],
    settings: ["fishery", "workbench", "forge", "artificery"], timeOfDay: ["day", "afternoon"],
    styleTags: ["precise", "nimble", "focused"], avoid: ["bereavement", "repose", "romance"],
    scenePhrases: ["the fishery", "artificer's workshop", "sympathy lamp"],
    sceneSignals: [
      [["fishery", "workbench", "artificery"], ["forge", "wire", "lamp", "glass", "metal", "kilvin", "tools"]]
    ]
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
    scenePhrases: ["shared a drink", "common room buzzed", "mugs of ale"],
    sceneSignals: [
      [["common room", "alehouse", "inn table"], ["laugh", "banter", "mug", "supper", "ale"]]
    ]
  },
  {
    slug: "before-the-first-chord", title: "Before the First Chord", bpm: 61, meter: "3/4", mode: "E Aeolian", duration: 47.213,
    energy: 2, intensity: 3, tension: 3, valence: 3, tempo: "slow",
    texture: "Quiet harmonics-like upper pitches in between isolated bass notes",
    moods: ["tense", "mysterious", "romantic"], scenes: ["anticipation", "audition", "tuning", "preparation"],
    settings: ["backstage", "eolian", "stage"], timeOfDay: ["evening", "night"],
    styleTags: ["poised", "expectant", "suspended"], avoid: ["street fight", "battle", "grief"],
    scenePhrases: ["tuned his lute", "waited to play", "take the stage"],
    sceneSignals: [
      [["eolian", "music hall", "backstage"], ["tuning", "tuned", "waiting", "audition", "nervous", "instrument case"]]
    ],
    repeatedSettings: ["eolian"]
  },
  {
    slug: "the-second-voice", title: "The Second Voice", bpm: 71, meter: "4/4", mode: "G Ionian", duration: 40.563,
    energy: 2, intensity: 2, tension: 1, valence: 4, tempo: "moderate",
    texture: "Two guitar lines trading phrases above a slow fingerpicked bass",
    moods: ["romantic", "joyful", "peaceful"], scenes: ["duet", "recital", "performance", "applause"],
    settings: ["eolian", "stage", "music hall"], timeOfDay: ["evening", "night"],
    styleTags: ["lyrical", "expressive", "warm"], avoid: ["brawl", "horror", "ambush"],
    scenePhrases: ["second singer", "sang in harmony", "silver pipes"],
    sceneSignals: [
      [["eolian", "music hall", "stage", "audience"], ["lute", "fiddle", "lyre", "strings", "singer", "melody"],
        ["applause", "applauded", "sang", "singing", "playing", "played", "performed", "strummed", "duet"]]
    ]
  },
  {
    slug: "on-the-far-bank", title: "On the Far Bank", bpm: 56, meter: "4/4", mode: "D Ionian", duration: 34.286,
    energy: 1, intensity: 1, tension: 1, valence: 4, tempo: "slow",
    texture: "A quiet, open-string dialogue between bass and treble",
    moods: ["romantic", "peaceful", "sad"], scenes: ["courtship", "parting", "reunion", "private conversation"],
    settings: ["riverbank", "stream", "willow tree"], timeOfDay: ["afternoon", "evening"],
    styleTags: ["tender", "uncertain", "unhurried"], avoid: ["conflict", "danger", "chase"],
    scenePhrases: ["sat beside the river", "by the riverbank", "walked with denna"],
    sceneSignals: [
      [["denna", "riverbank", "willow tree"], ["gentle breath", "held her hand", "leaned against", "against my arm"],
        ["closeness", "lay awake", "quiet", "whisper", "smile", "parting"]]
    ]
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
    scenePhrases: ["draccus charged", "draccus roared", "buildings were burning"],
    sceneSignals: [
      [["trebon", "draccus"], ["flames", "burning", "charged", "stampede"]],
      [["burning village"], ["flee", "fire", "screamed"]]
    ]
  },
  {
    slug:'vigil-of-the-lanterns', title:'Vigil of the Lanterns', bpm:54, meter:'3/4', mode:'D Dorian', duration:40,
    energy:1, intensity:2, tension:2, valence:1, tempo:'slow',
    genre:'medieval-inspired elegiac chamber folk', instruments:['bowed cello section','concert harp'],
    timbre:['warm sustained bow','natural vibrato','sparse harp plucks','acoustic','no vocals','no percussion'],
    sampleCredits:[celloCredit,harpCredit],
    texture:'Slow bowed lament in two registers, with sparse ringing harp notes',
    moods:['sad','peaceful','dark'], scenes:['mourning','remembrance','vigil','funeral','grief','aftermath'],
    settings:['graveyard','memorial','churchyard','burial mound','chapel'], timeOfDay:['evening','night','dawn'],
    styleTags:['elegy','solemn','chamber','spacious','reverent','bowed strings'], avoid:['battle','festival','comedy','chase'],
    scenePhrases:['kept vigil over','funeral procession','laid to rest','lit a memorial candle']
  },
  {
    slug:'dew-on-the-orchard-wall', title:'Dew on the Orchard Wall', bpm:68, meter:'3/4', mode:'G Mixolydian', duration:42.353,
    energy:1, intensity:1, tension:1, valence:5, tempo:'slow',
    genre:'medieval-inspired pastoral harp chamber', instruments:['concert harp'],
    timbre:['resonant plucks','natural decay','bright soft strings','acoustic','no vocals','no percussion'],
    sampleCredits:[harpCredit],
    texture:'Gentle three-beat arpeggios and a lightly ornamented rising melody',
    moods:['peaceful','joyful','romantic'], scenes:['dawn','gardening','quiet morning','respite','pastoral reflection'],
    settings:['orchard','walled garden','herb garden','meadow','garden path'], timeOfDay:['morning','day'],
    styleTags:['pastoral','luminous','delicate','garden','intimate','harp'], avoid:['battle','pursuit','horror','grief','siege'],
    scenePhrases:['dew on the grass','among the apple trees','walked through the orchard','sunlight through the blossoms']
  },
  {
    slug:'ferry-of-the-reed-banks', title:'Ferry of the Reed Banks', bpm:84, beatUnit:'dotted quarter', meter:'6/8', mode:'A Aeolian', duration:34.286,
    energy:3, intensity:2, tension:1, valence:4, tempo:'moderate',
    genre:'medieval-inspired woodwind and plucked travel folk', instruments:['wooden recorder','nylon-string guitar'],
    timbre:['breathy wooden flute','finger-plucked','acoustic','gentle lilting pulse','no vocals','no percussion'],
    sampleCredits:[recorderCredit,guitarCredit],
    texture:'Rolling compound-meter guitar pulse under short answering recorder phrases',
    moods:['adventure','peaceful','joyful'], scenes:['ferry crossing','river travel','voyage','boat journey','sailing'],
    settings:['reed bank','river ferry','ferry landing','waterway','river port'], timeOfDay:['morning','day'],
    styleTags:['river','lilting','flowing','woodwind','wandering','open air'], avoid:['battle','horror','shipwreck','stealth','funeral'],
    scenePhrases:['ferryman took the pole','boarded the ferry','boat slipped downstream','oars dipped into the water'],
    currentSceneOnly:true,
    sceneSignals:[
      [['ferryman','ferry','boat','hull'],['pushed off','carried them','crossing','oars','pole','rowed'],['pier','shore','river','reed','current','water']]
    ]
  },
  {
    slug:'ribbons-at-the-fair', title:'Ribbons at the Fair', bpm:102, meter:'4/4', mode:'G Mixolydian', duration:37.647,
    energy:4, intensity:3, tension:1, valence:5, tempo:'upbeat',
    genre:'medieval-inspired acoustic dance folk', instruments:['concert harp','nylon-string guitar','darbuka','tambourine'],
    timbre:['bright plucked strings','soft hand-drum strokes','light jingles','natural decay','acoustic','no vocals'],
    sampleCredits:[harpCredit,guitarCredit,percussionCredit],
    texture:'Plucked dance melody, alternating bass, round-robin hand drum and light tambourine',
    moods:['joyful','adventure','romantic'], scenes:['dancing','fairground dance','wedding dance','revelry','village games'],
    settings:['fairground','maypole','village green','dance circle'], timeOfDay:['day','evening'],
    styleTags:['folk dance','celebratory','buoyant','hand percussion','rustic','festive'], avoid:['grief','study','reading','rest','horror','stealth'],
    scenePhrases:['danced around the maypole','dancers formed a circle','joined the wedding dance','ribbons fluttered above the dancers']
  },
  {
    slug:'whispers-behind-the-tapestry', title:'Whispers Behind the Tapestry', bpm:72, meter:'3/4', mode:'E Phrygian', duration:40,
    energy:2, intensity:3, tension:3, valence:2, tempo:'moderate',
    genre:'medieval-inspired chamber suspense', instruments:['ocarina','bowed cello section','concert harp'],
    timbre:['hollow breathy ocarina','subdued bowed tones','muted harp accents','acoustic','no vocals','no percussion'],
    sampleCredits:[ocarinaCredit,celloCredit,harpCredit],
    texture:'Low measured cello drone with broken wind phrases, restrained harp punctuation',
    moods:['mysterious','tense','dark'], scenes:['court intrigue','conspiracy','eavesdropping','secret council','political bargaining'],
    settings:['court chamber','council room','palace corridor','tapestry','private chamber'], timeOfDay:['evening','night'],
    styleTags:['intrigue','secretive','unsettled','chamber','restrained','woodwind'], avoid:['battle','chase','festival','study','rest'],
    scenePhrases:['whispered behind the tapestry','secret council met','overheard the courtiers','plotted against the throne']
  },
  {
    slug:'arches-of-the-procession', title:'Arches of the Procession', bpm:48, beatUnit:'half note', meter:'2/2', mode:'C Ionian', duration:40,
    energy:1, intensity:2, tension:1, valence:4, tempo:'slow',
    genre:'medieval-inspired sacred chamber instrumental', instruments:['bowed cello section','wooden recorder','concert harp'],
    timbre:['soft bowed drone','breathy recorder','distant harp','acoustic','no vocals','no percussion'],
    sampleCredits:[celloCredit,recorderCredit,harpCredit],
    texture:'Antiphonal modal phrases over bowed pedal tones with widely spaced harp accents',
    moods:['peaceful','magical','romantic'], scenes:['religious procession','pilgrim procession','solemn blessing','consecration'],
    settings:['cloister procession','cathedral aisle','chapel altar'], timeOfDay:['morning','day','evening'],
    styleTags:['sacred','reverent','liturgical','meditative','chamber','spacious'], avoid:['battle','chase','funeral','grief','revelry'],
    currentSceneOnly:true,
    scenePhrases:['monks filed into the chapel','pilgrims processed toward the altar','acolytes carried candles down the aisle'],
    sceneSignals:[[['monks','pilgrims','acolytes','priests'],['altar','cloister','cathedral','chapel'],['procession','filed','filed past','chanted','carried candles','incense']]]
  },
  {
    slug:'snow-at-the-high-pass', title:'Snow at the High Pass', bpm:74, meter:'5/4', mode:'D Aeolian', duration:40.541,
    energy:2, intensity:2, tension:2, valence:3, tempo:'moderate',
    genre:'medieval-inspired alpine pastoral', instruments:['concert harp','ocarina'],
    timbre:['icy harp overtones','hollow breathy wind','natural decay','acoustic','no vocals','no percussion'],
    sampleCredits:[harpCredit,ocarinaCredit],
    texture:'Irregular five-beat walking pulse under airy, spacious wind phrases',
    moods:['adventure','peaceful','mysterious'], scenes:['winter mountain crossing','snowbound journey','alpine climb','mountain expedition'],
    settings:['snowy mountain pass','snowbound ridge','icy mountain path'], timeOfDay:['morning','day'],
    styleTags:['wintry','alpine','pastoral','remote','windswept','quietly adventurous'], avoid:['battle','chase','revelry','warm hearth','reading'],
    currentSceneOnly:true,
    scenePhrases:['crossed the snowbound pass','climbed the icy ridge','trudged through snow toward the summit'],
    sceneSignals:[[['ridge','pass','summit','mountain','slope'],['snow','snowdrift','ice','icy','frost','blizzard'],['climbed','clambered','trudged','ascended','scrambled','crossed','walked']]]
  },
  {
    slug:'anvil-and-ember', title:'Anvil and Ember', bpm:112, meter:'4/4', mode:'A Aeolian', duration:38.571,
    energy:4, intensity:3, tension:1, valence:4, tempo:'upbeat',
    genre:'medieval-inspired rhythmic craft folk', instruments:['nylon-string guitar','concert harp','darbuka'],
    timbre:['syncopated plucks','warm harp','dry hand drum','acoustic','no vocals'],
    sampleCredits:[guitarCredit,harpCredit,percussionCredit],
    texture:'Alternating plucked bass with lively harp answers and restrained hand-drum accents',
    moods:['joyful','adventure','peaceful'], scenes:['smithing','metalworking','forging','blacksmith work'],
    settings:['smithy','blacksmith forge','forge workshop'], timeOfDay:['morning','day','evening'],
    styleTags:['work song','craft','rhythmic','earthy','purposeful','lively'], avoid:['sleep','grief','study','stealth','battle'],
    currentSceneOnly:true,
    scenePhrases:['hammer struck the anvil','heated iron in the forge','blacksmith drew the glowing steel'],
    sceneSignals:[[['anvil','forge','smithy','blacksmith'],['hammer','tongs','bellows','steel','iron'],['struck','beat','pounded','heated','shaped','quenched','worked']]]
  },
  {
    slug:'squall-over-the-cog', title:'Squall over the Cog', bpm:90, beatUnit:'dotted quarter', meter:'6/8', mode:'D-centered, Phrygian-inflected', duration:37.333,
    energy:4, intensity:4, tension:4, valence:2, tempo:'moderate',
    genre:'medieval-inspired nautical chamber suspense', instruments:['bowed cello section','concert harp','darbuka'],
    timbre:['low sustained strings','sharp harp punctuation','rolling hand drums','acoustic','no vocals'],
    sampleCredits:[celloCredit,harpCredit,percussionCredit],
    texture:'Uneven rolling drum pulse under dark bowed swells and broken harp figures',
    moods:['tense','dark','adventure'], scenes:['storm at sea','seafaring danger','ship in a squall','rough seas'],
    settings:['storm-tossed ship','stormy ocean','sailing ship deck'], timeOfDay:['day','evening','night'],
    styleTags:['nautical','tempestuous','urgent','storm','dramatic','compound meter'], avoid:['calm sea','rest','festival','reading','romance'],
    currentSceneOnly:true,
    scenePhrases:['waves crashed over the deck','squall tore at the sails','ship pitched in the storm'],
    sceneSignals:[[['deck','ship','mast','sails','rigging'],['waves','squall','storm','gale','tempest'],['pitched','rolled','crashed','lashed','battered','tore','reefed','heaved']]]
  },
  {
    slug:'astrolabe-of-the-stars', title:'Astrolabe of the Stars', bpm:60, meter:'4/4', mode:'B Aeolian', duration:40,
    energy:1, intensity:2, tension:1, valence:4, tempo:'slow',
    genre:'medieval-inspired celestial chamber ambient', instruments:['concert harp','wooden recorder'],
    timbre:['high plucked notes','gentle breathy recorder','natural decay','acoustic','no vocals','no percussion'],
    sampleCredits:[harpCredit,recorderCredit],
    texture:'Slow widely spaced harp patterns with asymmetrical, lyrical wind responses',
    moods:['magical','peaceful','mysterious'], scenes:['stargazing','astronomical discovery','celestial observation','star mapping'],
    settings:['observatory','astronomer tower','star chart'], timeOfDay:['night','evening'],
    styleTags:['celestial','wonder','contemplative','spacious','luminous','learned'], avoid:['battle','chase','revelry','horror','grief'],
    currentSceneOnly:true,
    scenePhrases:['aligned the brass astrolabe','charted the constellations','observed the stars from the tower'],
    sceneSignals:[[['astrolabe','observatory','star chart','telescope','quadrant'],['stars','constellations','planets','moon','heavens'],['measured','charted','observed','aligned','traced','studied','mapped']]]
  },
  {
    slug:'bowl-of-bitter-herbs', title:'Bowl of Bitter Herbs', bpm:66, meter:'3/4', mode:'F Dorian', duration:38.182,
    energy:1, intensity:2, tension:1, valence:3, tempo:'slow',
    genre:'medieval-inspired herbalist chamber folk', instruments:['nylon-string guitar','ocarina'],
    timbre:['soft picked guitar','breathy woodwind','gentle decay','acoustic','no percussion','no vocals'],
    sampleCredits:[guitarCredit,ocarinaCredit],
    texture:'Open picked chords and deliberately spaced wind responses for quiet hands-on healing',
    moods:['peaceful','magical','sad'], scenes:['herbal remedy preparation','apothecary work','healing ritual','physician preparing medicine'],
    settings:['herbalist workshop','apothecary chamber','physician dispensary'], timeOfDay:['morning','day','evening'],
    styleTags:['healing','meditative','gentle','measured','craft','intimate'], avoid:['battle','chase','revelry','horror'],
    currentSceneOnly:true,
    scenePhrases:['ground herbs in the mortar','crushed herbs with a pestle','prepared the healing poultice'],
    sceneSignals:[[['herbalist','apothecary','healer','physician'],['mortar','pestle','herbs','poultice','infusion'],['ground','crushed','mixed','pounded','steeped','prepared']]]
  },
  {
    slug:'footprints-in-the-bracken', title:'Footprints in the Bracken', bpm:196, beatUnit:'eighth note (98 quarter-note equivalent)', meter:'7/8', mode:'A Aeolian', duration:38.571,
    energy:3, intensity:3, tension:2, valence:3, tempo:'moderate',
    genre:'medieval-inspired asymmetric woodland folk', instruments:['nylon-string guitar','wooden recorder','darbuka'],
    timbre:['clipped low plucks','nimble recorder','restrained dry drum','acoustic','no vocals'],
    sampleCredits:[guitarCredit,recorderCredit,percussionCredit],
    texture:'Seven-eighth pulse grouped 2+2+3 with short answering recorder notes',
    moods:['adventure','mysterious','tense'], scenes:['tracking game','following animal tracks','forest tracking','stalking quarry'],
    settings:['woodland spoor','forest hunt','bracken trail'], timeOfDay:['morning','day'],
    styleTags:['woodland','asymmetric meter','alert','nimble','rhythmic','earthy'], avoid:['battle','repose','grief','festival','reading'],
    currentSceneOnly:true,
    scenePhrases:['followed the deer tracks','tracked the quarry through the woods','followed fresh hoofprints'],
    sceneSignals:[[['deer','stag','quarry','boar','hare'],['tracks','hoofprints','spoor','footprints'],['followed','tracked','examined','traced','studied','stalked']]]
  },
  {
    slug:'the-golden-sheaves', title:'The Golden Sheaves', bpm:116, meter:'4/4', mode:'C Mixolydian', duration:37.241,
    energy:4, intensity:3, tension:1, valence:5, tempo:'upbeat',
    genre:'medieval-inspired harvest dance folk', instruments:['concert harp','wooden recorder','tambourine'],
    timbre:['warm plucked pulse','bright woodwind','light jingles','acoustic','no vocals'],
    sampleCredits:[harpCredit,recorderCredit,percussionCredit],
    texture:'Buoyant duple dance with staggered treble notes and light backbeat jingles',
    moods:['joyful','adventure','peaceful'], scenes:['bringing in the harvest','reaping grain','harvest work','binding sheaves'],
    settings:['wheat field at harvest','harvest field','barley harvest'], timeOfDay:['morning','day','evening'],
    styleTags:['rustic','harvest','folk dance','communal','buoyant','agrarian'], avoid:['grief','battle','study','rest','stealth'],
    currentSceneOnly:true,
    scenePhrases:['bound the golden sheaves','reaped the wheat','gathered the harvest'],
    sceneSignals:[[['wheat','barley','grain','corn'],['sickle','sheaves','bundles','stalks'],['reaped','cut','bound','gathered','stacked','carried']]]
  },
  {
    slug:'the-sworn-banner', title:'The Sworn Banner', bpm:58, beatUnit:'half note', meter:'3/2', mode:'G Dorian', duration:37.241,
    energy:1, intensity:2, tension:2, valence:4, tempo:'slow',
    genre:'medieval-inspired courtly chamber instrumental', instruments:['bowed cello section','concert harp'],
    timbre:['warm low bowed strings','quiet harp replies','acoustic','no percussion','no vocals'],
    sampleCredits:[celloCredit,harpCredit],
    texture:'Measured three-half-note phrases with low bowed harmony and sparse harp punctuation',
    moods:['peaceful','epic','romantic'], scenes:['swearing fealty','formal knighting','oath of allegiance','ceremonial pledge'],
    settings:['throne room ceremony','great hall oath','royal court ceremony'], timeOfDay:['morning','day','evening'],
    styleTags:['courtly','solemn','dignified','ceremonial','chamber','measured'], avoid:['battle','pursuit','revelry','brawl','grief'],
    currentSceneOnly:true,
    scenePhrases:['swore fealty before the throne','knelt to take the oath','pledged allegiance to the crown'],
    sceneSignals:[[['king','queen','lord','ruler','sovereign'],['oath','fealty','allegiance','pledge'],['knelt','swore','pledged','vowed','proclaimed']]]
  },
  {
    slug:'light-under-the-limestone', title:'Light Under the Limestone', bpm:46, meter:'4/4', mode:'B-flat Lydian', duration:41.739,
    energy:1, intensity:2, tension:1, valence:4, tempo:'slow',
    genre:'medieval-inspired subterranean fantasy chamber ambient', instruments:['concert harp','ocarina'],
    timbre:['spaced harp resonance','hollow gentle wind','acoustic','no percussion','no vocals'],
    sampleCredits:[harpCredit,ocarinaCredit],
    texture:'Wide harp intervals and slowly emerging sustained wind melody suggesting luminous cavern depths',
    moods:['magical','mysterious','peaceful'], scenes:['discovering a luminous cavern','crystal grotto discovery','underground wonder'],
    settings:['luminous grotto','crystal cavern','glowing underground chamber'], timeOfDay:['night','day'],
    styleTags:['ethereal','awe','spacious','underground','delicate','luminous'], avoid:['battle','pursuit','horror','revelry','grief'],
    currentSceneOnly:true,
    scenePhrases:['crystals illuminated the cavern','entered the luminous grotto','glowing crystals lined the cave'],
    sceneSignals:[[['cave','cavern','grotto','limestone','stalactites'],['crystals','crystal','glow','glowing','luminous'],['entered','stepped','emerged','descended','discovered','illuminated','shimmered']]]
  },
  {
    slug:'earth-over-the-cairn', title:'Earth over the Cairn', bpm:52, meter:'4/4', mode:'A Aeolian', duration:41.538,
    energy:1, intensity:3, tension:1, valence:1, tempo:'slow',
    genre:'medieval-inspired funeral chamber lament', instruments:['bowed cello section','concert harp'],
    timbre:['low bowed lament','soft harp resonances','acoustic','no percussion','no vocals'],
    sampleCredits:[celloCredit,harpCredit],
    texture:'Low sustained bass and descending bowed phrases, with widely separated harp punctuation',
    moods:['sad','peaceful','dark'], scenes:['burial ceremony','laying the dead to rest','funeral at the grave','raising a cairn'],
    settings:['graveyard','burial ground','grave','cairn'], timeOfDay:['morning','day','evening'],
    styleTags:['mourning','solemn','lament','restrained','chamber','grief'], avoid:['battle','chase','celebration','romance'],
    currentSceneOnly:true,
    scenePhrases:['laid him in the grave','lowered the coffin into the grave','heaped stones over the cairn'],
    sceneSignals:[[['coffin','shroud','corpse','body','dead'],['grave','cairn','burial','earth','tomb'],['lowered','buried','laid','covered','shovelled','shoveled']]]
  },
  {
    slug:'hooves-over-the-downs', title:'Hooves over the Downs', bpm:108, beatUnit:'dotted quarter', meter:'6/8', mode:'D Mixolydian', duration:37.778,
    energy:4, intensity:3, tension:1, valence:4, tempo:'upbeat',
    genre:'medieval-inspired mounted journey folk', instruments:['nylon-string guitar','wooden recorder','darbuka'],
    timbre:['rolling plucked strings','bright wind replies','soft dry percussion','acoustic','no vocals'],
    sampleCredits:[guitarCredit,recorderCredit,percussionCredit],
    texture:'Rolling compound-meter plucks and shifting recorder motifs evoke a brisk ride in open country',
    moods:['adventure','joyful','peaceful'], scenes:['mounted travel','horseback journey','riding across open country'],
    settings:['open downs','bridleway','country road','rolling meadow'], timeOfDay:['morning','day','evening'],
    styleTags:['pastoral','riding','travelling','buoyant','compound meter','open'], avoid:['battle','pursuit','funeral','quiet study','horror'],
    currentSceneOnly:true,
    scenePhrases:['rode across the open downs','cantered along the bridleway','trotted across the meadow'],
    sceneSignals:[[['horse','horses','mare','stallion','pony'],['saddle','reins','hooves','bridle','road','meadow','downs'],['rode','trotted','cantered','galloped','spurred']]]
  },
  {
    slug:'wax-and-the-signet', title:'Wax and the Signet', bpm:84, meter:'5/4', mode:'B-centered, Phrygian-inflected', duration:39.286,
    energy:2, intensity:3, tension:3, valence:3, tempo:'moderate',
    genre:'medieval-inspired diplomatic chamber folk', instruments:['nylon-string guitar','ocarina','concert harp'],
    timbre:['uneven picked figure','breathy modal wind','muted harp resonance','acoustic','no percussion','no vocals'],
    sampleCredits:[guitarCredit,ocarinaCredit,harpCredit],
    texture:'Uneven five-beat plucks with questioning wind responses and discreet treble accents',
    moods:['mysterious','tense','peaceful'], scenes:['sealing a royal dispatch','secret correspondence','sending a diplomatic message'],
    settings:['council chamber','royal writing desk','chancery'], timeOfDay:['day','evening','night'],
    styleTags:['intrigue','diplomatic','confidential','courtly','asymmetric meter','measured'], avoid:['battle','festivity','chase','grief'],
    currentSceneOnly:true,
    scenePhrases:['pressed his signet into the wax','sealed the royal dispatch','sealed the letter with wax'],
    sceneSignals:[[['dispatch','letter','missive','parchment','message'],['wax','signet','seal','sealing wax'],['pressed','sealed','stamped','melted','folded']]]
  },
  {
    slug:'threads-on-the-loom', title:'Threads on the Loom', bpm:94, meter:'3/4', mode:'F Ionian', duration:38.298,
    energy:3, intensity:2, tension:1, valence:4, tempo:'moderate',
    genre:'medieval-inspired textile work folk', instruments:['nylon-string guitar','concert harp','tambourine'],
    timbre:['interlocking plucked strings','light occasional jingle','acoustic','no vocals'],
    sampleCredits:[guitarCredit,harpCredit,percussionCredit],
    texture:'Loping three-beat pulse with alternating bass plucks and small treble patterns',
    moods:['peaceful','joyful','adventure'], scenes:['weaving cloth','working at a loom','textile craft','weaver at work'],
    settings:['weavers workshop','loom room','textile guild'], timeOfDay:['morning','day','evening'],
    styleTags:['rustic','craft','rhythmic','textile','gentle','busy'], avoid:['battle','chase','horror','grave','romance'],
    currentSceneOnly:true,
    scenePhrases:['worked the shuttle through the warp','wove the wool on the loom','passed the shuttle across the loom'],
    sceneSignals:[[['loom','weaver','weaving'],['warp','weft','shuttle','wool','threads'],['passed','wove','threaded','worked','pulled','drew']]]
  },
  {
    slug:'the-watchers-hour', title:'The Watcher’s Hour', bpm:62, meter:'3/4', mode:'E Dorian', duration:40.645,
    energy:1, intensity:3, tension:3, valence:2, tempo:'slow',
    genre:'medieval-inspired nocturnal watch chamber ambient', instruments:['bowed cello section','wooden recorder','concert harp'],
    timbre:['low sustained cello','quiet breathy wind','sparse harp','acoustic','no percussion','no vocals'],
    sampleCredits:[celloCredit,recorderCredit,harpCredit],
    texture:'Long bowed octaves and sparse wind phrases with occasional plucked punctuation',
    moods:['mysterious','tense','peaceful'], scenes:['keeping the night watch','standing sentry','patrolling castle walls at night'],
    settings:['watchtower','battlements','rampart at night','guard post'], timeOfDay:['night','evening'],
    styleTags:['nocturnal','suspense','watchful','hushed','ambient','restrained'], avoid:['battle','chase','festival','romance','funeral'],
    currentSceneOnly:true,
    scenePhrases:['stood watch on the battlements','paced the rampart at midnight','kept the night watch'],
    sceneSignals:[[['sentry','guard','watchman','watch'],['rampart','battlements','watchtower','parapet','wall'],['paced','patrolled','stood','watched','guarded','kept']]]
  },
  {
    slug:'kiln-of-red-clay', title:'Kiln of Red Clay', bpm:150, beatUnit:'eighth note (75 quarter-note equivalent)', meter:'5/8', mode:'C Dorian', duration:40,
    energy:3, intensity:2, tension:1, valence:4, tempo:'moderate',
    genre:'medieval-inspired artisan work folk', instruments:['nylon-string guitar','concert harp','tambourine'],
    timbre:['alternating plucked strings','soft jingle','acoustic','no vocals'], sampleCredits:[guitarCredit,harpCredit,percussionCredit],
    texture:'Asymmetric 5/8 figure with rotating bass plucks and interlocking harp melodies',
    moods:['joyful','peaceful','adventure'], scenes:['shaping pottery','working at a potters wheel','making clay vessels'],
    settings:['pottery workshop','potters wheel','kiln yard'], timeOfDay:['morning','day','evening'],
    styleTags:['artisan','rustic','work rhythm','asymmetric meter','gentle','focused'], avoid:['battle','chase','grief','horror','romance'],
    currentSceneOnly:true,
    scenePhrases:['shaped the clay on the wheel','turned the potters wheel','formed a clay vessel'],
    sceneSignals:[[['clay','earthenware','pottery'],['wheel','potter','vessel','jug','bowl'],['shaped','formed','turned','moulded','molded','spun','pressed','centred','centered']]]
  },
  {
    slug:'pennants-over-the-lists', title:'Pennants over the Lists', bpm:126, beatUnit:'dotted quarter', meter:'6/8', mode:'A Mixolydian', duration:38.095,
    energy:4, intensity:3, tension:2, valence:5, tempo:'upbeat',
    genre:'medieval-inspired tournament festival dance', instruments:['nylon-string guitar','wooden recorder','darbuka','tambourine'],
    timbre:['bright nimble wind','rolling plucked strings','restrained drum pulse','occasional dry jingle','acoustic','no vocals'], sampleCredits:[guitarCredit,recorderCredit,percussionCredit],
    texture:'Quick two-beat compound phrases with lively modal recorder and sparse drum accents',
    moods:['joyful','epic','adventure'], scenes:['spectating a jousting tournament','tournament festivities','cheering the contestants'],
    settings:['tournament lists','jousting field','castle tournament'], timeOfDay:['day','afternoon'],
    styleTags:['courtly','festive','buoyant','compound meter','spectacle','energetic'], avoid:['war','battlefield','grief','study','horror','stealth'],
    currentSceneOnly:true,
    scenePhrases:['crowd cheered at the joust','knights rode into the lists','cheered the tournament knights'],
    sceneSignals:[[['joust','jousting','tournament','lists'],['crowd','spectators','pennants','herald','stands'],['cheered','applauded','rode','began','announced','saluted']]]
  },
  {
    slug:'lanterns-on-the-mere', title:'Lanterns on the Mere', bpm:48, meter:'4/4', mode:'G Ionian', duration:40,
    energy:1, intensity:1, tension:1, valence:4, tempo:'slow',
    genre:'medieval-inspired tranquil waterside chamber ambient', instruments:['concert harp','ocarina'],
    timbre:['gentle hollow wind','spaced harp plucks','acoustic','no percussion','no vocals'], sampleCredits:[harpCredit,ocarinaCredit],
    texture:'Slow rocking harp intervals and small wind arcs, with generous space between phrases',
    moods:['peaceful','romantic','magical'], scenes:['quiet fishing','casting a fishing line','waiting for fish at the lakeside'],
    settings:['still lake','fishing pond','riverbank','mere'], timeOfDay:['evening','night','dawn'],
    styleTags:['waterside','still','pastoral','spacious','gentle','reflective'], avoid:['battle','storm','chase','festival','horror'],
    currentSceneOnly:true,
    scenePhrases:['cast the fishing line','laid out the fishing nets','waited for a bite on the line'],
    sceneSignals:[[['fish','fishing','trout','carp','pike'],['line','hook','net','rod','float','bobber'],['cast','baited','waited','reeled','lowered','caught','tugged']]]
  },
  {
    slug:'hall-of-judgment', title:'Hall of Judgment', bpm:64, meter:'4/4', mode:'D Aeolian', duration:37.5,
    energy:1, intensity:3, tension:4, valence:2, tempo:'slow',
    genre:'medieval-inspired judicial chamber drama', instruments:['bowed cello section','wooden recorder'],
    timbre:['low sustained bowed tones','restrained breathy woodwind','acoustic','no percussion','no vocals'], sampleCredits:[celloCredit,recorderCredit],
    texture:'Formal cello pedals and short questioning woodwind phrases, slowly shifting minor harmonies',
    moods:['tense','mysterious','dark'], scenes:['judicial hearing','giving testimony before a magistrate','pronouncing a verdict'],
    settings:['court of law','hall of judgment','tribunal chamber'], timeOfDay:['morning','day','evening'],
    styleTags:['solemn','judicial','tense','measured','restrained','chamber'], avoid:['battle','celebration','romance','chase','revelry'],
    currentSceneOnly:true,
    scenePhrases:['the magistrate pronounced sentence','the accused stood before the judge','delivered the verdict before the court'],
    sceneSignals:[[['judge','magistrate','tribunal','justice'],['accused','witness','testimony','verdict','sentence','trial'],['testified','pronounced','heard','questioned','delivered','stood','declared']]]
  },
  {
    slug:'rune-in-the-ash', title:'Rune in the Ash', bpm:72, meter:'3/4', mode:'F-sharp Aeolian with chromatic lowered fifth', duration:40,
    energy:2, intensity:3, tension:3, valence:3, tempo:'moderate',
    genre:'medieval-inspired fantasy ritual chamber music', instruments:['bowed cello section','concert harp','ocarina'],
    timbre:['sustained low bowed pedals','glinting harp','hollow wind phrases','acoustic','no percussion','no vocals'], sampleCredits:[celloCredit,harpCredit,ocarinaCredit],
    texture:'Slowly shifting minor harmony with circling harp plucks and a modal wind line',
    moods:['magical','mysterious','tense'], scenes:['casting a spell','inscribing an enchanted rune','performing a magical incantation'],
    settings:['ritual circle','mages chamber','enchanted sanctum'], timeOfDay:['night','evening','day'],
    styleTags:['arcane','ritual','mysterious','suspended','chamber','otherworldly'], avoid:['ordinary study','battle','chase','tavern','celebration'],
    currentSceneOnly:true,
    scenePhrases:['traced a glowing rune in the circle','began the arcane incantation','the runes flared with magic'],
    sceneSignals:[[['rune','runes','sigil','sigils','incantation'],['spell','magic','enchantment','ritual','circle','power'],['traced','chanted','inscribed','glowed','flared','cast','summoned','sparked']]]
  },
  {
    slug:'bread-before-sunrise', title:'Bread before Sunrise', bpm:82, meter:'4/4', mode:'F Mixolydian-inflected', duration:40.976,
    energy:2, intensity:1, tension:1, valence:4, tempo:'moderate',
    genre:'medieval-inspired domestic artisan folk', instruments:['nylon-string guitar','concert harp','tambourine'],
    timbre:['gentle alternating strings','soft occasional jingles','acoustic','no vocals'], sampleCredits:[guitarCredit,harpCredit,percussionCredit],
    texture:'Hushed plucking and answering harp phrases over an irregular domestic work rhythm',
    moods:['peaceful','joyful','romantic'], scenes:['kneading bread dough','baking bread','preparing loaves'],
    settings:['bakehouse','bakery oven','village bakery'], timeOfDay:['dawn','morning','day'],
    styleTags:['domestic','warm','rustic','work rhythm','gentle','homely'], avoid:['battle','chase','horror','grief'],
    currentSceneOnly:true,
    scenePhrases:['kneaded the bread dough','slid the loaves into the oven','shaped the dough into loaves'],
    sceneSignals:[[['dough','loaves','bread'],['flour','yeast','oven','baker','bakehouse'],['kneaded','shaped','folded','baked','slid','sprinkled','proved']]]
  },
  {
    slug:'salt-at-the-quay', title:'Salt at the Quay', bpm:108, meter:'2/4', mode:'E Dorian', duration:37.778,
    energy:3, intensity:2, tension:1, valence:4, tempo:'upbeat',
    genre:'medieval-inspired dockside work folk', instruments:['nylon-string guitar','wooden recorder','darbuka'],
    timbre:['brisk low plucks','nimble woodwind','restrained dry drum accents','acoustic','no vocals'], sampleCredits:[guitarCredit,recorderCredit,percussionCredit],
    texture:'Brisk duple-meter work rhythm with short interlocking recorder and string phrases',
    moods:['adventure','joyful','peaceful'], scenes:['unloading merchant cargo','loading a ship at dock','working on the quayside'],
    settings:['harbour quay','merchant docks','port warehouse'], timeOfDay:['morning','day','afternoon'],
    styleTags:['nautical','work rhythm','rustic','busy','buoyant','folk'], avoid:['storm','battle','chase','grief','horror'],
    currentSceneOnly:true,
    scenePhrases:['unloaded the merchant cargo','carried barrels onto the quay','loaded sacks aboard the ship'],
    sceneSignals:[[['dock','docks','quay','harbour','harbor','wharf'],['cargo','barrels','crates','sacks','bales'],['unloaded','loaded','hauled','carried','hoisted','stacked','lifted']]]
  },
  {
    slug:'the-bridal-garland', title:'The Bridal Garland', bpm:64, beatUnit:'half note', meter:'3/2', mode:'D Ionian', duration:39.375,
    energy:1, intensity:2, tension:1, valence:5, tempo:'slow',
    genre:'medieval-inspired romantic ceremonial chamber folk', instruments:['bowed cello section','concert harp','ocarina'],
    timbre:['warm low bowed tones','ringing harp','tender hollow wind','acoustic','no percussion','no vocals'], sampleCredits:[celloCredit,harpCredit,ocarinaCredit],
    texture:'Broad triple-meter blessing with rising wind phrases, sustained cello and quiet harp accompaniment',
    moods:['romantic','peaceful','joyful'], scenes:['wedding ceremony','marriage blessing','exchanging wedding vows'],
    settings:['wedding chapel','bridal procession','marriage altar'], timeOfDay:['morning','day','evening'],
    styleTags:['tender','ceremonial','hopeful','graceful','intimate','chamber'], avoid:['battle','horror','chase','funeral','siege'],
    currentSceneOnly:true,
    scenePhrases:['exchanged their wedding vows','the bride and groom exchanged rings','blessed their marriage at the altar'],
    sceneSignals:[[['bride','groom','newlyweds','bridal'],['wedding','marriage','vows','rings','altar'],['married','exchanged','blessed','kissed','promised','joined','placed']]]
  },
  {
    slug:'the-locked-stair', title:'The Locked Stair', bpm:168, beatUnit:'eighth note (84 quarter-note equivalent)', meter:'7/8', mode:'B Phrygian-inflected', duration:40,
    energy:3, intensity:3, tension:4, valence:2, tempo:'moderate',
    genre:'medieval-inspired stealth suspense chamber folk', instruments:['bowed cello section','nylon-string guitar','ocarina'],
    timbre:['dark bowed pedals','muted plucked accents','narrow hollow wind','acoustic','no percussion','no vocals'], sampleCredits:[celloCredit,guitarCredit,ocarinaCredit],
    texture:'Asymmetric seven-eighth pulse under low sustained tones and uneasy short wind gestures',
    moods:['tense','dark','mysterious'], scenes:['escaping imprisonment','breaking out of a prison cell','sneaking past jailers'],
    settings:['prison corridor','locked dungeon cell','jail stairwell'], timeOfDay:['night','evening'],
    styleTags:['stealth','suspense','brooding','asymmetric meter','restrained','urgent'], avoid:['celebration','romance','rest','comedy'],
    currentSceneOnly:true,
    scenePhrases:['slipped out of the prison cell','escaped through the dungeon corridor','crept past the jailer'],
    sceneSignals:[[['prison','dungeon','jail','jailer','gaoler'],['cell','bars','keys','lock','shackles'],['escaped','slipped','crept','unlocked','released','picked','sneaked']]]
  },
  {
    slug:'above-the-cloudline', title:'Above the Cloudline', bpm:72, beatUnit:'dotted quarter', meter:'6/8', mode:'C Lydian-inflected', duration:40,
    energy:2, intensity:2, tension:2, valence:5, tempo:'moderate',
    genre:'medieval-inspired fantasy aerial chamber adventure', instruments:['bowed cello section','concert harp','wooden recorder'],
    timbre:['light rippling harp','ascending woodwind','soft low strings','acoustic','no percussion','no vocals'], sampleCredits:[celloCredit,harpCredit,recorderCredit],
    texture:'Compound-meter rising phrases and airy harp ripples over a spacious bowed foundation',
    moods:['magical','adventure','epic'], scenes:['riding a flying creature','magical flight','soaring above the clouds'],
    settings:['open sky','cloudline','dragon flight'], timeOfDay:['dawn','day','evening'],
    styleTags:['aerial','wonder','expansive','fantastical','buoyant','soaring'], avoid:['horror','grief','battle','storm','tavern'],
    currentSceneOnly:true,
    scenePhrases:['soared above the clouds','flew on the back of a dragon','rode the griffin into the sky'],
    sceneSignals:[[['dragon','griffin','wyvern','pegasus'],['wings','saddle','sky','clouds','air'],['soared','flew','glided','banked','climbed','ascended','swooped']]]
  }
,
  {
    "slug": "gate-at-the-first-bell",
    "title": "Gate at the First Bell",
    "bpm": 72,
    "meter": "3/4",
    "energy": 2,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "mode": "D Ionian",
    "duration": 60.0,
    "genre": "medieval-inspired tender departure folk",
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp",
      "bowed cello section"
    ],
    "timbre": [
      "breathy wooden wind",
      "warm finger-plucked strings",
      "clear natural-decay plucks",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "muted ascending four-note salute, tender receding answer; A: close guitar and recorder; B: bowed pedal underneath the harp as the line rises; A′: recorder returns more spaciously with altered cadential answers",
    "moods": [
      "adventure",
      "peaceful",
      "sad"
    ],
    "scenes": [
      "setting out from home",
      "farewell before a journey",
      "first departure from familiar village"
    ],
    "settings": [
      "home threshold",
      "village gate",
      "family cottage",
      "road out of town"
    ],
    "timeOfDay": [
      "dawn",
      "morning"
    ],
    "styleTags": [
      "bittersweet",
      "hopeful",
      "intimate",
      "pastoral",
      "unhurried",
      "folk"
    ],
    "avoid": [
      "battle",
      "chase",
      "siege",
      "funeral",
      "market brawl",
      "wedding ceremony"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "left the village for the first time",
      "tied the pack before leaving home",
      "said farewell at the cottage door",
      "set out from the family farm"
    ],
    "sceneSignals": [
      [
        [
          "home",
          "mother",
          "father",
          "family",
          "childhood village",
          "cottage"
        ],
        [
          "pack",
          "satchel",
          "farewell",
          "goodbye",
          "bundle",
          "threshold"
        ],
        [
          "left",
          "departed",
          "set out",
          "walked away",
          "kissed goodbye",
          "said goodbye",
          "said farewell"
        ]
      ]
    ],
    "sceneFamily": "departure and farewells",
    "narrativeFunctions": [
      "threshold crossing",
      "decision to leave",
      "farewell",
      "quiet optimism",
      "beginning a new journey"
    ],
    "emotionalArc": "affectionate hesitation → sense of possibility → quiet resolve",
    "arrangement": "A: close guitar and recorder; B: bowed pedal underneath the harp as the line rises; A′: recorder returns more spaciously with altered cadential answers",
    "movement": "unhurried departure; soft walking pulse",
    "environmentTags": [
      "domestic threshold",
      "early daylight",
      "rural village",
      "open road"
    ],
    "matchExamples": [
      "His mother waved from the cottage while he adjusted his satchel and set out into the morning.",
      "She said goodbye to her family, lifted the pack from the threshold and left the farm."
    ],
    "nonMatchExamples": [
      "He remembered saying farewell at the cottage door years ago. He returned to his book.",
      "She imagined leaving the village for the first time. The quiet room was unchanged."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit, celloCredit]
  },
  {
    "slug": "paths-between-the-alders",
    "title": "Paths between the Alders",
    "bpm": 90,
    "meter": "4/4",
    "energy": 2,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "mode": "G Dorian",
    "duration": 64.0,
    "genre": "medieval-inspired gentle woodland pastoral",
    "instruments": [
      "ocarina",
      "concert harp",
      "wooden recorder",
      "bowed cello section"
    ],
    "timbre": [
      "hollow airy wind",
      "clear natural-decay plucks",
      "breathy wooden wind",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "curving Dorian fifth then stepwise lower answering phrase; A: spaced harp droplets and hollow wind; B: recorder responses over softly bowed roots; A′: alternating harp and flute colors, softened last cadence",
    "moods": [
      "peaceful",
      "adventure",
      "magical"
    ],
    "scenes": [
      "quiet woodland ramble",
      "walking beneath forest canopy",
      "following a wooded footpath",
      "passing through tranquil woodland"
    ],
    "settings": [
      "alder grove",
      "woodland canopy",
      "quiet forest path",
      "sunlit glade"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "leafy",
      "woodland",
      "gentle",
      "breathy",
      "verdant",
      "pastoral",
      "unhurried"
    ],
    "avoid": [
      "tracking game",
      "hunting",
      "battle",
      "chase",
      "ambush",
      "horror",
      "forest fire"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "wandered beneath the leafy canopy",
      "followed the mossy woodland path",
      "walked between the tall alder trees",
      "passed through a sunlit forest glade"
    ],
    "sceneSignals": [
      [
        [
          "forest",
          "woods",
          "woodland",
          "alders",
          "trees",
          "grove"
        ],
        [
          "canopy",
          "moss",
          "ferns",
          "leaves",
          "glade",
          "dappled",
          "birdsong"
        ],
        [
          "walked",
          "wandered",
          "strolled",
          "followed",
          "passed",
          "threaded"
        ]
      ]
    ],
    "sceneFamily": "woodland traversal",
    "narrativeFunctions": [
      "quiet passage",
      "pastoral scenery",
      "restful travel",
      "natural discovery"
    ],
    "emotionalArc": "curiosity → gentle immersion → restful clarity",
    "arrangement": "A: spaced harp droplets and hollow wind; B: recorder responses over softly bowed roots; A′: alternating harp and flute colors, softened last cadence",
    "movement": "slow steady footfall; occasional breaths",
    "environmentTags": [
      "woodland",
      "moss",
      "leaves",
      "filtered sun",
      "birdsong"
    ],
    "matchExamples": [
      "They wandered among the trees, where ferns lined the trail and patches of sun warmed the moss.",
      "She walked through the woodland as birdsong drifted through the canopy."
    ],
    "nonMatchExamples": [
      "He recalled how they wandered beneath the leafy canopy years earlier. He returned to his book.",
      "She imagined walking between the tall alder trees. She remained at the desk."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, harpCredit, recorderCredit, celloCredit]
  },
  {
    "slug": "stones-along-the-mile",
    "title": "Stones along the Mile",
    "bpm": 48,
    "meter": "6/8",
    "energy": 3,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "beatUnit": "dotted quarter",
    "mode": "A Mixolydian",
    "duration": 60.0,
    "genre": "medieval-inspired rolling road folk",
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp",
      "darbuka"
    ],
    "timbre": [
      "breathy wooden wind",
      "warm finger-plucked strings",
      "clear natural-decay plucks",
      "dry hand-drum taps",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals"
    ],
    "texture": "springing dotted-beat steps and open fifth cadences; A: guitar with dry offbeat taps and recorder; B: harp replaces some guitar arpeggios and drum is withdrawn; A′: restrained pulse returns, two-bar recorder variants",
    "moods": [
      "adventure",
      "peaceful",
      "joyful"
    ],
    "scenes": [
      "long foot journey",
      "steady walking on rural highway",
      "marching on a country track",
      "covering distance on foot"
    ],
    "settings": [
      "old paved road",
      "mile marker",
      "dusty highway",
      "country track"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "wandering",
      "walking rhythm",
      "open",
      "earthy",
      "lilting",
      "journey",
      "steady"
    ],
    "avoid": [
      "horseback gallop",
      "battle",
      "chase",
      "festival",
      "funeral",
      "river crossing"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "walked mile after mile",
      "passed another stone mile marker",
      "trudged along the old highway",
      "continued on foot along the road"
    ],
    "sceneSignals": [
      [
        [
          "road",
          "highway",
          "track",
          "causeway"
        ],
        [
          "miles",
          "milestone",
          "mile marker",
          "league",
          "footsteps",
          "boots",
          "feet",
          "on foot"
        ],
        [
          "walked",
          "trudged",
          "continued",
          "trekked",
          "followed",
          "passed",
          "covered"
        ]
      ]
    ],
    "sceneFamily": "extended overland journey",
    "narrativeFunctions": [
      "distance covered",
      "journey montage",
      "companionship",
      "transition between places"
    ],
    "emotionalArc": "steady patience → renewed rhythm → calm progress",
    "arrangement": "A: guitar with dry offbeat taps and recorder; B: harp replaces some guitar arpeggios and drum is withdrawn; A′: restrained pulse returns, two-bar recorder variants",
    "movement": "rolling compound meter; steady walking",
    "environmentTags": [
      "open road",
      "rural highway",
      "stone markers",
      "distant countryside"
    ],
    "matchExamples": [
      "They trudged along the road until they had covered several miles, boots dusty from the journey.",
      "The old highway stretched ahead; he passed a milestone and continued on foot."
    ],
    "nonMatchExamples": [
      "She remembered how they walked mile after mile. She returned to her book.",
      "He imagined passing another stone mile marker in spring. The library was still."
    ],
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit, percussionCredit]
  },
  {
    "slug": "the-heatherline",
    "title": "The Heatherline",
    "bpm": 108,
    "meter": "5/4",
    "energy": 3,
    "intensity": 3,
    "tension": 2,
    "valence": 3,
    "tempo": "moderate",
    "mode": "B Aeolian",
    "duration": 66.667,
    "genre": "medieval-inspired upland climbing chamber folk",
    "instruments": [
      "ocarina",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "timbre": [
      "hollow airy wind",
      "clear natural-decay plucks",
      "warm finger-plucked strings",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "climbing minor thirds, descending narrow-step recovery; A: harp five-beat tread with ocarina; B: cello and guitar support a higher climbing line; A′: more spare harp and ocarina cadence",
    "moods": [
      "adventure",
      "mysterious",
      "peaceful"
    ],
    "scenes": [
      "climbing a rocky hill",
      "ascending a steep mountain slope",
      "reaching a grassy ridge",
      "summer mountain ascent"
    ],
    "settings": [
      "heather ridge",
      "rocky scree",
      "highland slope",
      "upland trail"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "alpine",
      "upland",
      "expansive",
      "precarious",
      "rooted",
      "irregular meter",
      "cello"
    ],
    "avoid": [
      "snowstorm",
      "snowdrift",
      "blizzard",
      "battle",
      "chase",
      "horror",
      "funeral"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "scrambled up the stony slope",
      "climbed above the heatherline",
      "reached the rocky crest of the hill",
      "ascended the sunlit mountain trail"
    ],
    "sceneSignals": [
      [
        [
          "slope",
          "mountain",
          "hill",
          "ridge",
          "crest",
          "summit"
        ],
        [
          "heather",
          "scree",
          "rocks",
          "stones",
          "grass",
          "rocky",
          "steep",
          "boulders",
          "sunlit"
        ],
        [
          "climbed",
          "scrambled",
          "ascended",
          "clambered",
          "reached",
          "scaled"
        ]
      ]
    ],
    "sceneFamily": "upland exploration",
    "narrativeFunctions": [
      "ascent",
      "physical effort",
      "arrival at viewpoint",
      "anticipation of discovery"
    ],
    "emotionalArc": "measured effort → expansive summit yearning → settled footing",
    "arrangement": "A: harp five-beat tread with ocarina; B: cello and guitar support a higher climbing line; A′: more spare harp and ocarina cadence",
    "movement": "asymmetric five-beat ascent, open descending recovery",
    "environmentTags": [
      "heatherland",
      "rocky slopes",
      "hilltops",
      "wind",
      "summer mountain"
    ],
    "matchExamples": [
      "He scrambled up the ridge, gripping boulders as the steep slope gave way to heather.",
      "The companions ascended the mountain where grass and scree met below the crest."
    ],
    "nonMatchExamples": [
      "He recalled how they scrambled up the stony slope long ago. He stayed by the candle.",
      "She imagined climbing above the heatherline. She turned a page quietly."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "the-caravan-bell",
    "title": "The Caravan Bell",
    "bpm": 156,
    "meter": "7/8",
    "energy": 3,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "beatUnit": "eighth note (78 quarter-note equivalent)",
    "mode": "E Dorian",
    "duration": 64.615,
    "genre": "medieval-inspired wagon caravan work-and-travel folk",
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp",
      "tambourine",
      "darbuka"
    ],
    "timbre": [
      "breathy wooden wind",
      "warm finger-plucked strings",
      "clear natural-decay plucks",
      "delicate jingles",
      "dry hand-drum taps",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals"
    ],
    "texture": "2+2+3 alternating note cells with a descending refrain; A: alternating guitar bass and recorder with occasional jingles; B: harp line and asymmetrical quiet guitar; A′: recorder returns and the tambourine drops away at cadence",
    "moods": [
      "adventure",
      "joyful",
      "peaceful"
    ],
    "scenes": [
      "merchant wagon travel",
      "convoy crossing the countryside",
      "travelling beside loaded carts",
      "caravan progressing along the road"
    ],
    "settings": [
      "wagon trail",
      "trade route",
      "merchant caravan",
      "cart road"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "merchant route",
      "travelling troupe",
      "wheel rhythm",
      "buoyant",
      "rustic",
      "asymmetric meter",
      "jingle"
    ],
    "avoid": [
      "mounted duel",
      "battle",
      "bandit ambush",
      "chase",
      "wharf loading",
      "market trading"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "the loaded wagons rolled onward",
      "followed the merchant caravan down the road",
      "the cart wheels creaked along the trail",
      "the oxen pulled the wagons onward"
    ],
    "sceneSignals": [
      [
        [
          "wagon",
          "wagons",
          "cart",
          "carts",
          "caravan",
          "convoy"
        ],
        [
          "wheels",
          "axle",
          "oxen",
          "mules",
          "merchant",
          "goods",
          "load",
          "loaded"
        ],
        [
          "rolled",
          "pulled",
          "trundled",
          "travelled",
          "traveled",
          "followed",
          "rumbled",
          "creaked"
        ]
      ]
    ],
    "sceneFamily": "caravan travel",
    "narrativeFunctions": [
      "convoy movement",
      "trade-route journey",
      "shared travel",
      "rhythmic work in motion"
    ],
    "emotionalArc": "purposeful motion → warm social energy → quiet rolling return",
    "arrangement": "A: alternating guitar bass and recorder with occasional jingles; B: harp line and asymmetrical quiet guitar; A′: recorder returns and the tambourine drops away at cadence",
    "movement": "7/8 wheel-like grouping 2+2+3",
    "environmentTags": [
      "wagon trail",
      "road dust",
      "goods",
      "cart wheels",
      "mule bells"
    ],
    "matchExamples": [
      "Loaded carts trundled slowly onward, their wheels cutting fresh tracks as the merchants followed.",
      "Oxen pulled the wagons up the road; an axle creaked beneath the load."
    ],
    "nonMatchExamples": [
      "She recalled when the loaded wagons rolled onward. She returned to her book.",
      "He imagined following the merchant caravan down the road. The desk was quiet."
    ],
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit, percussionCredit]
  },
  {
    "slug": "through-the-shallow-ford",
    "title": "Through the Shallow Ford",
    "bpm": 68,
    "meter": "3/4",
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 4,
    "tempo": "slow",
    "mode": "C Lydian",
    "duration": 63.529,
    "genre": "medieval-inspired waterside crossing chamber pastoral",
    "instruments": [
      "ocarina",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "timbre": [
      "hollow airy wind",
      "clear natural-decay plucks",
      "warm finger-plucked strings",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "raised-fourth shimmer, gentle suspended descent; A: harp and soft ocarina; B: bowed bass and offbeat guitar articulate a broader arc; A′: thinner harp with a changed high contour and soft landing",
    "moods": [
      "adventure",
      "peaceful",
      "magical"
    ],
    "scenes": [
      "wading a shallow river",
      "crossing on stepping stones",
      "fording a stream on foot",
      "wading across a ford"
    ],
    "settings": [
      "shallow ford",
      "river shallows",
      "stepping stones",
      "stony river crossing"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "flowing",
      "shimmering",
      "water",
      "gentle suspense",
      "pastoral",
      "lydian",
      "harp"
    ],
    "avoid": [
      "boat voyage",
      "ferry",
      "rowing",
      "shipwreck",
      "drowning",
      "battle",
      "chase",
      "storm"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "waded across the shallow ford",
      "picked their way over the stepping stones",
      "crossed the river on foot",
      "stepped from stone to stone through the water"
    ],
    "sceneSignals": [
      [
        [
          "stream",
          "river",
          "brook",
          "ford",
          "water"
        ],
        [
          "shallows",
          "shallow",
          "ankles",
          "knee deep",
          "stones",
          "stepping stones",
          "boots",
          "barefoot"
        ],
        [
          "waded",
          "stepped",
          "forded",
          "crossed",
          "picked their way",
          "splashed"
        ]
      ]
    ],
    "sceneFamily": "river crossing on foot",
    "narrativeFunctions": [
      "obstacle traversal",
      "careful movement",
      "transition",
      "water scenery"
    ],
    "emotionalArc": "small uncertainty → brighter crossing → relief",
    "arrangement": "A: harp and soft ocarina; B: bowed bass and offbeat guitar articulate a broader arc; A′: thinner harp with a changed high contour and soft landing",
    "movement": "lilting careful steps; flowing harp arpeggios",
    "environmentTags": [
      "shallow water",
      "riverbed stones",
      "running stream",
      "wet banks"
    ],
    "matchExamples": [
      "He waded into the brook, feeling for stones beneath the water before taking another step.",
      "She crossed the river with water round her ankles, picking her way through the shallows."
    ],
    "nonMatchExamples": [
      "She remembered how they waded across the shallow ford. She returned to her book.",
      "He imagined crossing the river on foot. The room was still."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "the-city-opens",
    "title": "The City Opens",
    "bpm": 98,
    "meter": "4/4",
    "energy": 3,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "upbeat",
    "mode": "F Mixolydian",
    "duration": 58.776,
    "genre": "medieval-inspired hopeful urban-arrival folk",
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp",
      "darbuka"
    ],
    "timbre": [
      "breathy wooden wind",
      "warm finger-plucked strings",
      "clear natural-decay plucks",
      "quiet hand-drum pulse",
      "dry hand-drum taps",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals"
    ],
    "texture": "bright offset fanfare exchanged in brief answering notes; A: open guitar pulse and buoyant recorder; B: contrasting descending harp replies, drums ease; A′: lightly fuller strings return with a gentler finish",
    "moods": [
      "joyful",
      "adventure",
      "peaceful"
    ],
    "scenes": [
      "arriving in a strange city",
      "entering a town through its gate",
      "reaching an urban destination",
      "first approach to city walls"
    ],
    "settings": [
      "city gate",
      "town entrance",
      "walled city",
      "urban threshold",
      "gatehouse entry"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "welcoming",
      "urban",
      "upbeat",
      "open",
      "purposeful",
      "arrival",
      "bright wind"
    ],
    "avoid": [
      "siege",
      "gate battle",
      "siege engines",
      "prison",
      "escape",
      "chase",
      "market festival",
      "war"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "passed beneath the arch into the city",
      "reached the city gates at last",
      "entered the walled town through its gate",
      "walked into the bustling city streets"
    ],
    "sceneSignals": [
      [
        [
          "city",
          "town",
          "capital",
          "burgh"
        ],
        [
          "gate",
          "gatehouse",
          "city walls",
          "town walls",
          "arch",
          "streets"
        ],
        [
          "entered",
          "arrived",
          "reached",
          "approached",
          "passed beneath",
          "walked into",
          "stepped inside"
        ]
      ]
    ],
    "sceneFamily": "settlement arrival",
    "narrativeFunctions": [
      "journey destination",
      "new environment",
      "safe arrival",
      "urban discovery",
      "first impression"
    ],
    "emotionalArc": "anticipation → bright arrival → warm repose",
    "arrangement": "A: open guitar pulse and buoyant recorder; B: contrasting descending harp replies, drums ease; A′: lightly fuller strings return with a gentler finish",
    "movement": "buoyant stride and clear closing pulse",
    "environmentTags": [
      "urban threshold",
      "town walls",
      "stone arch",
      "cobblestones",
      "new streets"
    ],
    "matchExamples": [
      "They reached the capital at last and passed beneath the gate into its narrow streets.",
      "She entered the town through the gatehouse, suddenly surrounded by unfamiliar buildings."
    ],
    "nonMatchExamples": [
      "He remembered when they reached the city gates at last. He returned to the book.",
      "She imagined entering the walled town through its gate. The room remained quiet."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit, percussionCredit]
  },
  {
    "slug": "amber-horizon",
    "title": "Amber Horizon",
    "bpm": 88,
    "meter": "4/4",
    "energy": 2,
    "intensity": 2,
    "tension": 3,
    "valence": 3,
    "tempo": "moderate",
    "mode": "E Phrygian",
    "duration": 65.455,
    "genre": "medieval-inspired drylands modal travel chamber music",
    "instruments": [
      "ocarina",
      "nylon-string guitar",
      "concert harp",
      "bowed cello section",
      "darbuka"
    ],
    "timbre": [
      "hollow airy wind",
      "warm finger-plucked strings",
      "clear natural-decay plucks",
      "soft sustained bow",
      "quiet hand-drum pulse",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals"
    ],
    "texture": "close Phrygian semitone and wider separated fall; A: sparse guitar and low hollow wind with isolated drum; B: cello pedal gives a darker depth, harp notes trace a distant ridge; A′: quieter plucked response, drum returns only on accented bars",
    "moods": [
      "adventure",
      "mysterious",
      "tense"
    ],
    "scenes": [
      "crossing arid wilderness",
      "walking through desert dunes",
      "travelling towards distant oasis",
      "enduring a dry wasteland journey"
    ],
    "settings": [
      "sand dunes",
      "arid plateau",
      "barren desert trail",
      "dusty wasteland"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "dry",
      "remote",
      "sunbaked",
      "sparse",
      "wandering",
      "phrygian",
      "desert",
      "hollow"
    ],
    "avoid": [
      "ocean",
      "shoreline",
      "snow",
      "blizzard",
      "battle",
      "festival",
      "funeral",
      "tavern"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "crossed the endless sand dunes",
      "trudged across the thirsty desert",
      "pressed onward toward the oasis",
      "walked over the sunbaked wasteland"
    ],
    "sceneSignals": [
      [
        [
          "desert",
          "dunes",
          "wasteland",
          "arid",
          "sand"
        ],
        [
          "heat",
          "sun",
          "thirst",
          "dry",
          "oasis",
          "sunbaked",
          "dust",
          "parched"
        ],
        [
          "walked",
          "trudged",
          "crossed",
          "travelled",
          "traveled",
          "pressed",
          "trekked",
          "continued"
        ]
      ]
    ],
    "sceneFamily": "arid wilderness passage",
    "narrativeFunctions": [
      "environmental hardship",
      "long distance",
      "isolation",
      "hope of destination"
    ],
    "emotionalArc": "exposed loneliness → measured resilience → distant hope",
    "arrangement": "A: sparse guitar and low hollow wind with isolated drum; B: cello pedal gives a darker depth, harp notes trace a distant ridge; A′: quieter plucked response, drum returns only on accented bars",
    "movement": "spare footsteps and wide spaces",
    "environmentTags": [
      "desert sand",
      "heat",
      "dust",
      "dry plateau",
      "distant oasis"
    ],
    "matchExamples": [
      "They trudged between the dunes in the heat, sharing what little water remained as they crossed the desert.",
      "The travellers pressed onward through the arid wasteland, hoping for an oasis beyond the sand."
    ],
    "nonMatchExamples": [
      "He remembered how they crossed the endless sand dunes. He returned to his book.",
      "She imagined walking over the sunbaked wasteland. The library was quiet."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, guitarCredit, harpCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "the-grass-sea",
    "title": "The Grass Sea",
    "bpm": 48,
    "meter": "6/8",
    "energy": 2,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "moderate",
    "beatUnit": "dotted quarter",
    "mode": "G Ionian",
    "duration": 60.0,
    "genre": "medieval-inspired expansive open-plains pastoral",
    "instruments": [
      "ocarina",
      "concert harp",
      "wooden recorder",
      "bowed cello section"
    ],
    "timbre": [
      "hollow airy wind",
      "clear natural-decay plucks",
      "breathy wooden wind",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "broad rising fourths and slowly closing bright arcs; A: expansive harp intervals with ocarina; B: alternating recorder and cello create distant perspective; A′: airy returning line with changed treble landing",
    "moods": [
      "peaceful",
      "adventure",
      "magical"
    ],
    "scenes": [
      "crossing a broad grass plain",
      "looking across open grassland",
      "peaceful exploration of open steppe",
      "passing through wild prairie"
    ],
    "settings": [
      "open grassland",
      "vast plain",
      "steppe horizon",
      "wild meadowland"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "airy",
      "vast",
      "open horizon",
      "optimistic",
      "lilting",
      "pastoral",
      "windward",
      "wide"
    ],
    "avoid": [
      "horseback gallop",
      "hunting",
      "battle",
      "pursuit",
      "desert",
      "snowstorm",
      "cave"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "crossed the endless grasslands",
      "walked through waist high grasses",
      "gazed over the wide open plain",
      "followed the wind across the steppe"
    ],
    "sceneSignals": [
      [
        [
          "grassland",
          "grasslands",
          "plain",
          "plains",
          "steppe",
          "prairie",
          "grasses"
        ],
        [
          "horizon",
          "wind",
          "wide",
          "expanse",
          "open",
          "waist high",
          "endless"
        ],
        [
          "walked",
          "crossed",
          "gazed",
          "followed",
          "wandered",
          "looked",
          "travelled"
        ]
      ]
    ],
    "sceneFamily": "open landscape exploration",
    "narrativeFunctions": [
      "scenic pause",
      "worldscale reveal",
      "peaceful travel",
      "freedom",
      "openness"
    ],
    "emotionalArc": "calm expanse → quiet wonder → comfortable openness",
    "arrangement": "A: expansive harp intervals with ocarina; B: alternating recorder and cello create distant perspective; A′: airy returning line with changed treble landing",
    "movement": "slow compound meter; gently widening phrases",
    "environmentTags": [
      "grass",
      "open plain",
      "wind",
      "distant sky",
      "wide horizon"
    ],
    "matchExamples": [
      "She gazed over the plains where the wind bent the grasses, the horizon broad and clear.",
      "They crossed the open steppe in gentle morning sunshine, following the distant line of the horizon."
    ],
    "nonMatchExamples": [
      "He remembered when they crossed the endless grasslands. He returned to his book.",
      "She imagined gazing over the wide open plain. She turned the page."
    ],
    "sampleCredits": [ocarinaCredit, harpCredit, recorderCredit, celloCredit]
  },
  {
    "slug": "ivy-on-the-waystone",
    "title": "Ivy on the Waystone",
    "bpm": 80,
    "meter": "4/4",
    "energy": 2,
    "intensity": 3,
    "tension": 3,
    "valence": 3,
    "tempo": "moderate",
    "mode": "A Aeolian",
    "duration": 72.0,
    "genre": "medieval-inspired atmospheric outdoor ruins chamber folk",
    "instruments": [
      "wooden recorder",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "timbre": [
      "breathy wooden wind",
      "clear natural-decay plucks",
      "warm finger-plucked strings",
      "soft sustained bow",
      "humanized timing",
      "natural note decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "fragmented rising third and hesitant falling seventh answer; A: harp notes among recorder rests; B: guitar and bowed root reveal a new melodic arc; A′: the original phrase is fragmented and the texture recedes",
    "moods": [
      "mysterious",
      "adventure",
      "magical"
    ],
    "scenes": [
      "discovering weathered ruins outdoors",
      "exploring forgotten stone structures",
      "investigating an ancient roadside monument",
      "examining lost stonework"
    ],
    "settings": [
      "ivy covered ruins",
      "weathered waystone",
      "overgrown stone arch",
      "forgotten roadside monument"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "ancient",
      "weathered",
      "curious",
      "mysterious",
      "restrained",
      "open air",
      "stone",
      "woodwind"
    ],
    "avoid": [
      "crypt",
      "catacomb",
      "underground",
      "glowing cavern",
      "battle",
      "horror",
      "chase",
      "funeral",
      "village aftermath"
    ],
    "currentSceneOnly": true,
    "scenePhrases": [
      "brushed the ivy from the weathered waystone",
      "discovered an overgrown stone arch",
      "examined the ruined stonework by the path",
      "traced the worn carvings on the old monument"
    ],
    "sceneSignals": [
      [
        [
          "ruins",
          "ruined arch",
          "monument",
          "waystone",
          "stonework",
          "carvings"
        ],
        [
          "ivy",
          "overgrown",
          "weathered",
          "moss",
          "ancient",
          "worn",
          "lichen"
        ],
        [
          "discovered",
          "examined",
          "explored",
          "brushed",
          "traced",
          "studied",
          "approached"
        ]
      ]
    ],
    "sceneFamily": "outdoor ancient discovery",
    "narrativeFunctions": [
      "world lore",
      "investigation",
      "new discovery",
      "ambiguous clue",
      "quiet curiosity"
    ],
    "emotionalArc": "uncertain fragments → unveiling → lingering wonder",
    "arrangement": "A: harp notes among recorder rests; B: guitar and bowed root reveal a new melodic arc; A′: the original phrase is fragmented and the texture recedes",
    "movement": "slow intermittent exploratory pace",
    "environmentTags": [
      "ivy",
      "ancient stone",
      "lichen",
      "open air",
      "forgotten path"
    ],
    "matchExamples": [
      "They discovered ruins covered in ivy and examined the weathered stonework beside the path.",
      "She brushed moss from the ancient monument and traced its worn carvings with one finger."
    ],
    "nonMatchExamples": [
      "He recalled how they discovered an overgrown stone arch. He returned to the book.",
      "She imagined brushing ivy from the weathered waystone. The library remained quiet."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "by-the-clay-cups",
    "title": "By the Clay Cups",
    "bpm": 76,
    "meter": "4/4",
    "mode": "C Mixolydian",
    "duration": 63.158,
    "genre": "medieval-inspired conversational chamber folk",
    "instruments": [
      "nylon-string guitar",
      "concert harp",
      "bowed cello section"
    ],
    "timbre": [
      "warm fingertip plucks",
      "soft ringing string decay",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Gentle guitar answering phrases and harp countermelody over a low warm cello voice; B section adds quicker questions; reprise thins the strings.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 1,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "moods": [
      "peaceful",
      "joyful",
      "romantic"
    ],
    "scenes": [
      "easy exchange of news",
      "ordinary conversation between companions",
      "casual back-and-forth",
      "friendly questions and answers",
      "catching up with an acquaintance"
    ],
    "settings": [
      "informal sitting room",
      "small village dwelling",
      "seating near a window",
      "quiet meeting corner"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "warm",
      "conversational",
      "unhurried",
      "intimate",
      "folk chamber",
      "easygoing",
      "subtle counterpoint"
    ],
    "avoid": [
      "argument",
      "accusation",
      "grief",
      "battle",
      "pursuit",
      "screaming",
      "ritual",
      "magical demonstration"
    ],
    "scenePhrases": [
      "exchanged a few pleasant words",
      "chatted about the affairs of the day",
      "traded news of their families",
      "talked awhile of ordinary matters"
    ],
    "sceneSignals": [
      [
        [
          "chatted",
          "talked awhile",
          "made conversation",
          "spoke casually",
          "caught up",
          "exchanged a few words"
        ],
        [
          "news",
          "questions",
          "replies",
          "conversation",
          "affairs",
          "families",
          "weather"
        ],
        [
          "smiled",
          "nodded",
          "comfortable",
          "pleasantly",
          "at ease",
          "companion",
          "friendly",
          "nodding"
        ]
      ]
    ],
    "sceneFamily": [
      "social",
      "dialogue",
      "casual conversation"
    ],
    "narrativeFunctions": [
      "low-stakes exposition",
      "quiet character development",
      "companionable respite"
    ],
    "emotionalArc": "ease → mild curiosity → easy agreement",
    "arrangement": "Gentle guitar answering phrases and harp countermelody over a low warm cello voice; B section adds quicker questions; reprise thins the strings.",
    "movement": "unhurried swaying pulse with conversational gaps",
    "environmentTags": [
      "interior",
      "small group",
      "seated",
      "social",
      "everyday life"
    ],
    "matchExamples": [
      "The two neighbors chatted about the news from their families, nodding in easy agreement.",
      "The companion made conversation about the weather and asked a few friendly questions; they smiled at the replies."
    ],
    "nonMatchExamples": [
      "He remembered how they had exchanged a few pleasant words the day before. Now he was alone.",
      "She imagined how they might trade news of their families, then turned back to her book."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, harpCredit, celloCredit]
  },
  {
    "slug": "ink-beside-the-window",
    "title": "Ink Beside the Window",
    "bpm": 62,
    "meter": "3/4",
    "mode": "D Dorian",
    "duration": 69.677,
    "genre": "medieval-inspired quiet study chamber",
    "instruments": [
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "timbre": [
      "soft ringing string decay",
      "warm fingertip plucks",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Harp figures lead a quiet guitar response over restrained cello; B introduces the upper register and longer plucks; varied reprise returns to the opening motif.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 1,
    "tension": 1,
    "valence": 3,
    "tempo": "slow",
    "moods": [
      "peaceful",
      "magical",
      "mysterious"
    ],
    "scenes": [
      "writing a letter by hand",
      "copying words into a notebook",
      "quiet correspondence",
      "studying written notes",
      "drafting a personal journal"
    ],
    "settings": [
      "writing desk",
      "inkstand and quill",
      "private worktable",
      "window-side desk"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "styleTags": [
      "attentive",
      "studious",
      "delicate",
      "patient",
      "quiet arpeggio",
      "gentle inner motion"
    ],
    "avoid": [
      "chase",
      "battle",
      "celebration",
      "performance",
      "secret dispatch",
      "royal decree",
      "fire"
    ],
    "scenePhrases": [
      "dipped the quill in ink and wrote",
      "filled a page with notes",
      "copied the words into her notebook",
      "wrote a long letter at the desk"
    ],
    "sceneSignals": [
      [
        [
          "quill",
          "inkstand",
          "inkpot",
          "pen",
          "stylus"
        ],
        [
          "letter",
          "notebook",
          "notes",
          "journal",
          "page",
          "words"
        ],
        [
          "wrote",
          "writing",
          "copied",
          "drafted",
          "scribbled",
          "filled",
          "set down"
        ]
      ]
    ],
    "sceneFamily": [
      "study",
      "private writing",
      "correspondence"
    ],
    "narrativeFunctions": [
      "concentration",
      "reflective recordkeeping",
      "preparation or exposition"
    ],
    "emotionalArc": "concentration → bright curiosity → calm",
    "arrangement": "Harp figures lead a quiet guitar response over restrained cello; B introduces the upper register and longer plucks; varied reprise returns to the opening motif.",
    "movement": "patient triple-meter lilt, isolated note decay",
    "environmentTags": [
      "indoors",
      "solitary",
      "worktable",
      "handwriting",
      "ink",
      "daylight"
    ],
    "matchExamples": [
      "She lowered her quill into the inkpot and copied the words into a fresh notebook.",
      "At the desk he took up his pen, writing notes about the day in his journal."
    ],
    "nonMatchExamples": [
      "She recalled how she had filled a page with notes years ago. She closed the notebook.",
      "If he ever had a house, he would write a long letter at the desk. For now he stared into the fire."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "a-lesson-at-the-table",
    "title": "A Lesson at the Table",
    "bpm": 80,
    "meter": "4/4",
    "mode": "E Dorian",
    "duration": 60.0,
    "genre": "medieval-inspired inquisitive plucked-and-wind folk",
    "instruments": [
      "ocarina",
      "nylon-string guitar",
      "concert harp"
    ],
    "timbre": [
      "hollow gentle wind",
      "warm fingertip plucks",
      "soft ringing string decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Broken guitar chords follow ocarina question motifs; harp bass articulates longer phrases. B shifts to broader answers then a softened reprise.",
    "currentSceneOnly": true,
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 4,
    "tempo": "moderate",
    "moods": [
      "peaceful",
      "magical",
      "adventure"
    ],
    "scenes": [
      "practical explanation to a novice",
      "teaching a pupil a skill",
      "patient instruction",
      "mentor answers a question",
      "worked example or lesson"
    ],
    "settings": [
      "apprentice schoolroom",
      "tutorial bench",
      "household lesson",
      "small instruction hall"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "inquisitive",
      "patient",
      "focused",
      "gentle",
      "curious",
      "question and answer",
      "folk trio"
    ],
    "avoid": [
      "physical combat",
      "armed training",
      "battle",
      "shouting",
      "punishment",
      "ritual",
      "magical incantation",
      "funeral"
    ],
    "scenePhrases": [
      "showed the apprentice how it was done",
      "explained the principle step by step",
      "the pupil tried the example again",
      "the tutor demonstrated the method"
    ],
    "sceneSignals": [
      [
        [
          "pupil",
          "apprentice",
          "student",
          "novice",
          "tutor",
          "mentor",
          "teacher"
        ],
        [
          "method",
          "principle",
          "example",
          "exercise",
          "lesson",
          "question",
          "instruction"
        ],
        [
          "explained",
          "demonstrated",
          "showed",
          "asked",
          "answered",
          "practiced",
          "practised",
          "corrected"
        ]
      ]
    ],
    "sceneFamily": [
      "study",
      "teaching",
      "advice"
    ],
    "narrativeFunctions": [
      "worldbuilding explanation",
      "mentor relationship",
      "learning and development"
    ],
    "emotionalArc": "questioning → experiment → understanding",
    "arrangement": "Broken guitar chords follow ocarina question motifs; harp bass articulates longer phrases. B shifts to broader answers then a softened reprise.",
    "movement": "measured four-beat questions with off-beat answers",
    "environmentTags": [
      "instruction",
      "mentor-student",
      "skill development",
      "daytime",
      "low stakes",
      "interior"
    ],
    "matchExamples": [
      "The pupil asked a question about the example, and the patient tutor corrected the way he had understood the method.",
      "A mentor demonstrated the exercise, then watched as her apprentice practiced the steps."
    ],
    "nonMatchExamples": [
      "He remembered how his teacher had explained the principle step by step. His thoughts returned to the present.",
      "He imagined the pupil trying the example again, though the classroom had long been empty."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, guitarCredit, harpCredit]
  },
  {
    "slug": "warm-bread-and-salt",
    "title": "Warm Bread and Salt",
    "bpm": 94,
    "meter": "6/8",
    "mode": "F Ionian",
    "duration": 61.277,
    "genre": "medieval-inspired domestic table folk",
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp"
    ],
    "timbre": [
      "breathy wooden wind",
      "warm fingertip plucks",
      "soft ringing string decay",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Lilting recorder, plucked guitar, and harp bass give a domestic folk pulse; B climbs into a brighter answering tune before returning quietly.",
    "currentSceneOnly": true,
    "energy": 3,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "upbeat",
    "moods": [
      "joyful",
      "peaceful",
      "romantic"
    ],
    "scenes": [
      "companions break bread",
      "friends gathering round a meal",
      "sharing food",
      "household supper",
      "relaxed meal after work"
    ],
    "settings": [
      "dining bench",
      "kitchen table",
      "cottage supper",
      "shared household dining"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "rustic",
      "companionable",
      "welcoming",
      "bright",
      "gentle compound pulse",
      "domestic",
      "acoustic"
    ],
    "avoid": [
      "starvation",
      "illness",
      "poisoning",
      "argument",
      "siege",
      "funeral",
      "brawl",
      "deserted"
    ],
    "scenePhrases": [
      "passed the bread around the table",
      "filled their bowls with stew",
      "the family sat down to supper",
      "shared the cheese and warm bread"
    ],
    "sceneSignals": [
      [
        [
          "bowl",
          "bowls",
          "bread",
          "cheese",
          "stew",
          "soup",
          "meal",
          "platters"
        ],
        [
          "table",
          "benches",
          "kitchen",
          "cottage",
          "family",
          "friends",
          "companions"
        ],
        [
          "passed",
          "served",
          "ate",
          "shared",
          "sat down",
          "tucked in",
          "spooned",
          "filled"
        ]
      ]
    ],
    "sceneFamily": [
      "social",
      "hospitality",
      "food and drink"
    ],
    "narrativeFunctions": [
      "community bonding",
      "domestic interlude",
      "relief after exertion"
    ],
    "emotionalArc": "welcome → convivial enjoyment → contentment",
    "arrangement": "Lilting recorder, plucked guitar, and harp bass give a domestic folk pulse; B climbs into a brighter answering tune before returning quietly.",
    "movement": "quick but gentle compound duple wheel",
    "environmentTags": [
      "indoors",
      "meal",
      "home",
      "shared table",
      "community",
      "day or evening"
    ],
    "matchExamples": [
      "The companions sat down together as their hostess served bowls of stew and passed a loaf of bread around.",
      "In the cottage the family ate cheese and soup at the table, sharing the food with their friends."
    ],
    "nonMatchExamples": [
      "She remembered how her family had sat down to supper together. She turned away, hungry.",
      "They might one day share the cheese and warm bread again, he thought sadly."
    ],
    "beatUnit": "dotted quarter",
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit]
  },
  {
    "slug": "the-unspoken-answer",
    "title": "The Unspoken Answer",
    "bpm": 68,
    "meter": "5/4",
    "mode": "A Aeolian",
    "duration": 61.765,
    "genre": "medieval-inspired intimate restrained chamber music",
    "instruments": [
      "bowed cello section",
      "concert harp",
      "nylon-string guitar"
    ],
    "timbre": [
      "restrained bowed resonance",
      "soft ringing string decay",
      "warm fingertip plucks",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "A cello-led five-beat melody supported by restrained harp and guitar. The B phrase stretches upward, with open rests and a gentle settling return.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 2,
    "tension": 2,
    "valence": 3,
    "tempo": "slow",
    "moods": [
      "romantic",
      "sad",
      "peaceful"
    ],
    "scenes": [
      "hesitation before confessing affection",
      "unspoken romantic feelings",
      "tender uncertainty",
      "romantic hesitation",
      "shy private proximity"
    ],
    "settings": [
      "secluded chamber",
      "quiet alcove",
      "private balcony",
      "dim corner"
    ],
    "timeOfDay": [
      "afternoon",
      "evening",
      "night"
    ],
    "styleTags": [
      "intimate",
      "tender",
      "bittersweet",
      "hesitant",
      "sustained strings",
      "asymmetry",
      "gentle"
    ],
    "avoid": [
      "explicit seduction",
      "horror",
      "battle",
      "chase",
      "wedding ceremony",
      "public declaration",
      "celebration",
      "anger"
    ],
    "scenePhrases": [
      "almost told her how he felt",
      "their hands nearly touched",
      "words of affection caught in his throat",
      "wanted to confess her feelings"
    ],
    "sceneSignals": [
      [
        [
          "blushed",
          "flushed",
          "hesitated",
          "shyly",
          "awkwardly"
        ],
        [
          "affection",
          "feelings",
          "heart",
          "touch",
          "fingers",
          "hand",
          "love",
          "kiss"
        ],
        [
          "almost",
          "wanted",
          "could not",
          "did not know",
          "uncertain",
          "dare",
          "longed"
        ]
      ]
    ],
    "sceneFamily": [
      "romance",
      "uncertainty",
      "intimate dialogue"
    ],
    "narrativeFunctions": [
      "slow-burn attachment",
      "emotional vulnerability",
      "tender hesitation"
    ],
    "emotionalArc": "quiet ache → tentative warmth → uncertain restraint",
    "arrangement": "A cello-led five-beat melody supported by restrained harp and guitar. The B phrase stretches upward, with open rests and a gentle settling return.",
    "movement": "asymmetric soft pulse with sustained expressive bow",
    "environmentTags": [
      "secluded",
      "two characters",
      "private",
      "romance",
      "hesitation",
      "close proximity"
    ],
    "matchExamples": [
      "He flushed and hesitated, wanting to speak of his affection but uncertain whether to reach for her hand.",
      "Her heart raced as his fingers brushed hers; she blushed, longed to admit her feelings, and remained silent."
    ],
    "nonMatchExamples": [
      "She remembered how their hands nearly touched. Now they were strangers.",
      "He imagined confessing his feelings years hence, then returned to his studies."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [celloCredit, harpCredit, guitarCredit]
  },
  {
    "slug": "hands-at-the-threshold",
    "title": "Hands at the Threshold",
    "bpm": 66,
    "meter": "4/4",
    "mode": "D Ionian",
    "duration": 65.455,
    "genre": "medieval-inspired conciliatory chamber folk",
    "instruments": [
      "wooden recorder",
      "concert harp",
      "bowed cello section"
    ],
    "timbre": [
      "breathy wooden wind",
      "soft ringing string decay",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Long recorder phrases drift above harp and bowed cello. B rises into more hopeful short answers, followed by a softer returning motif.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "slow",
    "moods": [
      "peaceful",
      "romantic",
      "sad"
    ],
    "scenes": [
      "two people reconcile after disagreement",
      "accepting an apology",
      "making peace with a friend",
      "forgiving someone",
      "mending hurt feelings"
    ],
    "settings": [
      "doorstep conversation",
      "quiet hallway",
      "private meeting place",
      "family room"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "styleTags": [
      "tender",
      "hopeful",
      "warm",
      "relief",
      "lyrical",
      "soft chamber",
      "resolving"
    ],
    "avoid": [
      "heated argument",
      "threats",
      "battle",
      "chase",
      "revenge",
      "public judgment",
      "wedding ceremony",
      "death"
    ],
    "scenePhrases": [
      "asked for forgiveness and was forgiven",
      "accepted her apology",
      "agreed to put their quarrel behind them",
      "made peace with his friend"
    ],
    "sceneSignals": [
      [
        [
          "apology",
          "apologized",
          "apologised",
          "sorry",
          "forgive",
          "forgiveness",
          "forgiven"
        ],
        [
          "quarrel",
          "disagreement",
          "hurt",
          "mistake",
          "friend",
          "fault",
          "words"
        ],
        [
          "accepted",
          "forgave",
          "agreed",
          "embraced",
          "relief",
          "smiled",
          "understood",
          "mended"
        ]
      ]
    ],
    "sceneFamily": [
      "dialogue",
      "relationship",
      "reconciliation"
    ],
    "narrativeFunctions": [
      "repairing a bond",
      "resolving low-level conflict",
      "release of emotional tension"
    ],
    "emotionalArc": "careful approach → mutual understanding → relieved warmth",
    "arrangement": "Long recorder phrases drift above harp and bowed cello. B rises into more hopeful short answers, followed by a softer returning motif.",
    "movement": "broad legato, steps of relief rather than excitement",
    "environmentTags": [
      "private",
      "domestic",
      "two companions",
      "forgiveness",
      "peace after conflict"
    ],
    "matchExamples": [
      "She apologized for the hurtful words. Her friend accepted the apology, then smiled in relief.",
      "He asked forgiveness for the quarrel; she understood his mistake and forgave him."
    ],
    "nonMatchExamples": [
      "He recalled how she had accepted his apology many summers ago. She was not here now.",
      "He hoped that one day they might make peace. He turned back to the cold room."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, harpCredit, celloCredit]
  },
  {
    "slug": "jest-at-the-benches",
    "title": "Jest at the Benches",
    "bpm": 112,
    "meter": "6/8",
    "mode": "G Mixolydian",
    "duration": 60.0,
    "genre": "medieval-inspired playful rustic chamber dance",
    "instruments": [
      "ocarina",
      "nylon-string guitar",
      "concert harp",
      "tambourine"
    ],
    "timbre": [
      "hollow gentle wind",
      "warm fingertip plucks",
      "soft ringing string decay",
      "quiet dry hand jingles",
      "acoustic",
      "no vocals"
    ],
    "texture": "Nimble ocarina and alternating guitar with bright harp bass and very soft tambourine taps. Contrasting B section changes grouping and reprises with a clear cadence.",
    "currentSceneOnly": true,
    "energy": 4,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "upbeat",
    "moods": [
      "joyful",
      "romantic",
      "adventure"
    ],
    "scenes": [
      "playful teasing between friends",
      "joking and witty retorts",
      "comic dialogue",
      "good-natured banter",
      "shared laughter"
    ],
    "settings": [
      "social bench seating",
      "casual group conversation",
      "shared lodging",
      "friendly gathering"
    ],
    "timeOfDay": [
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "playful",
      "quick",
      "wry",
      "sparkling",
      "nimble",
      "folk dance",
      "light hand percussion"
    ],
    "avoid": [
      "mockery turning cruel",
      "argument",
      "threats",
      "funeral",
      "grief",
      "battle",
      "horror",
      "reverence"
    ],
    "scenePhrases": [
      "answered with a witty retort",
      "teased each other good naturedly",
      "made a joke at his own expense",
      "the others laughed at her jest"
    ],
    "sceneSignals": [
      [
        [
          "jest",
          "joke",
          "teased",
          "bantered",
          "quipped",
          "retort",
          "wit",
          "wisecrack"
        ],
        [
          "friends",
          "companions",
          "others",
          "company",
          "reply",
          "answer"
        ],
        [
          "laughed",
          "grinned",
          "chuckled",
          "amused",
          "smiled",
          "guffawed"
        ]
      ]
    ],
    "sceneFamily": [
      "social",
      "comedy",
      "banter"
    ],
    "narrativeFunctions": [
      "comic relief",
      "friendly teasing",
      "group camaraderie"
    ],
    "emotionalArc": "wry opening → quick teasing replies → amused release",
    "arrangement": "Nimble ocarina and alternating guitar with bright harp bass and very soft tambourine taps. Contrasting B section changes grouping and reprises with a clear cadence.",
    "movement": "brisk compound dance with syncopated little rests",
    "environmentTags": [
      "group",
      "friendly",
      "playful",
      "ordinary conversation",
      "shared amusement",
      "low stakes"
    ],
    "matchExamples": [
      "One of the companions quipped about his boots, and the others chuckled at the witty reply.",
      "His friends teased him about his ridiculous hat; he grinned, answered with another joke, and the company laughed."
    ],
    "nonMatchExamples": [
      "They remembered how the others had laughed at her jest. Today nobody smiled.",
      "She imagined the joke her friends might have made in this room, but remained alone."
    ],
    "beatUnit": "dotted quarter",
    "sampleCredits": [ocarinaCredit, guitarCredit, harpCredit, percussionCredit]
  },
  {
    "slug": "the-lamps-burn-low",
    "title": "The Lamps Burn Low",
    "bpm": 72,
    "meter": "9/8",
    "mode": "C Lydian",
    "duration": 60.0,
    "genre": "medieval-inspired twilight reflection ambient chamber",
    "instruments": [
      "concert harp",
      "ocarina",
      "bowed cello section"
    ],
    "timbre": [
      "soft ringing string decay",
      "hollow gentle wind",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Soft harp arpeggios over cello pedal and a few breathy ocarina replies. Compound triple pulse brightens in the middle and returns to the original gesture with thinner texture.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 1,
    "tension": 1,
    "valence": 3,
    "tempo": "slow",
    "moods": [
      "peaceful",
      "magical",
      "sad"
    ],
    "scenes": [
      "reflecting privately on a past decision",
      "quiet introspection",
      "personal contemplation at twilight",
      "silent consideration",
      "thinking over the day"
    ],
    "settings": [
      "dim solitary room",
      "shuttered window",
      "bedside candle",
      "empty sitting chamber"
    ],
    "timeOfDay": [
      "evening",
      "night",
      "dawn"
    ],
    "styleTags": [
      "spacious",
      "contemplative",
      "still",
      "luminous",
      "soft",
      "interior",
      "no percussion",
      "harp ambient"
    ],
    "avoid": [
      "active combat",
      "chase",
      "nightmare",
      "threat",
      "grief ceremony",
      "revelry",
      "urgent planning",
      "performance"
    ],
    "scenePhrases": [
      "sat alone and considered his choices",
      "reflected on what the day had brought",
      "turned the matter over in her mind",
      "pondered the consequences in silence"
    ],
    "sceneSignals": [
      [
        [
          "pondered",
          "reflected",
          "considered",
          "contemplated",
          "thought over",
          "turned the matter over"
        ],
        [
          "choices",
          "decision",
          "consequences",
          "the day",
          "life",
          "feelings",
          "thoughts",
          "decisions"
        ],
        [
          "alone",
          "silence",
          "silent",
          "quietly",
          "stillness",
          "solitude",
          "uninterrupted",
          "silently"
        ]
      ]
    ],
    "sceneFamily": [
      "reflection",
      "quiet introspection",
      "respite"
    ],
    "narrativeFunctions": [
      "processing a decision",
      "interior viewpoint",
      "slow emotional transition"
    ],
    "emotionalArc": "restful inward thought → faint wonder → quiet dimming",
    "arrangement": "Soft harp arpeggios over cello pedal and a few breathy ocarina replies. Compound triple pulse brightens in the middle and returns to the original gesture with thinner texture.",
    "movement": "slow rolling intervals and natural decay",
    "environmentTags": [
      "solitary",
      "interior",
      "twilight",
      "thoughtful",
      "quiet",
      "introspection"
    ],
    "matchExamples": [
      "Sitting alone, she pondered the consequences of her choices in the quiet room.",
      "The day had left him with difficult decisions. He considered them silently as he watched the lamp."
    ],
    "nonMatchExamples": [
      "He remembered how he had sat alone and considered his choices. Now the hall teemed with people.",
      "She imagined having time to reflect in silence, but the others were already calling."
    ],
    "beatUnit": "dotted quarter",
    "sampleCredits": [harpCredit, ocarinaCredit, celloCredit]
  },
  {
    "slug": "two-chairs-by-the-door",
    "title": "Two Chairs by the Door",
    "bpm": 70,
    "meter": "3/4",
    "mode": "B-flat Dorian",
    "duration": 66.857,
    "genre": "medieval-inspired discreet conversational folk",
    "instruments": [
      "nylon-string guitar",
      "wooden recorder",
      "bowed cello section"
    ],
    "timbre": [
      "warm fingertip plucks",
      "breathy wooden wind",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Guitar waltz dialogue and low cello underpin soft recorder answer phrases. In B the register climbs slightly and the reprise restores the intimacy.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 2,
    "tension": 2,
    "valence": 3,
    "tempo": "moderate",
    "moods": [
      "peaceful",
      "mysterious",
      "sad"
    ],
    "scenes": [
      "private non-romantic disclosure",
      "confiding a personal difficulty",
      "trusted friend listening",
      "quiet conversation away from others",
      "telling someone a private concern"
    ],
    "settings": [
      "secluded sitting corner",
      "private doorway",
      "quiet adjoining room",
      "two chairs"
    ],
    "timeOfDay": [
      "day",
      "afternoon",
      "evening",
      "night"
    ],
    "styleTags": [
      "discreet",
      "confiding",
      "thoughtful",
      "understated",
      "small ensemble",
      "restrained",
      "fragile"
    ],
    "avoid": [
      "political conspiracy",
      "court intrigue",
      "battle",
      "imminent danger",
      "threat",
      "romantic declaration",
      "celebration"
    ],
    "scenePhrases": [
      "confided his trouble to a trusted friend",
      "told her something in confidence",
      "admitted what had been troubling him",
      "listened without passing judgment"
    ],
    "sceneSignals": [
      [
        [
          "confided",
          "admitted",
          "told in confidence",
          "spoke privately",
          "shared a worry"
        ],
        [
          "trouble",
          "worry",
          "concern",
          "difficulty",
          "burden",
          "problem",
          "personal"
        ],
        [
          "trusted",
          "friend",
          "listened",
          "private",
          "alone",
          "understood",
          "reassured"
        ]
      ]
    ],
    "sceneFamily": [
      "dialogue",
      "trust",
      "private confession"
    ],
    "narrativeFunctions": [
      "vulnerability",
      "building trust",
      "revealing character motivations"
    ],
    "emotionalArc": "reserved opening → uncertain disclosure → patient understanding",
    "arrangement": "Guitar waltz dialogue and low cello underpin soft recorder answer phrases. In B the register climbs slightly and the reprise restores the intimacy.",
    "movement": "gentle triple pulse, rests after questions",
    "environmentTags": [
      "private",
      "intimate but nonromantic",
      "companion",
      "trust",
      "seated",
      "low-stakes disclosure"
    ],
    "matchExamples": [
      "He confided his personal worry to his trusted friend, who listened in quiet understanding.",
      "Once alone, she admitted the difficulty that had burdened her; her companion listened and reassured her."
    ],
    "nonMatchExamples": [
      "He recalled how he had confided his trouble to a trusted friend years before. Now they were apart.",
      "She imagined she might tell him something in confidence someday. Then she returned to her meal."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, recorderCredit, celloCredit]
  },
  {
    "slug": "hearth-kept-warm",
    "title": "Hearth Kept Warm",
    "bpm": 56,
    "meter": "4/4",
    "mode": "C Ionian",
    "duration": 68.571,
    "genre": "medieval-inspired restful fireside chamber music",
    "instruments": [
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "timbre": [
      "soft ringing string decay",
      "warm fingertip plucks",
      "restrained bowed resonance",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "texture": "Slow harp statement over guitar and softly bowed low strings, with a brighter four-note answering B phrase; reprise has less activity and a quiet cadence.",
    "currentSceneOnly": true,
    "energy": 1,
    "intensity": 1,
    "tension": 1,
    "valence": 4,
    "tempo": "slow",
    "moods": [
      "peaceful",
      "romantic",
      "sad"
    ],
    "scenes": [
      "settling into rest before sleep",
      "quiet evening at home",
      "resting beside a sheltered fire",
      "preparing a bed for the night",
      "a safe night indoors"
    ],
    "settings": [
      "warm sheltered room",
      "sleeping chamber",
      "bedside fire",
      "comfortable lodging"
    ],
    "timeOfDay": [
      "evening",
      "night"
    ],
    "styleTags": [
      "warm",
      "sleepy",
      "unhurried",
      "soft strings",
      "spacious",
      "domestic",
      "restful chamber"
    ],
    "avoid": [
      "nightmare",
      "danger",
      "collapse",
      "battle",
      "screaming",
      "injury",
      "attack",
      "night watch",
      "loss of shelter",
      "grief"
    ],
    "scenePhrases": [
      "pulled the blanket up to his chin",
      "settled under the warm covers",
      "let the fire burn down before sleep",
      "drifted to sleep in the warm room"
    ],
    "sceneSignals": [
      [
        [
          "bed",
          "blanket",
          "covers",
          "pillow",
          "bedding",
          "mattress",
          "bedroll"
        ],
        [
          "warm",
          "comfortable",
          "safe",
          "cozy",
          "cosy",
          "sheltered",
          "fire",
          "hearth"
        ],
        [
          "settled",
          "lay down",
          "drifted",
          "yawned",
          "fell asleep",
          "sleepy",
          "rested",
          "pulled"
        ]
      ]
    ],
    "sceneFamily": [
      "respite",
      "rest",
      "domestic refuge"
    ],
    "narrativeFunctions": [
      "recovery",
      "transition to sleep",
      "closure of a day",
      "quiet safety"
    ],
    "emotionalArc": "security → gentle glow → sleepiness",
    "arrangement": "Slow harp statement over guitar and softly bowed low strings, with a brighter four-note answering B phrase; reprise has less activity and a quiet cadence.",
    "movement": "spacious, long ringing notes and grounded four-beat measure",
    "environmentTags": [
      "warm",
      "indoors",
      "evening",
      "rest",
      "sleep",
      "safety",
      "domestic"
    ],
    "matchExamples": [
      "After the long day, she yawned and settled under the comfortable blanket on the bed near the warm fire.",
      "He pulled the covers up and lay down in the safe, sheltered room, drifting to sleep shortly after."
    ],
    "nonMatchExamples": [
      "He remembered how he had drifted to sleep in the warm room once. Now he was cold.",
      "She imagined settling under warm covers, but kept walking through the storm."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "the-practice-yard",
    "bpm": 104,
    "mode": "A Dorian",
    "duration": 64.615,
    "currentSceneOnly": true,
    "title": "The Practice Yard",
    "meter": "4/4",
    "energy": 3,
    "intensity": 3,
    "tension": 4,
    "valence": 4,
    "tempo": "moderate",
    "genre": "medieval-inspired disciplined drill chamber folk",
    "instruments": [
      "nylon-string guitar",
      "wooden recorder",
      "darbuka"
    ],
    "timbre": [
      "nimble wooden wind",
      "dry plucked bass",
      "restrained hand drum",
      "acoustic",
      "no vocals"
    ],
    "texture": "Offbeat plucked answers below a quick modal wind line, accented three-part drill rhythm",
    "moods": [
      "adventure",
      "joyful",
      "tense"
    ],
    "scenes": [
      "sword practice",
      "sparring lesson",
      "training with practice blades",
      "repeated sparring exercises",
      "instructed practice drills",
      "correcting stance during training"
    ],
    "settings": [
      "practice yard",
      "training courtyard",
      "fencing lesson",
      "sword school"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "disciplined",
      "focused",
      "athletic",
      "nimble",
      "rhythmic",
      "playful resolve"
    ],
    "avoid": [
      "sleep",
      "funeral",
      "romance",
      "massacre",
      "wedding"
    ],
    "scenePhrases": [
      "sparred with practice blades",
      "repeated the fencing drill",
      "practiced sword forms",
      "training swords clacked",
      "recruits repeated the drill"
    ],
    "sceneSignals": [
      [
        [
          "practice yard",
          "training courtyard",
          "sword school",
          "sparring partner",
          "training sword",
          "practice sword",
          "blunted sword",
          "wooden sword"
        ],
        [
          "sparred",
          "parried",
          "practiced",
          "practised",
          "repeated",
          "drilled",
          "sparring",
          "practicing"
        ]
      ],
      [
        [
          "practice yard",
          "training yard",
          "recruits"
        ],
        [
          "master",
          "instructor",
          "coach"
        ],
        [
          "drill",
          "wooden posts",
          "stance",
          "exercise"
        ]
      ],
      [
        [
          "recruits",
          "trainees",
          "apprentices"
        ],
        [
          "wooden posts",
          "practice posts",
          "practice yard"
        ],
        [
          "instructor",
          "master",
          "coach"
        ],
        [
          "stance",
          "drill",
          "exercise",
          "turn"
        ]
      ]
    ],
    "sceneFamily": "training and mastery",
    "narrativeFunctions": [
      "skill practice",
      "mentor exercises",
      "friendly rivalry",
      "disciplined repetition"
    ],
    "emotionalArc": [
      "focused anticipation",
      "friction and concentration",
      "earned confidence"
    ],
    "arrangement": "A: lean recorder and guitar patterns; B: less percussion, contrasting higher contour; A prime: altered closing answers and restored hand-drum accents",
    "movement": "measured forward pulse with buoyant short phrases",
    "environmentTags": [
      "outdoor courtyard",
      "training ring",
      "daylight",
      "practice equipment"
    ],
    "matchExamples": [
      "In the training courtyard she sparred with her partner, their blunted swords clicking as the instructor counted.",
      "His sparring partner stepped into the practice yard; they repeated the exercise until their arms tired.",
      "At the practice yard, the master ordered the recruits to repeat the drill.",
      "The recruits took another turn at the wooden posts while their instructor corrected their stance."
    ],
    "nonMatchExamples": [
      "She remembered how they sparred with practice blades years ago. She closed her book.",
      "He imagined how they might practice sword forms at school tomorrow. The fire warmed the room."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, recorderCredit, percussionCredit]
  },
  {
    "slug": "feathers-at-the-butts",
    "bpm": 92,
    "mode": "G Mixolydian",
    "duration": 66.522,
    "currentSceneOnly": true,
    "title": "Feathers at the Butts",
    "meter": "3/4",
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 4,
    "tempo": "moderate",
    "genre": "medieval-inspired pastoral precision chamber folk",
    "instruments": [
      "concert harp",
      "ocarina",
      "tambourine"
    ],
    "timbre": [
      "hollow mellow wind",
      "light ringing strings",
      "sparse dry jingles",
      "acoustic",
      "no vocals"
    ],
    "texture": "Spaced triple-beat harp plucks, rounded wind phrases with breath pauses and occasional gentle jingle",
    "moods": [
      "peaceful",
      "adventure",
      "joyful"
    ],
    "scenes": [
      "archery practice",
      "target practice",
      "marksmanship lesson",
      "practicing shots at targets"
    ],
    "settings": [
      "archery range",
      "archery butts",
      "practice targets",
      "training field"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "styleTags": [
      "precise",
      "patient",
      "airy",
      "focused",
      "pastoral",
      "light rhythm"
    ],
    "avoid": [
      "battle",
      "grief",
      "horror",
      "night ambush",
      "screaming"
    ],
    "scenePhrases": [
      "practiced at the archery butts",
      "arrows struck the practice target",
      "took turns at the archery range",
      "shot at the straw target"
    ],
    "sceneSignals": [
      [
        [
          "archery",
          "archery range",
          "archery butts",
          "straw target",
          "practice target",
          "target practice"
        ],
        [
          "shot",
          "shooting",
          "fired",
          "released",
          "struck",
          "aimed",
          "practiced",
          "practised"
        ]
      ]
    ],
    "sceneFamily": "training and mastery",
    "narrativeFunctions": [
      "precision exercise",
      "skill improvement",
      "calm repetitive focus",
      "competition practice"
    ],
    "emotionalArc": [
      "careful concentration",
      "bright response",
      "relaxed assurance"
    ],
    "arrangement": "A: harp rocking pulse and measured ocarina phrases; B: answering higher melody and lighter jingle; A prime: familiar contour with ornamented cadences",
    "movement": "light three-beat pacing and breathing room",
    "environmentTags": [
      "practice range",
      "open field",
      "straw targets",
      "daylight"
    ],
    "matchExamples": [
      "At the archery range she shot arrow after arrow at the painted straw target while her friends watched.",
      "He aimed at the archery butts, released the shot and smiled as the instructor nodded."
    ],
    "nonMatchExamples": [
      "She remembered how arrows struck the practice target. She stirred her soup.",
      "He imagined how they might shoot at the straw target tomorrow. He remained at the table."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, ocarinaCredit, percussionCredit]
  },
  {
    "slug": "the-long-drill",
    "bpm": 116,
    "mode": "E Dorian",
    "duration": 62.069,
    "currentSceneOnly": true,
    "title": "The Long Drill",
    "meter": "2/4",
    "energy": 4,
    "intensity": 3,
    "tension": 3,
    "valence": 4,
    "tempo": "upbeat",
    "genre": "medieval-inspired athletic endurance marching folk",
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "darbuka"
    ],
    "timbre": [
      "short resonant bowed notes",
      "insistent low plucks",
      "dry restrained hand drum",
      "acoustic",
      "no vocals"
    ],
    "texture": "Short alternating guitar and cello figures over regular duple accents with a sparser middle section",
    "moods": [
      "adventure",
      "epic",
      "tense"
    ],
    "scenes": [
      "physical conditioning exercises",
      "endurance training",
      "running training laps",
      "strenuous group drill"
    ],
    "settings": [
      "training grounds",
      "obstacle course",
      "exercise yard",
      "drill ground"
    ],
    "timeOfDay": [
      "dawn",
      "morning",
      "day"
    ],
    "styleTags": [
      "persistent",
      "determined",
      "athletic",
      "measured exertion",
      "brisk",
      "resilient"
    ],
    "avoid": [
      "funeral",
      "romance",
      "sleep",
      "ambush",
      "fatal injury"
    ],
    "scenePhrases": [
      "ran laps around the training ground",
      "finished the endurance drill",
      "completed the obstacle course",
      "repeated the conditioning exercises"
    ],
    "sceneSignals": [
      [
        [
          "endurance drill",
          "conditioning exercises",
          "obstacle course",
          "training laps",
          "training ground",
          "drill ground"
        ],
        [
          "laps",
          "ran",
          "running",
          "trained",
          "climbed",
          "repeated",
          "completed",
          "exercise"
        ]
      ]
    ],
    "sceneFamily": "training and mastery",
    "narrativeFunctions": [
      "effort montage",
      "conditioning",
      "team perseverance",
      "training milestone"
    ],
    "emotionalArc": [
      "disciplined effort",
      "fatigue under pressure",
      "second wind"
    ],
    "arrangement": "A: short bowed phrases and regular hand-drum accents; B: contrasting contour with reduced percussion; A prime: stronger duple pulse and final downward answer",
    "movement": "strong walking-to-running motion without frenetic density",
    "environmentTags": [
      "training grounds",
      "exercise circuit",
      "early morning",
      "group practice"
    ],
    "matchExamples": [
      "They ran laps around the drill ground, each completing the conditioning exercises as the coach called the count.",
      "The obstacle course was muddy, but each trainee climbed, ran and completed the exercise before the bell."
    ],
    "nonMatchExamples": [
      "She remembered completing the obstacle course. She folded her blanket.",
      "He imagined how they might finish the endurance drill tomorrow. He drank tea."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "circle-of-steel",
    "bpm": 102,
    "mode": "B Phrygian",
    "duration": 64.706,
    "currentSceneOnly": true,
    "title": "Circle of Steel",
    "meter": "5/4",
    "energy": 4,
    "intensity": 4,
    "tension": 5,
    "valence": 2,
    "tempo": "upbeat",
    "genre": "medieval-inspired formal duel chamber suspense",
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "wooden recorder",
      "darbuka"
    ],
    "timbre": [
      "uneven nervous low plucks",
      "bowed pedal",
      "needle-like wooden wind",
      "spare dry drum",
      "acoustic",
      "no vocals"
    ],
    "texture": "Five-beat asymmetrical guitar and drum accents underpin low bowed tones and jagged wind replies",
    "moods": [
      "tense",
      "dark",
      "epic"
    ],
    "scenes": [
      "formal duel",
      "single combat challenge",
      "fighting an opponent in a duel",
      "honor duel"
    ],
    "settings": [
      "dueling circle",
      "duel ring",
      "dueling court",
      "marked dueling ground"
    ],
    "timeOfDay": [
      "dawn",
      "day",
      "evening"
    ],
    "styleTags": [
      "unsteady",
      "concentrated",
      "confrontational",
      "asymmetric meter",
      "charged",
      "ominous"
    ],
    "avoid": [
      "repose",
      "friendly sparring",
      "lecture",
      "banquet",
      "wedding"
    ],
    "scenePhrases": [
      "fought a formal duel",
      "clashed in the dueling circle",
      "duelists crossed their blades",
      "exchanged blows before the seconds"
    ],
    "sceneSignals": [
      [
        [
          "duel",
          "duelist",
          "duelists",
          "dueling circle",
          "duel ring",
          "single combat",
          "dueling court"
        ],
        [
          "clashed",
          "parried",
          "lunged",
          "fought",
          "struck",
          "exchanged blows",
          "crossed blades"
        ]
      ]
    ],
    "sceneFamily": "single combat",
    "narrativeFunctions": [
      "formal challenge",
      "personal confrontation",
      "close contest",
      "high-stakes rivalry"
    ],
    "emotionalArc": [
      "poised dread",
      "jagged confrontation",
      "unresolved determination"
    ],
    "arrangement": "A: uneven five-beat plucks, cello pedals, tense recorder; B: widened high contour and staggered gaps; A prime: close motif returns with altered cadence",
    "movement": "five-beat asymmetric pulse with sharp phrase offsets",
    "environmentTags": [
      "marked circle",
      "witnesses",
      "contested ground",
      "close confrontation"
    ],
    "matchExamples": [
      "The duelists stepped into the marked dueling circle and fought; one parried the first blow as the witnesses fell silent.",
      "He accepted the duel and clashed with his rival inside the ring, lunging as the other parried."
    ],
    "nonMatchExamples": [
      "He remembered how the duelists crossed their blades years earlier. He poured warm milk.",
      "She imagined how they might fight a formal duel tomorrow. She sat in the library."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, recorderCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "under-the-war-standard",
    "bpm": 128,
    "mode": "D Aeolian",
    "duration": 63.75,
    "currentSceneOnly": true,
    "title": "Under the War Standard",
    "meter": "6/8",
    "beatUnit": "dotted quarter",
    "energy": 5,
    "intensity": 5,
    "tension": 5,
    "valence": 2,
    "tempo": "upbeat",
    "genre": "medieval-inspired battlefield chamber folk",
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "darbuka",
      "tambourine"
    ],
    "timbre": [
      "low bowed urgency",
      "short plucked pulse",
      "dry drum accents",
      "occasional jingle",
      "acoustic",
      "no vocals"
    ],
    "texture": "Two compound beats in driving low strings, changing bowed motifs and restrained drumming with a central thinning and rebuild",
    "moods": [
      "tense",
      "epic",
      "dark"
    ],
    "scenes": [
      "active pitched battle",
      "battle lines collide",
      "fighting amid armies",
      "melee on a battlefield"
    ],
    "settings": [
      "battlefield melee",
      "battle lines",
      "war-torn plain",
      "mass combat field"
    ],
    "timeOfDay": [
      "day",
      "afternoon",
      "evening"
    ],
    "styleTags": [
      "grave resolve",
      "marching",
      "pressing",
      "compound rhythm",
      "heroic tension",
      "large-scale confrontation"
    ],
    "avoid": [
      "training lesson",
      "quiet camp",
      "repose",
      "funeral",
      "romance"
    ],
    "scenePhrases": [
      "battle lines collided",
      "armies clashed on the field",
      "melee raged across the battlefield",
      "soldiers fought beneath the standards"
    ],
    "sceneSignals": [
      [
        [
          "battlefield",
          "battle lines",
          "armies",
          "army ranks",
          "melee"
        ],
        [
          "soldiers",
          "warriors",
          "ranks",
          "formations",
          "standards"
        ],
        [
          "clashed",
          "fought",
          "charged",
          "collided",
          "struck",
          "attacked"
        ]
      ]
    ],
    "sceneFamily": "large-scale action",
    "narrativeFunctions": [
      "active battle",
      "rising peril",
      "major confrontation",
      "epic conflict"
    ],
    "emotionalArc": [
      "urgent forward motion",
      "dark uncertainty",
      "renewed determination"
    ],
    "arrangement": "A: compound drum and guitar pulse with cello gestures; B: drums narrow and cello rises into a different phrase; A prime: return with altered notes and broader pulse",
    "movement": "rapid compound forward momentum with controlled density",
    "environmentTags": [
      "open battlefield",
      "armies",
      "standards",
      "battle lines"
    ],
    "matchExamples": [
      "Across the battlefield the soldiers fought as opposing ranks collided beneath the standards.",
      "The armies clashed on the field; warriors fought amid the melee while the old banner vanished in dust."
    ],
    "nonMatchExamples": [
      "She remembered when the armies clashed on the field. Now the library was peaceful.",
      "He imagined how the battle lines might collide tomorrow. He kept reading."
    ],
    "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "thorns-in-the-pass",
    "bpm": 150,
    "mode": "F-sharp Phrygian",
    "duration": 67.2,
    "currentSceneOnly": true,
    "title": "Thorns in the Pass",
    "meter": "7/8",
    "beatUnit": "eighth note (75 quarter-note equivalent)",
    "energy": 3,
    "intensity": 4,
    "tension": 5,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval-inspired surprise-danger chamber suspense",
    "instruments": [
      "concert harp",
      "bowed cello section",
      "darbuka"
    ],
    "timbre": [
      "asymmetric low bowed pulse",
      "dull clipped harp",
      "sudden restrained drum accents",
      "acoustic",
      "no vocals"
    ],
    "texture": "Uneven seven-eighth rhythm with stabbing harp fragments, low bowed replies and a quieter suspended middle",
    "moods": [
      "tense",
      "dark",
      "mysterious"
    ],
    "scenes": [
      "sudden ambush on a road",
      "unexpected attackers emerge",
      "surprised by concealed assailants",
      "attack from hiding"
    ],
    "settings": [
      "narrow mountain pass",
      "woodland ambush",
      "roadside thicket",
      "hidden ravine"
    ],
    "timeOfDay": [
      "dawn",
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "startled",
      "uneasy",
      "claustrophobic",
      "asymmetric meter",
      "sudden danger",
      "low suspense"
    ],
    "avoid": [
      "tavern",
      "festivity",
      "practice",
      "romance",
      "sleep"
    ],
    "scenePhrases": [
      "ambushers burst from hiding",
      "attackers sprang from the thicket",
      "ambush erupted on the road",
      "assailants emerged from concealment"
    ],
    "sceneSignals": [
      [
        [
          "ambush",
          "ambushers",
          "concealed assailants",
          "attackers",
          "assailants"
        ],
        [
          "thicket",
          "hiding",
          "concealment",
          "pass",
          "ravine"
        ],
        [
          "sprang",
          "burst",
          "erupted",
          "attacked",
          "emerged",
          "leapt"
        ]
      ]
    ],
    "sceneFamily": "sudden danger",
    "narrativeFunctions": [
      "surprise escalation",
      "unexpected confrontation",
      "unease to danger",
      "concealed threat"
    ],
    "emotionalArc": [
      "watchfulness",
      "abrupt pressure",
      "uneasy persistence"
    ],
    "arrangement": "A: terse seven-eighth plucks with cello replies; B: low percussion thins around a new melody; A prime: return to the fractured pulse with a more angular ending",
    "movement": "staggered motion, sudden accented arrivals and air between phrases",
    "environmentTags": [
      "roadside thicket",
      "narrow pass",
      "ravine",
      "hidden figures"
    ],
    "matchExamples": [
      "In the narrow pass concealed assailants burst from hiding, and an unexpected ambush shattered the silence.",
      "The attackers sprang from the roadside thicket and the startled company scattered."
    ],
    "nonMatchExamples": [
      "She remembered how ambushers burst from hiding. The present hall was still.",
      "He imagined how an ambush might erupt on the road. He went back to his tea."
    ],
    "sampleCredits": [harpCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "the-hounds-behind",
    "bpm": 108,
    "mode": "C Dorian",
    "duration": 64.444,
    "currentSceneOnly": true,
    "title": "The Hounds Behind",
    "meter": "6/8",
    "beatUnit": "dotted quarter",
    "energy": 4,
    "intensity": 4,
    "tension": 4,
    "valence": 2,
    "tempo": "upbeat",
    "genre": "medieval-inspired woodland pursuit chamber folk",
    "instruments": [
      "concert harp",
      "wooden recorder",
      "darbuka",
      "tambourine"
    ],
    "timbre": [
      "nimble breathy recorder",
      "fast soft plucks",
      "dry hand drum",
      "light jingle",
      "acoustic",
      "no vocals"
    ],
    "texture": "Compound-meter rippling plucks, quick short recorder turns and controlled acceleration-like accents",
    "moods": [
      "tense",
      "adventure",
      "dark"
    ],
    "scenes": [
      "being chased through woodland",
      "fleeing pursuers on foot",
      "escaping pursuing hounds",
      "running from hunters"
    ],
    "settings": [
      "woodland pursuit",
      "forest trail chase",
      "overgrown track",
      "bracken path"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "breathless",
      "restless",
      "running pace",
      "compound rhythm",
      "urgent motion",
      "woodland peril"
    ],
    "avoid": [
      "strolling",
      "study",
      "wedding",
      "quiet fishing",
      "rest"
    ],
    "scenePhrases": [
      "hounds bayed behind them",
      "fled through the underbrush",
      "pursuers raced through the woodland",
      "sprinted from the pursuing hunters"
    ],
    "sceneSignals": [
      [
        [
          "pursuers",
          "hounds",
          "hunters",
          "chased",
          "pursued"
        ],
        [
          "woods",
          "woodland",
          "underbrush",
          "forest",
          "bracken",
          "thicket"
        ],
        [
          "fled",
          "ran",
          "sprinted",
          "raced",
          "chased",
          "pursued",
          "bayed"
        ]
      ]
    ],
    "sceneFamily": "pursuit and escape",
    "narrativeFunctions": [
      "active chase",
      "escape momentum",
      "rising urgency",
      "desperate flight"
    ],
    "emotionalArc": [
      "quickening unease",
      "sustained urgent motion",
      "unresolved escape"
    ],
    "arrangement": "A: rippling harp and short recorder contour over compound percussion; B: high answering phrases with lighter drums; A prime: renewed pulse and compressed cadence",
    "movement": "strong compound running pulse with alternating breath spaces",
    "environmentTags": [
      "forest",
      "underbrush",
      "pursuit trail",
      "bracken"
    ],
    "matchExamples": [
      "The hounds bayed as she sprinted into the forest, her pursuers crashing through the underbrush.",
      "Hunters raced along the woodland track while the fugitives fled between the trees."
    ],
    "nonMatchExamples": [
      "He remembered how hounds bayed behind them years ago. He laid another log on the hearth.",
      "She imagined how they might flee through the underbrush tomorrow. The room was quiet."
    ],
    "sampleCredits": [harpCredit, recorderCredit, percussionCredit]
  },
  {
    "slug": "the-gate-held",
    "bpm": 76,
    "mode": "G harmonic minor",
    "duration": 63.158,
    "currentSceneOnly": true,
    "title": "The Gate Held",
    "meter": "2/2",
    "beatUnit": "half note",
    "energy": 4,
    "intensity": 4,
    "tension": 5,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval-inspired fortified defense chamber march",
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "darbuka"
    ],
    "timbre": [
      "broad bowed notes",
      "weighty low plucks",
      "measured dry drum strokes",
      "acoustic",
      "no vocals"
    ],
    "texture": "Heavy two-beat low pulse with changing bowed phrases and a restrained, uneven hand-drum response",
    "moods": [
      "tense",
      "epic",
      "dark"
    ],
    "scenes": [
      "defending a fortress gate",
      "repelling an assault on walls",
      "holding a besieged stronghold",
      "fortress defense in progress"
    ],
    "settings": [
      "besieged ramparts",
      "fortress gate defense",
      "castle walls under assault",
      "gatehouse breach"
    ],
    "timeOfDay": [
      "dawn",
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "unyielding",
      "heavy",
      "fortified grandeur",
      "firm pacing",
      "embattled",
      "grave"
    ],
    "avoid": [
      "guard patrol",
      "night watch",
      "quiet conversation",
      "rest",
      "celebration"
    ],
    "scenePhrases": [
      "defenders held the gate",
      "repelled the assault on the walls",
      "the ramparts were under attack",
      "besiegers attacked the gatehouse"
    ],
    "sceneSignals": [
      [
        [
          "defenders",
          "garrison",
          "besiegers",
          "attackers"
        ],
        [
          "gatehouse",
          "ramparts",
          "fortress gate",
          "castle walls",
          "battlements"
        ],
        [
          "repelled",
          "assaulted",
          "attacked",
          "fought",
          "breached",
          "withstood",
          "held"
        ]
      ]
    ],
    "sceneFamily": "large-scale action",
    "narrativeFunctions": [
      "defense under pressure",
      "siege confrontation",
      "unyielding stand",
      "holding out"
    ],
    "emotionalArc": [
      "grim resolution",
      "heightened pressure",
      "resolute persistence"
    ],
    "arrangement": "A: broad two-beat plucks with cello calls and measured drums; B: shorter higher answers and reduced accents; A prime: original weight returns with altered final descent",
    "movement": "broad two-beat surging undercurrent, not a victory fanfare",
    "environmentTags": [
      "fortress",
      "gatehouse",
      "ramparts",
      "besieged walls"
    ],
    "matchExamples": [
      "The garrison fought as the besiegers attacked the gatehouse and battered the fortress gate.",
      "Defenders on the ramparts repelled the assault while the castle walls shook."
    ],
    "nonMatchExamples": [
      "She remembered how the defenders held the gate during an old siege. She returned to her book.",
      "He wondered what it would be like if the ramparts were under attack. He sat in the peaceful hall."
    ],
    "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "the-broken-banner",
    "bpm": 90,
    "mode": "E Aeolian",
    "duration": 64.0,
    "currentSceneOnly": true,
    "title": "The Broken Banner",
    "meter": "4/4",
    "energy": 2,
    "intensity": 3,
    "tension": 4,
    "valence": 1,
    "tempo": "moderate",
    "genre": "medieval-inspired solemn retreat chamber lament",
    "instruments": [
      "concert harp",
      "bowed cello section",
      "wooden recorder"
    ],
    "timbre": [
      "muted low bowed notes",
      "spaced falling harp figures",
      "breathy wooden wind",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "texture": "Weighted low bowed tones and soft falling plucks, mournful wind phrases with a contrasting rising middle",
    "moods": [
      "sad",
      "tense",
      "dark"
    ],
    "scenes": [
      "withdrawal after defeat",
      "retreat from a lost battle",
      "exhausted survivors regroup",
      "leaving a broken army behind"
    ],
    "settings": [
      "retreating column",
      "abandoned battlefield",
      "defeated army",
      "road away from battle"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "weary",
      "sombre",
      "retreat",
      "measured resignation",
      "lament",
      "exhausted"
    ],
    "avoid": [
      "wedding",
      "festivity",
      "battle lines collide",
      "successful assault",
      "joyful market"
    ],
    "scenePhrases": [
      "the defeated army withdrew",
      "retreated from the lost battle",
      "survivors trudged away from the battlefield",
      "the battered ranks fell back"
    ],
    "sceneSignals": [
      [
        [
          "retreat",
          "withdrawal",
          "defeated army",
          "survivors",
          "battered ranks"
        ],
        [
          "defeat",
          "battlefield",
          "lost battle",
          "wounded",
          "exhaustion"
        ],
        [
          "withdrew",
          "retreated",
          "trudged",
          "fell back",
          "regrouped",
          "stumbled"
        ]
      ]
    ],
    "sceneFamily": "aftermath and loss",
    "narrativeFunctions": [
      "withdrawal",
      "aftermath of defeat",
      "cost of conflict",
      "reviving hope after loss"
    ],
    "emotionalArc": [
      "heavy resignation",
      "uncertain resolve",
      "subdued continuation"
    ],
    "arrangement": "A: mournful short bowed underpinning and falling wind line; B: a higher uncertain reply with spare harp; A prime: softer familiar descent",
    "movement": "burdened walking pulse, lingering note releases",
    "environmentTags": [
      "retreating column",
      "dusty road",
      "abandoned battlefield",
      "wounded company"
    ],
    "matchExamples": [
      "The defeated army withdrew from the battlefield, its survivors trudging past broken standards.",
      "The battered ranks fell back in exhausted retreat after the lost battle."
    ],
    "nonMatchExamples": [
      "He remembered how the defeated army withdrew years ago. Now he sat at dinner.",
      "She imagined how they might retreat from the lost battle. She opened her notebook."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, recorderCredit, celloCredit]
  },
  {
    "slug": "water-before-dawn",
    "bpm": 58,
    "mode": "C Ionian",
    "duration": 62.069,
    "currentSceneOnly": true,
    "title": "Water before Dawn",
    "meter": "3/4",
    "energy": 1,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "slow",
    "genre": "medieval-inspired tender recovery chamber folk",
    "instruments": [
      "concert harp",
      "bowed cello section",
      "ocarina"
    ],
    "timbre": [
      "warm low bowed pedal",
      "gently ringing harp",
      "rounded hollow breath",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "texture": "Slow triple-meter harp and warm bowed tones support long ocarina notes, turning toward gentle hope before a quieter reprise",
    "moods": [
      "peaceful",
      "sad",
      "romantic"
    ],
    "scenes": [
      "resting after hard training",
      "recovering from a fight",
      "exhausted companions catch their breath",
      "rest and tending after exertion",
      "tending injured companions",
      "quiet vigil with casualties",
      "cleaning a wounded friend after a fight"
    ],
    "settings": [
      "training yard rest",
      "rest after combat",
      "quiet recovery camp",
      "field rest",
      "field infirmary",
      "wounded companion bedside"
    ],
    "timeOfDay": [
      "dawn",
      "morning",
      "evening",
      "night"
    ],
    "styleTags": [
      "restorative",
      "gentle",
      "warm",
      "tender",
      "recovery",
      "relief"
    ],
    "avoid": [
      "active battle",
      "chase",
      "joyful celebration",
      "sudden danger",
      "horror"
    ],
    "scenePhrases": [
      "caught their breath after sparring",
      "rested after the exhausting drill",
      "sat recovering from the fight",
      "drank water after training",
      "sat beside the wounded",
      "washed the blood away at his bedside"
    ],
    "sceneSignals": [
      [
        [
          "training",
          "sparring",
          "drill",
          "fight",
          "practice"
        ],
        [
          "exhausted",
          "weary",
          "sore",
          "breathless",
          "tired",
          "panting"
        ],
        [
          "rested",
          "recovering",
          "recovered",
          "drank water",
          "caught their breath",
          "sat down",
          "sat"
        ]
      ],
      [
        [
          "wounded",
          "wounded companions",
          "wounded soldiers"
        ],
        [
          "sat",
          "rested",
          "waited",
          "counted"
        ],
        [
          "had not returned",
          "injured",
          "bandages",
          "after the fighting",
          "bedside"
        ]
      ],
      [
        [
          "bedside",
          "sickbed",
          "wounded",
          "injured"
        ],
        [
          "blood",
          "bandage",
          "wound",
          "wounds",
          "water"
        ],
        [
          "washed",
          "cleaned",
          "tended",
          "sat",
          "waited",
          "held"
        ]
      ]
    ],
    "sceneFamily": "aftermath and recovery",
    "narrativeFunctions": [
      "rest after exertion",
      "relief",
      "companionship after danger",
      "earned respite",
      "tending the injured",
      "quiet grief with survivors"
    ],
    "emotionalArc": [
      "gentle exhaustion",
      "comfort and warmth",
      "quiet restored hope"
    ],
    "arrangement": "A: gently sustained bowed tone and harp with rounded wind; B: lifted contour and more open plucks; A prime: softened cadence and calmer return",
    "movement": "unhurried swaying triple pulse with ample breath",
    "environmentTags": [
      "recovery camp",
      "quiet yard",
      "water flask",
      "resting companions",
      "makeshift infirmary",
      "sickbed",
      "wounded companions"
    ],
    "matchExamples": [
      "After sparring, the exhausted apprentices sat down and drank water while their racing hearts slowed.",
      "The weary companions rested after the fight, catching their breath in the shelter of the trees.",
      "He sat beside the wounded and counted those who had not returned.",
      "At his friend's bedside she washed the blood away and waited."
    ],
    "nonMatchExamples": [
      "She remembered how they rested after the exhausting drill. Now she danced in the hall.",
      "He imagined how they might catch their breath after sparring tomorrow. Now he studied quietly."
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, ocarinaCredit, celloCredit]
  },
  {
    "slug": "corridor-without-footfalls",
    "title": "Corridor Without Footfalls",
    "bpm": 144,
    "meter": "7/8",
    "beatUnit": "eighth note (72 quarter-note equivalent)",
    "energy": 2,
    "intensity": 2,
    "tension": 4,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval chamber stealth acoustic",
    "texture": "Soft staggered lute-like plucks and hesitant ocarina figures over a low bowed drone",
    "timbre": [
      "hushed ocarina",
      "dry finger plucks",
      "tense low strings",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "stealth",
      "sneaking",
      "quiet infiltration",
      "avoiding detection",
      "hiding from patrol"
    ],
    "settings": [
      "shadowed corridor",
      "dark hallway",
      "passageway",
      "occupied manor"
    ],
    "moods": [
      "tense",
      "mysterious",
      "dark"
    ],
    "styleTags": [
      "hushed",
      "stealthy",
      "staggered pulse",
      "suspenseful",
      "covert",
      "intimate"
    ],
    "avoid": [
      "sword fight",
      "revelry",
      "romance",
      "open battle",
      "pursuit"
    ],
    "timeOfDay": [
      "night",
      "evening",
      "dusk"
    ],
    "sceneFamily": "stealth",
    "narrativeFunctions": [
      "covert movement",
      "holding breath",
      "near discovery",
      "concealed approach"
    ],
    "emotionalArc": "Breathless caution, closer footsteps, then cautious relief.",
    "arrangement": "A: clipped guitar with breathy ocarina; B: sustained cello counterline and shorter guitar touches; A-prime: fragmented lead and quiet cadence.",
    "movement": "Careful stop-and-start; uneven 2+2+3 footfalls.",
    "environmentTags": [
      "shadows",
      "enclosed stone",
      "low light",
      "quiet footsteps"
    ],
    "scenePhrases": [
      "pressed herself into an alcove",
      "crept down the unlit corridor",
      "held his breath as the patrol passed"
    ],
    "sceneSignals": [
      [
        [
          "crept",
          "sneaked",
          "sneak",
          "tiptoed",
          "slipped"
        ],
        [
          "corridor",
          "hallway",
          "alcove",
          "passageway",
          "stairwell"
        ],
        [
          "shadow",
          "shadows",
          "silent",
          "silently",
          "unseen",
          "undetected",
          "patrol"
        ]
      ]
    ],
    "matchExamples": [
      "She tiptoed along the hallway, keeping to the shadows whenever the patrol approached.",
      "He sneaked through the dark stairwell, careful to remain unseen by the servants."
    ],
    "nonMatchExamples": [
      "She remembered how she crept down the unlit corridor years ago; now she stirred her tea.",
      "He imagined how he could sneak through the shadows, then returned to his book."
    ],
    "mode": "E Phrygian",
    "duration": 70.0,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "ocarina"
    ],
    "sampleCredits": [guitarCredit, celloCredit, ocarinaCredit]
  },
  {
    "slug": "the-news-nobody-wanted",
    "title": "The News Nobody Wanted",
    "bpm": 60,
    "meter": "3/4",
    "energy": 1,
    "intensity": 2,
    "tension": 2,
    "valence": 1,
    "tempo": "slow",
    "genre": "medieval acoustic elegiac chamber dialogue",
    "texture": "Low lyrical cello phrases, isolated harp overtones and a suspended recorder response",
    "timbre": [
      "soft bowed strings",
      "delicate harp",
      "distant wooden flute",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "grave discussion",
      "bad news",
      "somber conversation",
      "breaking bad news",
      "difficult announcement"
    ],
    "settings": [
      "private chamber",
      "sickroom",
      "quiet hall",
      "family room"
    ],
    "moods": [
      "sad",
      "tense",
      "peaceful"
    ],
    "styleTags": [
      "elegiac",
      "somber",
      "compassionate",
      "restrained",
      "downcast",
      "intimate"
    ],
    "avoid": [
      "funeral procession",
      "market dance",
      "chase",
      "festivity",
      "combat"
    ],
    "timeOfDay": [
      "afternoon",
      "evening",
      "night"
    ],
    "sceneFamily": "somber-dialogue",
    "narrativeFunctions": [
      "delivering grave news",
      "receiving devastating tidings",
      "solemn acknowledgement"
    ],
    "emotionalArc": "Quiet dread becomes tenderness, without triumph or resolution.",
    "arrangement": "A: low cello lament and separate harp plucks; B: a vulnerable higher recorder answer above a reduced bass; A-prime: soft cello returns with occasional wind echo.",
    "movement": "Unhurried three-beat respiration, long pauses.",
    "environmentTags": [
      "private chamber",
      "candlelight",
      "hushed voices",
      "seated conversation"
    ],
    "scenePhrases": [
      "had terrible news to share",
      "delivered the dreadful report",
      "voice sank as he announced the loss"
    ],
    "sceneSignals": [
      [
        [
          "news",
          "tidings",
          "report",
          "announcement"
        ],
        [
          "dire",
          "terrible",
          "dreadful",
          "grim",
          "tragic",
          "devastating"
        ],
        [
          "told",
          "announced",
          "delivered",
          "said",
          "revealed",
          "confessed"
        ]
      ]
    ],
    "matchExamples": [
      "The messenger delivered grim tidings, and her mother stared at him in disbelief.",
      "He told them the terrible news in a low voice; nobody knew what to say."
    ],
    "nonMatchExamples": [
      "He remembered how the messenger delivered grim tidings a year ago, then returned to washing the dishes.",
      "She imagined how she might have terrible news to share and shook her head."
    ],
    "mode": "D Aeolian",
    "duration": 66.0,
    "currentSceneOnly": true,
    "instruments": [
      "concert harp",
      "bowed cello section",
      "wooden recorder"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, celloCredit, recorderCredit]
  },
  {
    "slug": "the-empty-seat-of-power",
    "title": "The Empty Seat of Power",
    "bpm": 76,
    "meter": "4/4",
    "energy": 2,
    "intensity": 3,
    "tension": 3,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval courtly political intrigue chamber",
    "texture": "Measured plucked chords against reserved cello, with contained harp melody and a more pointed ocarina turn",
    "timbre": [
      "measured lute-like plucks",
      "resonant harp",
      "low bowed warmth",
      "thin ocarina line",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "political maneuvering",
      "court rivalry",
      "power struggle",
      "succession dispute",
      "court deliberation"
    ],
    "settings": [
      "court",
      "council table",
      "great hall",
      "royal chamber"
    ],
    "moods": [
      "mysterious",
      "tense",
      "dark"
    ],
    "styleTags": [
      "courtly",
      "calculated",
      "formal",
      "restrained",
      "diplomatic",
      "scheming"
    ],
    "avoid": [
      "open warfare",
      "funeral",
      "wedding dance",
      "brawl"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "sceneFamily": "political-intrigue",
    "narrativeFunctions": [
      "sizing up rival factions",
      "contesting influence",
      "testing alliances",
      "political maneuver"
    ],
    "emotionalArc": "Dignified reserve, growing calculation, then an unsettled poised return.",
    "arrangement": "A: harp melody tucked between guitar voicings and cello pedal; B: colder ocarina line and more open plucks; A-prime: recurring harp idea with cello responses.",
    "movement": "Deliberate four-beat pacing, half-bar decisions.",
    "environmentTags": [
      "court",
      "stone hall",
      "formal furniture",
      "aristocratic assembly"
    ],
    "scenePhrases": [
      "maneuvered for the vacant throne",
      "rival factions argued over succession",
      "bargained for the regent’s support"
    ],
    "sceneSignals": [
      [
        [
          "regent",
          "regency",
          "succession",
          "council",
          "crown",
          "court"
        ],
        [
          "faction",
          "factions",
          "rival",
          "rivals",
          "influence",
          "alliance",
          "alliances",
          "heir",
          "heirs"
        ],
        [
          "argued",
          "debated",
          "maneuvered",
          "maneuvering",
          "vied",
          "pressed",
          "opposed",
          "demanded",
          "contested"
        ]
      ],
      [
        [
          "council",
          "advisers",
          "advisors",
          "councillors",
          "council table"
        ],
        [
          "betrayed",
          "betrayal",
          "traitor",
          "disloyal",
          "treachery"
        ],
        [
          "whispered",
          "confided",
          "warned",
          "alleged",
          "suspected",
          "accused"
        ]
      ],
      [
        [
          "advisers",
          "advisors",
          "council",
          "courtiers",
          "regent"
        ],
        [
          "house",
          "houses",
          "seal",
          "succession",
          "inherit",
          "inheritance",
          "heir"
        ],
        [
          "bargained",
          "negotiated",
          "argued",
          "debated",
          "contested",
          "pressed",
          "vied",
          "maneuvered"
        ]
      ]
    ],
    "matchExamples": [
      "At the council table he whispered that one of them had betrayed the prince.",
      "The advisers bargained behind closed doors over which house would inherit the seal.",
      "Rival factions pressed their case before the regent, each eager to gain influence at court.",
      "The council debated succession while two alliances argued for different heirs."
    ],
    "nonMatchExamples": [
      "He remembered how rival factions argued over succession centuries ago, and opened a book about it.",
      "She imagined how the council might debate succession while drinking her morning tea."
    ],
    "mode": "C Dorian",
    "duration": 63.158,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "concert harp",
      "ocarina"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, celloCredit, harpCredit, ocarinaCredit]
  },
  {
    "slug": "a-smile-that-lies",
    "title": "A Smile That Lies",
    "bpm": 96,
    "meter": "5/4",
    "energy": 2,
    "intensity": 3,
    "tension": 3,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval acoustic deceptive dialogue mystery",
    "texture": "Uneven finger-picked interruptions and a recorder motif that repeatedly slips away from its expected cadence",
    "timbre": [
      "clipped guitar",
      "breathy recorder",
      "soft bowed bass",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "deception",
      "lying",
      "concealing a motive",
      "false identity",
      "suspicious excuse"
    ],
    "settings": [
      "private audience",
      "meeting room",
      "inn corner",
      "merchant stall"
    ],
    "moods": [
      "mysterious",
      "tense",
      "dark"
    ],
    "styleTags": [
      "elusive",
      "uneasy",
      "subtle",
      "asymmetric",
      "shifty",
      "hushed"
    ],
    "avoid": [
      "celebration",
      "romantic confession",
      "battle",
      "pursuit"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "sceneFamily": "deceptive-dialogue",
    "narrativeFunctions": [
      "inventing a cover story",
      "masking one’s identity",
      "lying to gain trust",
      "concealing an intention"
    ],
    "emotionalArc": "A practiced mask shifts into hesitation and a nervous half-resolution.",
    "arrangement": "A: clipped recorder fragments and alternating bass; B: guitar takes the melody while cello stretches below; A-prime: small displaced wind notes and thinner bass.",
    "movement": "Irregular five-beat phrase, almost conversational.",
    "environmentTags": [
      "close conversation",
      "false friendliness",
      "guarded expressions",
      "interior"
    ],
    "scenePhrases": [
      "lied about his true identity",
      "invented a false alibi",
      "her practiced smile concealed the lie"
    ],
    "sceneSignals": [
      [
        [
          "lied",
          "lying",
          "fabricated",
          "invented",
          "deceived",
          "deceiving",
          "pretended"
        ],
        [
          "alibi",
          "excuse",
          "identity",
          "story",
          "truth",
          "motive",
          "lie"
        ],
        [
          "concealed",
          "hid",
          "false",
          "mask",
          "masked",
          "convince",
          "suspect",
          "real",
          "cover",
          "conceal",
          "concealing"
        ]
      ]
    ],
    "matchExamples": [
      "He fabricated an excuse to conceal his identity from the host.",
      "She lied about the story, masking her real motive behind a flawless smile."
    ],
    "nonMatchExamples": [
      "She remembered how she had invented a false alibi years ago, then turned to her supper.",
      "He imagined how he could lie about his identity but kept reading instead."
    ],
    "mode": "F-sharp Phrygian",
    "duration": 62.5,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "wooden recorder"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, celloCredit, recorderCredit]
  },
  {
    "slug": "silver-on-the-balance",
    "title": "Silver on the Balance",
    "bpm": 68,
    "meter": "6/8",
    "beatUnit": "dotted quarter",
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 3,
    "tempo": "moderate",
    "genre": "medieval acoustic negotiating folk chamber",
    "texture": "Compounded finger plucks and harp queries, with a wooden recorder reply and deliberate breath pauses",
    "timbre": [
      "lute-like finger plucks",
      "gentle nimble harp",
      "wooden recorder",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "haggling",
      "negotiation",
      "commercial negotiation",
      "price bargaining",
      "terms of exchange"
    ],
    "settings": [
      "trading post",
      "merchant stall",
      "counting house",
      "market counter"
    ],
    "moods": [
      "mysterious",
      "peaceful",
      "tense"
    ],
    "styleTags": [
      "patient",
      "wry",
      "measured",
      "diplomatic",
      "intimate",
      "compound meter"
    ],
    "avoid": [
      "dance",
      "funeral",
      "battle",
      "chase"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "afternoon"
    ],
    "sceneFamily": "commercial-bargaining",
    "narrativeFunctions": [
      "price negotiation",
      "counteroffer",
      "striking an agreement",
      "calculated exchange"
    ],
    "emotionalArc": "A tentative opening offer, livelier reply, then guarded agreement.",
    "arrangement": "A: plucked alternating bass and tentative upper harp; B: recorder in answering phrases and freer guitar arpeggios; A-prime: a gentler harp counteroffer resolves the theme.",
    "movement": "Two lilting compound beats with hesitation between offers.",
    "environmentTags": [
      "coins",
      "merchandise",
      "scale weights",
      "trading counter"
    ],
    "scenePhrases": [
      "haggled over the price",
      "made a counteroffer for the goods",
      "merchant refused the proposed price"
    ],
    "sceneSignals": [
      [
        [
          "merchant",
          "vendor",
          "trader",
          "shopkeeper"
        ],
        [
          "price",
          "offer",
          "counteroffer",
          "terms",
          "bargain",
          "silver",
          "coins"
        ],
        [
          "haggled",
          "haggle",
          "bargained",
          "negotiated",
          "refused",
          "offered",
          "countered"
        ]
      ]
    ],
    "matchExamples": [
      "The trader countered her offer with a higher price, and she counted her silver again.",
      "The vendor bargained over the terms and refused to accept fewer coins."
    ],
    "nonMatchExamples": [
      "She remembered how they haggled over the price at last year’s fair and closed her journal.",
      "He imagined how he could bargain with the trader someday while resting peacefully."
    ],
    "mode": "G Dorian",
    "duration": 63.529,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "concert harp",
      "wooden recorder"
    ],
    "sampleCredits": [guitarCredit, harpCredit, recorderCredit]
  },
  {
    "slug": "stranger-at-the-door",
    "title": "Stranger at the Door",
    "bpm": 68,
    "meter": "4/4",
    "energy": 1,
    "intensity": 2,
    "tension": 3,
    "valence": 2,
    "tempo": "slow",
    "genre": "medieval acoustic uncanny chamber suspense",
    "texture": "A sparse guitar knocking figure under a hollow ocarina motif and sustained cello shadow",
    "timbre": [
      "hollow ocarina",
      "dry spaced plucks",
      "subdued cello",
      "glasslike harp",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "mysterious visitor",
      "suspicious stranger",
      "unexpected arrival",
      "unfamiliar intruder",
      "unwanted guest"
    ],
    "settings": [
      "doorstep",
      "doorway",
      "threshold",
      "inn entrance",
      "isolated cottage"
    ],
    "moods": [
      "mysterious",
      "tense",
      "dark"
    ],
    "styleTags": [
      "uneasy",
      "uncanny",
      "sparse",
      "anticipatory",
      "watchful",
      "quiet"
    ],
    "avoid": [
      "warm reunion",
      "festivity",
      "dance",
      "open combat",
      "funeral"
    ],
    "timeOfDay": [
      "evening",
      "night",
      "dusk"
    ],
    "sceneFamily": "suspicious-arrival",
    "narrativeFunctions": [
      "stranger appears unexpectedly",
      "evaluating a mysterious visitor",
      "uncertain intentions",
      "threshold suspense"
    ],
    "emotionalArc": "A knock breaks quiet, guarded curiosity advances, ending with unanswered suspense.",
    "arrangement": "A: guitar knocks and hollow ocarina; B: harp takes a clipped question while cello grows; A-prime: reduced ocarina with low unresolved echo.",
    "movement": "Slow pulse; suspenseful gaps after intermittent knocks.",
    "environmentTags": [
      "threshold",
      "door latch",
      "shadowed doorway",
      "knocking"
    ],
    "scenePhrases": [
      "unfamiliar figure at the threshold",
      "stranger knocked at the door",
      "unknown visitor stood in the doorway"
    ],
    "sceneSignals": [
      [
        [
          "stranger",
          "visitor",
          "unfamiliar",
          "unknown",
          "cloaked figure"
        ],
        [
          "door",
          "doorway",
          "threshold",
          "doorstep"
        ],
        [
          "knocked",
          "appeared",
          "stood",
          "arrived",
          "waited",
          "emerged"
        ]
      ]
    ],
    "matchExamples": [
      "An unknown visitor knocked on the door after dark, and the innkeeper froze.",
      "A cloaked figure stood at the threshold, waiting to be admitted."
    ],
    "nonMatchExamples": [
      "She remembered how a stranger knocked at the door many years ago and stirred her cup.",
      "He imagined how an unknown visitor might appear at the threshold one day."
    ],
    "mode": "A Harmonic minor",
    "duration": 70.588,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "ocarina",
      "concert harp"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, celloCredit, ocarinaCredit, harpCredit]
  },
  {
    "slug": "questions-in-the-dark",
    "title": "Questions in the Dark",
    "bpm": 84,
    "meter": "4/4",
    "energy": 2,
    "intensity": 3,
    "tension": 4,
    "valence": 2,
    "tempo": "moderate",
    "genre": "medieval acoustic interrogation tension chamber",
    "texture": "Low repeated bowed statements, austere harp ticks, breathy answering ocarina and infrequent soft drum",
    "timbre": [
      "low bowed strings",
      "thin plucked punctuation",
      "bare ocarina",
      "light darbuka pulse",
      "acoustic",
      "no vocals"
    ],
    "scenes": [
      "interrogation",
      "questioning a prisoner",
      "coercive interview",
      "pressing a witness",
      "demanding answers"
    ],
    "settings": [
      "guardroom",
      "interrogation room",
      "private chamber",
      "prison"
    ],
    "moods": [
      "tense",
      "dark",
      "mysterious"
    ],
    "styleTags": [
      "stern",
      "insistent",
      "cold",
      "claustrophobic",
      "restrained",
      "dramatic"
    ],
    "avoid": [
      "casual banter",
      "romance",
      "celebration",
      "escape",
      "battle"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "sceneFamily": "interrogation",
    "narrativeFunctions": [
      "demanding information",
      "questioning under pressure",
      "silent refusal",
      "exposing evasions"
    ],
    "emotionalArc": "An insistent question rises toward a strained answer and unresolved uncertainty.",
    "arrangement": "A: low cello figure over repeated harp ticks; B: ocarina answers while restrained drums mark selected moments; A-prime: long cello answers with sparser harp.",
    "movement": "Deliberate four-beat questions, irregular accents.",
    "environmentTags": [
      "guardroom",
      "closed door",
      "interior tension",
      "seated confrontation"
    ],
    "scenePhrases": [
      "interrogated the silent captive",
      "demanded answers from the prisoner",
      "pressed him to reveal the truth"
    ],
    "sceneSignals": [
      [
        [
          "interrogated",
          "interrogator",
          "questioned",
          "questioning",
          "pressed",
          "demanded"
        ],
        [
          "captive",
          "prisoner",
          "suspect",
          "witness"
        ],
        [
          "answer",
          "answers",
          "silence",
          "confession",
          "truth",
          "refused",
          "reveal"
        ]
      ]
    ],
    "matchExamples": [
      "The interrogator questioned the captive, demanding answers that the man refused to give.",
      "The captain pressed the suspect to reveal the truth, but received silence."
    ],
    "nonMatchExamples": [
      "He remembered how they interrogated the silent captive yesterday and put the report aside.",
      "She imagined how an interrogator might question a prisoner some day."
    ],
    "mode": "B Aeolian",
    "duration": 68.571,
    "currentSceneOnly": true,
    "instruments": [
      "concert harp",
      "bowed cello section",
      "ocarina",
      "darbuka"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, celloCredit, ocarinaCredit, percussionCredit]
  },
  {
    "slug": "stones-at-the-fork",
    "title": "Stones at the Fork",
    "bpm": 80,
    "meter": "5/4",
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 3,
    "tempo": "moderate",
    "genre": "medieval acoustic reflective decision chamber",
    "texture": "Two melodic paths over a lightly stepping guitar figure, moving between open fifths and sustained cello",
    "timbre": [
      "breathy wooden recorder",
      "soft guitar",
      "subtle cello",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "difficult choice",
      "crossroads decision",
      "moral dilemma",
      "weighing alternatives",
      "uncertain decision"
    ],
    "settings": [
      "crossroads",
      "fork in the road",
      "map table",
      "quiet roadside"
    ],
    "moods": [
      "mysterious",
      "peaceful",
      "adventure"
    ],
    "styleTags": [
      "reflective",
      "undecided",
      "thoughtful",
      "spacious",
      "measured",
      "asymmetric"
    ],
    "avoid": [
      "battle",
      "party",
      "chase",
      "jousting",
      "routine travel"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "sceneFamily": "choices-and-decisions",
    "narrativeFunctions": [
      "weighing options",
      "pausing over a difficult choice",
      "selecting a direction",
      "moral hesitation"
    ],
    "emotionalArc": "Thoughtfulness broadens into uncertainty, then resolves tentatively.",
    "arrangement": "A: guitar questions answered by recorder; B: cello supplies a warmer alternative phrase; A-prime: recorder returns in shorter answers while plucks grow more open.",
    "movement": "Five-beat turn with small pauses; contemplative rather than marching.",
    "environmentTags": [
      "forked path",
      "map",
      "decision point",
      "quiet open space"
    ],
    "scenePhrases": [
      "weighed the two possible courses",
      "stood at the fork unable to choose",
      "torn between the two choices"
    ],
    "sceneSignals": [
      [
        [
          "choice",
          "choices",
          "decision",
          "dilemma",
          "alternatives",
          "options"
        ],
        [
          "torn",
          "weighed",
          "pondered",
          "hesitated",
          "uncertain",
          "debated"
        ],
        [
          "choose",
          "decide",
          "decided",
          "considered",
          "must",
          "either",
          "whether"
        ]
      ]
    ],
    "matchExamples": [
      "He weighed his choices, torn between his duty and the promise he had made, unable to decide what came next.",
      "She considered the alternatives and hesitated; either decision would hurt someone."
    ],
    "nonMatchExamples": [
      "He remembered how he stood at the fork unable to choose as a child, then ate his breakfast.",
      "She imagined how she might be torn between choices one day and turned back to the page."
    ],
    "mode": "C Mixolydian",
    "duration": 67.5,
    "currentSceneOnly": true,
    "instruments": [
      "nylon-string guitar",
      "bowed cello section",
      "wooden recorder"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [guitarCredit, celloCredit, recorderCredit]
  },
  {
    "slug": "a-truth-behind-the-wall",
    "title": "A Truth Behind the Wall",
    "bpm": 72,
    "meter": "3/4",
    "energy": 2,
    "intensity": 2,
    "tension": 2,
    "valence": 4,
    "tempo": "moderate",
    "genre": "medieval acoustic revelation luminous chamber folk",
    "texture": "Clear harp melody with moments of withheld resonance; high wooden recorder and open cello fifths gradually enter",
    "timbre": [
      "ringing harp",
      "bright wooden recorder",
      "low bowed resonance",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "hidden revelation",
      "uncovering evidence",
      "revealing a secret",
      "discovery of hidden truth",
      "realization"
    ],
    "settings": [
      "concealed chamber",
      "secret compartment",
      "private study",
      "hidden alcove"
    ],
    "moods": [
      "mysterious",
      "magical",
      "adventure"
    ],
    "styleTags": [
      "luminous",
      "curious",
      "revelatory",
      "tentative wonder",
      "spacious",
      "focused"
    ],
    "avoid": [
      "battle",
      "chase",
      "festival",
      "casual conversation"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "sceneFamily": "hidden-revelation",
    "narrativeFunctions": [
      "uncovering proof",
      "reconstructing a hidden motive",
      "revealing concealed information",
      "understanding a mystery"
    ],
    "emotionalArc": "A hesitant search opens into astonishment, retaining a little ambiguity.",
    "arrangement": "A: plucked harp questions and sustained cello; B: brighter recorder revelation over wide harp intervals; A-prime: high harp fragments and lowered dynamic return.",
    "movement": "Steady triple meter with rising discovery phrases.",
    "environmentTags": [
      "concealed evidence",
      "hidden documents",
      "private study",
      "stone recess"
    ],
    "scenePhrases": [
      "uncovered the evidence of the betrayal",
      "discovered the hidden ledger",
      "the secret finally came to light"
    ],
    "sceneSignals": [
      [
        [
          "evidence",
          "ledger",
          "proof",
          "documents",
          "secret"
        ],
        [
          "hidden",
          "concealed",
          "buried",
          "forged",
          "betrayal"
        ],
        [
          "discovered",
          "uncovered",
          "found",
          "revealed",
          "realized",
          "opened"
        ]
      ]
    ],
    "matchExamples": [
      "She uncovered concealed documents that provided proof of the betrayal.",
      "He discovered a hidden ledger and realized the secret it had kept for years."
    ],
    "nonMatchExamples": [
      "She remembered how she discovered the hidden ledger years ago and continued her ordinary meal.",
      "He imagined how the secret might finally come to light and resumed his book."
    ],
    "mode": "F Lydian",
    "duration": 70.0,
    "currentSceneOnly": true,
    "instruments": [
      "concert harp",
      "bowed cello section",
      "wooden recorder"
    ],
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, celloCredit, recorderCredit]
  },
  {
    "slug": "the-silence-before-the-bell",
    "title": "The Silence Before the Bell",
    "bpm": 44,
    "meter": "2/2",
    "beatUnit": "half note",
    "energy": 1,
    "intensity": 2,
    "tension": 3,
    "valence": 2,
    "tempo": "slow",
    "genre": "medieval acoustic ominous ambient chamber",
    "texture": "Ringing harp notes separated by rests, dark cello pedals and intermittent hollow ocarina phrases",
    "timbre": [
      "low subdued cello",
      "sparse harp",
      "hollow ocarina",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "scenes": [
      "ominous silence",
      "unnatural quiet",
      "foreboding stillness",
      "waiting in suspense",
      "eerily silent surroundings"
    ],
    "settings": [
      "empty hall",
      "abandoned street",
      "silent courtyard",
      "deserted chamber"
    ],
    "moods": [
      "dark",
      "mysterious",
      "tense"
    ],
    "styleTags": [
      "ominous",
      "still",
      "bare",
      "haunting",
      "atmospheric",
      "minimal"
    ],
    "avoid": [
      "peaceful contemplation",
      "bustling market",
      "romance",
      "dance",
      "combat"
    ],
    "timeOfDay": [
      "dusk",
      "night",
      "evening"
    ],
    "sceneFamily": "ominous-stillness",
    "narrativeFunctions": [
      "sensing absence of expected sound",
      "waiting for something ominous",
      "noticing a threatening hush",
      "anticipatory dread"
    ],
    "emotionalArc": "Deep suspended stillness, a brief hollow answer, then a renewed uneasy hush.",
    "arrangement": "A: low cello pedals under solitary harp notes; B: distant ocarina enters into wider harmonic spaces; A-prime: almost unaccompanied cello notes returned to silence.",
    "movement": "Very slow half-note breath, generous rests.",
    "environmentTags": [
      "empty corridor",
      "no wind",
      "darkness",
      "unsettling silence"
    ],
    "scenePhrases": [
      "an unnatural silence fell over the hall",
      "the silence felt ominous",
      "the eeriness of the deserted street"
    ],
    "sceneSignals": [
      [
        [
          "silent",
          "silence",
          "quiet",
          "stillness",
          "hush"
        ],
        [
          "unnatural",
          "unnaturally",
          "ominous",
          "eerie",
          "foreboding",
          "unsettling",
          "threatening"
        ],
        [
          "hall",
          "street",
          "courtyard",
          "room",
          "village",
          "chamber",
          "corridor"
        ]
      ]
    ],
    "matchExamples": [
      "An eerie hush hung over the deserted courtyard; even the birds had gone silent.",
      "The village street was unnaturally quiet and the stillness felt threatening."
    ],
    "nonMatchExamples": [
      "She remembered how an unnatural silence fell over the hall long ago, then laughed at the memory.",
      "He imagined how the eerie hush might fall over the room but nothing happened."
    ],
    "mode": "D Phrygian",
    "duration": 65.455,
    "currentSceneOnly": true,
    "instruments": [
      "concert harp",
      "bowed cello section",
      "ocarina"
    ],
    "sampleCredits": [harpCredit, celloCredit, ocarinaCredit]
  },
  {
    "slug": "the-first-spark",
    "title": "The First Spark",
    "bpm": 84,
    "meter": "4/4",
    "mode": "D Dorian",
    "duration": 68.571,
    "energy": 2,
    "intensity": 2,
    "tension": 1,
    "valence": 4,
    "tempo": "moderate",
    "genre": "medieval-inspired apprentice chamber folk",
    "moods": [
      "magical",
      "peaceful",
      "adventure"
    ],
    "scenes": [
      "first successful spell",
      "magical apprenticeship",
      "learning magic",
      "spell practice"
    ],
    "settings": [
      "spell classroom",
      "wizard academy",
      "practice chamber",
      "training alcove"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "styleTags": [
      "curious",
      "delicate",
      "patient",
      "tentative",
      "ascending motif",
      "encouraging"
    ],
    "avoid": [
      "battle",
      "chase",
      "menace",
      "funeral",
      "dark ritual"
    ],
    "scenePhrases": [
      "managed his first spell",
      "held a spark between his fingers",
      "practised a simple cantrip",
      "the fledgling mage cast again"
    ],
    "sceneSignals": [
      [
        [
          "apprentice",
          "novice",
          "student",
          "pupil",
          "beginner"
        ],
        [
          "magic",
          "spell",
          "cantrip",
          "sorcery",
          "enchantment"
        ],
        [
          "practised",
          "practiced",
          "tried",
          "learned",
          "concentrated",
          "succeeded",
          "managed",
          "attempted"
        ]
      ]
    ],
    "sceneFamily": "wonder / learning",
    "narrativeFunctions": [
      "skill acquisition",
      "small breakthrough",
      "curiosity",
      "confidence building"
    ],
    "emotionalArc": [
      "uncertainty",
      "focused curiosity",
      "delight at progress",
      "renewed resolve"
    ],
    "arrangement": "Recorder question motifs over light guitar and low cello; harp answers in a sparser bridge; returns to recorder with a higher variation and harp countertones.",
    "movement": "Moderate conversational gesture, progressively open and rising, with gentle phrase gaps.",
    "environmentTags": [
      "academy",
      "practice room",
      "magical instruction",
      "indoor",
      "study",
      "teacher and student"
    ],
    "matchExamples": [
      "The novice concentrated on the spell until a small light warmed her hand. Her teacher nodded.",
      "The pupil tried the cantrip again and laughed when it finally worked."
    ],
    "nonMatchExamples": [
      "She remembered how the novice practised a simple cantrip long ago. She turned the page quietly.",
      "He imagined how the fledgling mage cast again. He returned to his book."
    ],
    "texture": "Soft picked guitar over restrained cello; curious recorder lines answered by harp in a contrasting middle section.",
    "timbre": [
      "rounded recorder",
      "plucked guitar",
      "ringing harp strings",
      "sustained warm cello",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "wooden recorder",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, harpCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "vault-of-living-glass",
    "title": "Vault of Living Glass",
    "bpm": 64,
    "meter": "3/4",
    "mode": "F Lydian",
    "duration": 67.5,
    "energy": 1,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "slow",
    "genre": "medieval-inspired luminous wonder chamber ambient",
    "moods": [
      "magical",
      "peaceful",
      "mysterious"
    ],
    "scenes": [
      "entering an enchanted hall",
      "architectural awe",
      "wonder at impossible architecture",
      "marvelling at magical splendor"
    ],
    "settings": [
      "enchanted hall",
      "palace of wonders",
      "vaulted sanctuary",
      "magical gallery"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "luminous",
      "vast",
      "ethereal",
      "reverent",
      "suspended",
      "awe",
      "lydian color"
    ],
    "avoid": [
      "pursuit",
      "combat",
      "horror",
      "grief",
      "market"
    ],
    "scenePhrases": [
      "stared up at the impossible vault",
      "ceiling shone with living glass",
      "the vast enchanted hall opened before them",
      "gazed in wonder at the floating arches"
    ],
    "sceneSignals": [
      [
        [
          "hall",
          "vault",
          "gallery",
          "ceiling",
          "arches"
        ],
        [
          "enchanted",
          "floating",
          "impossible",
          "shimmering",
          "glowing"
        ],
        [
          "marvelled",
          "marveled",
          "gazed",
          "stared",
          "awestruck",
          "wonder"
        ]
      ]
    ],
    "sceneFamily": "wonder / marvel",
    "narrativeFunctions": [
      "visual revelation",
      "discovery",
      "sense of scale",
      "quiet awe"
    ],
    "emotionalArc": [
      "stillness",
      "growing amazement",
      "radiance",
      "reverence"
    ],
    "arrangement": "Harp outlines raising Lydian fourths, cello holds broad pillars; ocarina carries the bridge, returning harp melody brightened by octave echoes.",
    "movement": "Floating, expansive three-beat gestures with room for silence.",
    "environmentTags": [
      "grand architecture",
      "vast interior",
      "magical light",
      "enchanted building",
      "open space",
      "awe"
    ],
    "matchExamples": [
      "They stared in wonder at the glowing ceiling, a vast hall whose pillars floated above the floor.",
      "She gazed at the impossible arches with her mouth open as the gallery shimmered."
    ],
    "nonMatchExamples": [
      "She remembered how she stared up at the impossible vault. She went back to her reading.",
      "He imagined how the vast enchanted hall opened before them. He returned to his book."
    ],
    "texture": "Open, ringing harp chords and suspended cello, with hollow ocarina breathing over a spacious bridge.",
    "timbre": [
      "resonant harp",
      "breathy ocarina",
      "broad cello",
      "natural decay",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "concert harp",
      "ocarina",
      "bowed cello section"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, ocarinaCredit, celloCredit]
  },
  {
    "slug": "the-veil-stirs",
    "title": "The Veil Stirs",
    "bpm": 56,
    "meter": "3/4",
    "mode": "E Phrygian",
    "duration": 64.286,
    "energy": 1,
    "intensity": 2,
    "tension": 4,
    "valence": 2,
    "tempo": "slow",
    "genre": "medieval-inspired spectral chamber suspense",
    "moods": [
      "mysterious",
      "dark",
      "magical"
    ],
    "scenes": [
      "apparition materializing",
      "encountering a ghost",
      "supernatural presence",
      "spirit visitation"
    ],
    "settings": [
      "haunted chamber",
      "ancestral crypt",
      "dim corridor",
      "moonlit doorway"
    ],
    "timeOfDay": [
      "evening",
      "night"
    ],
    "styleTags": [
      "spectral",
      "unsettling",
      "hollow",
      "phrygian",
      "sparse",
      "cold"
    ],
    "avoid": [
      "festival",
      "comic banter",
      "romance",
      "market",
      "combat"
    ],
    "scenePhrases": [
      "a ghostly figure appeared in the doorway",
      "the spirit materialized before her",
      "the apparition rose from the mist",
      "the dead spoke with a hollow voice"
    ],
    "sceneSignals": [
      [
        [
          "ghost",
          "specter",
          "spectre",
          "apparition",
          "spirit",
          "phantom"
        ],
        [
          "appeared",
          "materialized",
          "materialised",
          "manifested",
          "emerged",
          "hovered",
          "floated",
          "stood"
        ],
        [
          "mist",
          "pale",
          "translucent",
          "shadow",
          "hollow",
          "spectral",
          "cold"
        ]
      ]
    ],
    "sceneFamily": "wonder / supernatural encounter",
    "narrativeFunctions": [
      "uncanny revelation",
      "spiritual visitation",
      "suspense",
      "unexplained presence"
    ],
    "emotionalArc": [
      "dread",
      "watchful stillness",
      "uncanny fascination",
      "unresolved unease"
    ],
    "arrangement": "Close ocarina phrases lean on the flattened second above low cello and icy harp; cello speaks across the bridge and the wind returns with altered intervals.",
    "movement": "Uneven, hesitant three-beat pulse, long pauses and restrained tension.",
    "environmentTags": [
      "haunted",
      "ghostly",
      "night",
      "mist",
      "dim interior",
      "afterlife",
      "supernatural encounter"
    ],
    "matchExamples": [
      "A pale phantom emerged through the mist, its hollow face turning toward her.",
      "The translucent apparition hovered above the stone floor as the room grew cold."
    ],
    "nonMatchExamples": [
      "She remembered how the spirit materialized before her years ago. She resumed reading.",
      "He imagined how the apparition rose from the mist. He turned the page."
    ],
    "texture": "Phrygian-inflected hollow wind over long dark cello pedals and occasional fragile harp plucks.",
    "timbre": [
      "low sustained cello",
      "hollow ocarina",
      "sparse harp",
      "cold modal color",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "instruments": [
      "ocarina",
      "bowed cello section",
      "concert harp"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [ocarinaCredit, celloCredit, harpCredit]
  },
  {
    "slug": "the-empty-chair",
    "title": "The Empty Chair",
    "bpm": 56,
    "meter": "4/4",
    "mode": "B Aeolian",
    "duration": 68.571,
    "energy": 1,
    "intensity": 2,
    "tension": 2,
    "valence": 1,
    "tempo": "slow",
    "genre": "medieval-inspired intimate chamber lament",
    "moods": [
      "sad",
      "peaceful",
      "dark"
    ],
    "scenes": [
      "mourning bereavement alone",
      "grieving a loved one",
      "private sorrow",
      "absence of the departed"
    ],
    "settings": [
      "bereaved household",
      "empty bedroom",
      "vacant chair",
      "private hearth"
    ],
    "timeOfDay": [
      "morning",
      "evening",
      "night"
    ],
    "styleTags": [
      "bereft",
      "intimate",
      "warm but fragile",
      "elegiac",
      "slow falling phrases",
      "restrained"
    ],
    "avoid": [
      "festival",
      "celebration",
      "banter",
      "active battle",
      "pursuit"
    ],
    "scenePhrases": [
      "sat beside the empty chair and wept",
      "could not bear his absence",
      "clutched her late husbands cloak",
      "the silence left by her death"
    ],
    "sceneSignals": [
      [
        [
          "late husband",
          "late wife",
          "deceased",
          "departed",
          "dead mother",
          "dead father",
          "died"
        ],
        [
          "absence",
          "empty chair",
          "belongings",
          "cloak",
          "bed",
          "portrait"
        ],
        [
          "wept",
          "mourned",
          "cried",
          "sobbed",
          "missed",
          "grieved"
        ]
      ]
    ],
    "sceneFamily": "emotion / bereavement",
    "narrativeFunctions": [
      "grieving absence",
      "emotional release",
      "private mourning",
      "loss processing"
    ],
    "emotionalArc": [
      "numbness",
      "aching longing",
      "gentle release",
      "quiet resignation"
    ],
    "arrangement": "Slow falling cello melody over two sparse guitar notes per measure; harp takes the exposed bridge; cello returns with small harp echoes.",
    "movement": "Weighty unhurried pulse and long trailing gaps.",
    "environmentTags": [
      "absence",
      "hearth",
      "private room",
      "mourning",
      "quiet interior",
      "loss",
      "memory of loved one"
    ],
    "matchExamples": [
      "She grieved for her deceased husband, pressing his cloak to her chest beside the empty chair.",
      "He wept over the portrait of his late wife, unable to bear the quiet room."
    ],
    "nonMatchExamples": [
      "She remembered how she sat beside the empty chair and wept many winters ago. She read on.",
      "He imagined how he could not bear his absence. He returned to the book."
    ],
    "texture": "Low cello lament, open guitar intervals, and a fragile harp bridge with soft decays.",
    "timbre": [
      "mournful cello",
      "fingerpicked nylon guitar",
      "delicate harp chimes",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "bowed cello section",
      "concert harp",
      "nylon-string guitar"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [celloCredit, harpCredit, guitarCredit]
  },
  {
    "slug": "the-mending-morning",
    "title": "The Mending Morning",
    "bpm": 76,
    "meter": "4/4",
    "mode": "C Ionian",
    "duration": 63.158,
    "energy": 2,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "moderate",
    "genre": "medieval-inspired hopeful restorative pastoral folk",
    "moods": [
      "peaceful",
      "joyful",
      "romantic"
    ],
    "scenes": [
      "renewed hope",
      "recovering after hardship",
      "choosing to try again",
      "recovering courage"
    ],
    "settings": [
      "sheltered garden",
      "quiet bedroom",
      "morning threshold",
      "resting place"
    ],
    "timeOfDay": [
      "dawn",
      "morning",
      "day"
    ],
    "styleTags": [
      "restorative",
      "hopeful",
      "warm",
      "lilting",
      "resilient",
      "gradually brightening"
    ],
    "avoid": [
      "funeral",
      "horror",
      "chase",
      "battle",
      "treachery"
    ],
    "scenePhrases": [
      "hope returned to her heart",
      "found the courage to begin again",
      "for the first time he believed he could heal",
      "a new beginning lay before them"
    ],
    "sceneSignals": [
      [
        [
          "hope",
          "courage",
          "resolve",
          "faith",
          "optimism"
        ],
        [
          "returned",
          "renewed",
          "found",
          "rekindled",
          "restored",
          "grew",
          "began"
        ],
        [
          "again",
          "begin",
          "heal",
          "recover",
          "future",
          "tomorrow",
          "chance"
        ]
      ]
    ],
    "sceneFamily": "emotion / renewed hope",
    "narrativeFunctions": [
      "resilience",
      "renewed purpose",
      "recovery",
      "optimistic change"
    ],
    "emotionalArc": [
      "weariness",
      "softening",
      "hope blossoms",
      "quiet forward intention"
    ],
    "arrangement": "Harp leads a gently rising motif above guitar and cello; recorder carries a higher, brighter bridge; harp returns with wind echoes.",
    "movement": "Measured and progressively hopeful with a gentle walking buoyancy.",
    "environmentTags": [
      "new beginning",
      "morning",
      "safe place",
      "emotional recovery",
      "fresh air",
      "quiet optimism"
    ],
    "matchExamples": [
      "Hope returned after months of hardship; she knew she could begin again tomorrow.",
      "He found the courage to heal at last, his resolve growing as the future seemed possible."
    ],
    "nonMatchExamples": [
      "She remembered how hope returned to her heart years ago. She went back to her reading.",
      "He imagined how a new beginning lay before them. He turned the page quietly."
    ],
    "texture": "Warm guitar and cello underpin rolling harp, opening into an airy recorder bridge.",
    "timbre": [
      "warm picked guitar",
      "ringing harp",
      "soft recorder",
      "rounded bowed cello",
      "acoustic",
      "no vocals",
      "no percussion"
    ],
    "instruments": [
      "concert harp",
      "wooden recorder",
      "nylon-string guitar",
      "bowed cello section"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, recorderCredit, guitarCredit, celloCredit]
  },
  {
    "slug": "the-splintered-emblem",
    "title": "The Splintered Emblem",
    "bpm": 68,
    "meter": "5/4",
    "mode": "D Aeolian",
    "duration": 70.588,
    "energy": 1,
    "intensity": 3,
    "tension": 3,
    "valence": 1,
    "tempo": "slow",
    "genre": "medieval-inspired defeated chamber lament",
    "moods": [
      "sad",
      "dark",
      "mysterious"
    ],
    "scenes": [
      "shattered dream",
      "devastating failure",
      "losing a cherished heirloom",
      "despair over defeat"
    ],
    "settings": [
      "abandoned workroom",
      "ruined project",
      "silent hall",
      "solitary retreat"
    ],
    "timeOfDay": [
      "day",
      "evening",
      "night"
    ],
    "styleTags": [
      "defeated",
      "elegiac",
      "unresolved",
      "asymmetric meter",
      "somber",
      "weary"
    ],
    "avoid": [
      "victory",
      "festival",
      "combat now",
      "romance",
      "comedy"
    ],
    "scenePhrases": [
      "the cherished heirloom lay shattered",
      "his dream had crumbled to dust",
      "she wept over the broken token",
      "the prize slipped from his grasp forever"
    ],
    "sceneSignals": [
      [
        [
          "heirloom",
          "token",
          "dream",
          "ambition",
          "treasure",
          "relic",
          "prize"
        ],
        [
          "shattered",
          "destroyed",
          "crushed",
          "broken",
          "ruined",
          "lost"
        ],
        [
          "despair",
          "sorrow",
          "wept",
          "failure",
          "defeat",
          "grief",
          "dismay"
        ]
      ]
    ],
    "sceneFamily": "emotion / defeat and loss",
    "narrativeFunctions": [
      "failure",
      "mourning a lost object or goal",
      "disappointment",
      "aftermath"
    ],
    "emotionalArc": [
      "shock",
      "dismay",
      "descending resolve",
      "quiet acceptance"
    ],
    "arrangement": "Five-beat cello sighs over sparse harp and soft picked guitar; ominous ocarina bridge answers; cello returns with an altered last contour.",
    "movement": "Deliberately uneven, 5/4 with pauses and reluctant forward steps.",
    "environmentTags": [
      "shattered possessions",
      "loss of goal",
      "failed endeavor",
      "emotion",
      "private distress",
      "quiet aftermath"
    ],
    "matchExamples": [
      "He wept in despair at the destroyed heirloom that could never be replaced.",
      "She sat in sorrow amid her ruined work, the dream now crushed."
    ],
    "nonMatchExamples": [
      "She remembered how the cherished heirloom lay shattered. She resumed her reading.",
      "He imagined how his dream had crumbled to dust. He returned to his book."
    ],
    "texture": "Falling bowed phrases, irregular long-short plucked support, and dark hollow wind.",
    "timbre": [
      "melancholy cello",
      "subdued harp strings",
      "soft guitar bass",
      "ghostly ocarina",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "bowed cello section",
      "ocarina",
      "concert harp",
      "nylon-string guitar"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [celloCredit, ocarinaCredit, harpCredit, guitarCredit]
  },
  {
    "slug": "a-window-far-from-home",
    "title": "A Window Far from Home",
    "bpm": 67,
    "meter": "3/4",
    "mode": "G Dorian",
    "duration": 64.478,
    "energy": 1,
    "intensity": 2,
    "tension": 1,
    "valence": 2,
    "tempo": "slow",
    "genre": "medieval-inspired homesick chamber ballad",
    "moods": [
      "sad",
      "peaceful",
      "romantic"
    ],
    "scenes": [
      "homesickness",
      "missing home",
      "longing for family far away",
      "exile nostalgia"
    ],
    "settings": [
      "foreign lodging",
      "remote camp",
      "unfamiliar town",
      "distant window"
    ],
    "timeOfDay": [
      "evening",
      "night",
      "morning"
    ],
    "styleTags": [
      "yearning",
      "nostalgic",
      "folk ballad",
      "gentle triple",
      "lonely",
      "tender"
    ],
    "avoid": [
      "festivity",
      "active combat",
      "pursuit",
      "horror",
      "reunion happening"
    ],
    "scenePhrases": [
      "longed for his distant home",
      "yearned to see her family again",
      "he was homesick for the village",
      "wished she were back by her own hearth"
    ],
    "sceneSignals": [
      [
        [
          "home",
          "family",
          "mother",
          "father",
          "village",
          "homeland"
        ],
        [
          "missed",
          "longed",
          "yearned",
          "homesick",
          "wished"
        ],
        [
          "far",
          "distant",
          "away",
          "exile",
          "foreign",
          "unfamiliar",
          "return"
        ]
      ]
    ],
    "sceneFamily": "emotion / homesickness",
    "narrativeFunctions": [
      "nostalgia",
      "longing",
      "distance from loved ones",
      "quiet separation"
    ],
    "emotionalArc": [
      "loneliness",
      "soft remembered warmth",
      "ache",
      "patient longing"
    ],
    "arrangement": "Recorder ballad with harp rocking softly and cello underpinning; guitar takes the plainer answering bridge, then recorder returns with varied upward sighs.",
    "movement": "A tender, measured triple-meter sway, neither dance nor march.",
    "environmentTags": [
      "foreign lodging",
      "far from home",
      "winter evening",
      "exile",
      "window",
      "nostalgic private moment"
    ],
    "matchExamples": [
      "Far from home in a foreign village, she missed her family more than she could say.",
      "He yearned to return to his distant homeland as the unfamiliar town went dark."
    ],
    "nonMatchExamples": [
      "She remembered how she longed for his distant home years ago. She went back to her book.",
      "He imagined how he was homesick for the village. He returned to his book."
    ],
    "texture": "Yearning recorder arcs over resonant harp and cello; the bridge changes to softly picked guitar.",
    "timbre": [
      "wooden recorder",
      "gentle harp",
      "warm low strings",
      "picked nylon guitar",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "wooden recorder",
      "nylon-string guitar",
      "concert harp",
      "bowed cello section"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, guitarCredit, harpCredit, celloCredit]
  },
  {
    "slug": "arms-across-the-threshold",
    "title": "Arms Across the Threshold",
    "bpm": 90,
    "meter": "6/8",
    "mode": "C Mixolydian",
    "beatUnit": "dotted quarter",
    "duration": 64.0,
    "energy": 3,
    "intensity": 2,
    "tension": 1,
    "valence": 5,
    "tempo": "moderate",
    "genre": "medieval-inspired reunion folk chamber dance",
    "moods": [
      "joyful",
      "romantic",
      "peaceful"
    ],
    "scenes": [
      "emotional reunion",
      "returning loved one",
      "embracing after separation",
      "homecoming reunion"
    ],
    "settings": [
      "doorway reunion",
      "family threshold",
      "homecoming courtyard",
      "village gate"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "styleTags": [
      "embracing",
      "buoyant",
      "warm",
      "relieved",
      "gentle compound pulse",
      "heartfelt"
    ],
    "avoid": [
      "funeral",
      "battle",
      "pursuit",
      "betrayal",
      "horror"
    ],
    "scenePhrases": [
      "embraced after years apart",
      "ran into her brothers arms",
      "welcomed the long absent traveler home",
      "at last they were reunited"
    ],
    "sceneSignals": [
      [
        [
          "reunited",
          "returned",
          "homecoming",
          "came back",
          "long absent"
        ],
        [
          "embraced",
          "hugged",
          "kissed",
          "held",
          "clasped",
          "ran"
        ],
        [
          "family",
          "friends",
          "brother",
          "sister",
          "mother",
          "father",
          "lover",
          "beloved",
          "tears"
        ]
      ]
    ],
    "sceneFamily": "emotion / reunion",
    "narrativeFunctions": [
      "reunion",
      "joyful arrival",
      "healing through connection",
      "relief"
    ],
    "emotionalArc": [
      "tentative recognition",
      "rush of affection",
      "warm happiness",
      "settled relief"
    ],
    "arrangement": "Lilting recorder and guitar in compound meter with cello support; harp takes the bridge and tambourine accents lift the reunited return without constant percussion.",
    "movement": "Bright two-beat lilting sway with supple triplet gestures.",
    "environmentTags": [
      "homecoming",
      "family",
      "doorway",
      "reunited friends",
      "welcome",
      "embrace",
      "happy tears"
    ],
    "matchExamples": [
      "Her brother returned, and the family embraced beneath the doorway with joyful tears.",
      "The friends were reunited at last and hugged each other tightly."
    ],
    "nonMatchExamples": [
      "She remembered how at last they were reunited. She turned the page quietly.",
      "He imagined how they embraced after years apart. He went back to his book."
    ],
    "texture": "Rolling compound guitar and recorder melody, harp-led bridge and occasional dry hand drums.",
    "timbre": [
      "nimble recorder",
      "picked guitar",
      "harp countervoice",
      "bowed cello",
      "light tambourine",
      "soft darbuka",
      "acoustic",
      "no vocals"
    ],
    "instruments": [
      "wooden recorder",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section",
      "darbuka",
      "tambourine"
    ],
    "currentSceneOnly": true,
    "sampleCredits": [recorderCredit, harpCredit, guitarCredit, celloCredit, percussionCredit]
  },
  {
    "slug": "between-two-breaths",
    "title": "Between Two Breaths",
    "bpm": 54,
    "meter": "4/4",
    "mode": "A Dorian",
    "duration": 71.111,
    "energy": 1,
    "intensity": 1,
    "tension": 1,
    "valence": 3,
    "tempo": "slow",
    "genre": "medieval-inspired contemplative acoustic chamber ambient",
    "moods": [
      "peaceful",
      "mysterious",
      "sad"
    ],
    "scenes": [
      "solitary meditation",
      "settling the mind",
      "introspection alone",
      "reflecting on personal choices"
    ],
    "settings": [
      "secluded alcove",
      "quiet chamber",
      "solitary retreat",
      "small hermitage"
    ],
    "timeOfDay": [
      "dawn",
      "evening",
      "night"
    ],
    "styleTags": [
      "meditative",
      "minimal",
      "still",
      "introspective",
      "balanced",
      "patient"
    ],
    "avoid": [
      "action",
      "battle",
      "chase",
      "comedy",
      "festival"
    ],
    "scenePhrases": [
      "sat alone and cleared his mind",
      "listened to the rhythm of her breathing",
      "retreated into silent contemplation",
      "sat motionless in quiet meditation"
    ],
    "sceneSignals": [
      [
        [
          "alone",
          "solitude",
          "solitary",
          "by herself",
          "by himself"
        ],
        [
          "meditated",
          "reflected",
          "contemplated",
          "pondered",
          "stilled"
        ],
        [
          "breathing",
          "breath",
          "thoughts",
          "mind",
          "silence",
          "stillness"
        ]
      ]
    ],
    "sceneFamily": "emotion / contemplation",
    "narrativeFunctions": [
      "introspection",
      "mindfulness",
      "personal reflection",
      "pause"
    ],
    "emotionalArc": [
      "stillness",
      "gentle questioning",
      "clarity",
      "balanced calm"
    ],
    "arrangement": "Widely spaced harp and two-note guitar with low cello; cello takes the unhurried bridge, then harp resumes its motif with a soft bowed echo.",
    "movement": "Spacious measured pulse with significant breathing room.",
    "environmentTags": [
      "solitude",
      "quiet chamber",
      "meditation",
      "no dialogue",
      "mindfulness",
      "still air",
      "reflection"
    ],
    "matchExamples": [
      "Alone in the quiet alcove, she meditated until her breathing slowed and her thoughts cleared.",
      "He pondered his thoughts in solitude, letting the silence settle around him."
    ],
    "nonMatchExamples": [
      "She remembered how she sat motionless in quiet meditation. She returned to her book.",
      "He imagined how he retreated into silent contemplation. He read the next page."
    ],
    "texture": "Spaced harp plucks, gentle guitar, and low cello phrases with ample silence.",
    "timbre": [
      "natural ringing harp",
      "soft guitar",
      "sustained low cello",
      "quiet decays",
      "acoustic",
      "no percussion",
      "no vocals"
    ],
    "instruments": [
      "concert harp",
      "bowed cello section",
      "nylon-string guitar"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [harpCredit, celloCredit, guitarCredit]
  },
  {
    "slug": "the-crown-of-morning",
    "title": "The Crown of Morning",
    "bpm": 104,
    "meter": "4/4",
    "mode": "A Ionian",
    "duration": 64.615,
    "energy": 4,
    "intensity": 3,
    "tension": 1,
    "valence": 5,
    "tempo": "upbeat",
    "genre": "medieval-inspired restrained heroic chamber procession",
    "moods": [
      "joyful",
      "epic",
      "adventure"
    ],
    "scenes": [
      "achievement recognized",
      "triumphant return",
      "public victory celebration",
      "honor after completing a quest"
    ],
    "settings": [
      "celebrating courtyard",
      "victory hall",
      "honor ceremony",
      "triumphal gathering"
    ],
    "timeOfDay": [
      "morning",
      "day",
      "evening"
    ],
    "styleTags": [
      "triumphant",
      "bright",
      "heroic",
      "majestic",
      "simple march",
      "earned success"
    ],
    "avoid": [
      "battle underway",
      "funeral",
      "fear",
      "pursuit",
      "stealth"
    ],
    "scenePhrases": [
      "raised the prize in triumph",
      "cheered the heroes triumphant return",
      "celebrated the completion of the quest",
      "their hard won victory was at last celebrated"
    ],
    "sceneSignals": [
      [
        [
          "victory",
          "triumph",
          "achievement",
          "quest",
          "won",
          "success"
        ],
        [
          "celebrated",
          "cheered",
          "honored",
          "honoured",
          "applauded",
          "acclaimed",
          "hailed"
        ],
        [
          "heroes",
          "champion",
          "companions",
          "crowd",
          "villagers",
          "prize",
          "reward"
        ]
      ]
    ],
    "sceneFamily": "emotion / triumph",
    "narrativeFunctions": [
      "goal completion",
      "earned achievement",
      "public recognition",
      "relief after challenge"
    ],
    "emotionalArc": [
      "expectation",
      "rising confidence",
      "celebratory crest",
      "satisfied resolution"
    ],
    "arrangement": "Confident recorder motif over firm guitar and bowed cello; harp-led middle with sparse hand drum, then full return with stronger accents and answering harp.",
    "movement": "Firm duple procession, not an aggressive action pulse.",
    "environmentTags": [
      "victory celebration",
      "public recognition",
      "completed quest",
      "cheering crowds",
      "honor",
      "ceremony"
    ],
    "matchExamples": [
      "The villagers cheered the champions as they celebrated the victory in the courtyard.",
      "The companions were honored by the crowd for completing the quest and received their reward."
    ],
    "nonMatchExamples": [
      "She remembered how they raised the prize in triumph. She went back to reading.",
      "He imagined how they celebrated the completion of the quest. He turned the page."
    ],
    "texture": "Bright recorder arches, firm warm guitar, resonant bowed cello and answering harp over restrained hand percussion.",
    "timbre": [
      "bright wooden recorder",
      "active guitar",
      "harp",
      "bowed cello",
      "soft hand drum",
      "acoustic",
      "no vocals"
    ],
    "instruments": [
      "wooden recorder",
      "concert harp",
      "nylon-string guitar",
      "bowed cello section",
      "darbuka"
    ],
    "currentSceneOnly": true,
    "beatUnit": "quarter note",
    "sampleCredits": [recorderCredit, harpCredit, guitarCredit, celloCredit, percussionCredit]
  },
{
  "slug": "between-the-tides",
  "title": "Between the Tides",
  "bpm": 62,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "D Dorian",
  "duration": 61.935,
  "energy": 2,
  "intensity": 2,
  "tension": 2,
  "valence": 3,
  "tempo": "slow",
  "genre": "medieval coastal walking chamber folk",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "clear resonant harp plucks",
    "rounded finger-plucked string attacks",
    "warm bowed sonorities",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Alternating harp figures and softly grounded strings over a tide-like rolling step.",
  "moods": [
    "adventure",
    "peaceful",
    "mysterious"
  ],
  "scenes": [
    "crossing an exposed tidal causeway",
    "walking to a tidal island",
    "reaching an island during ebb tide"
  ],
  "settings": [
    "tidal causeway",
    "intertidal sandbar",
    "sea-washed stones",
    "tidal island footpath"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "measured",
    "salt-air",
    "patient",
    "coastal",
    "exploratory",
    "pastoral",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "storm at sea",
    "swimming",
    "sea battle",
    "ferry crossing",
    "funeral"
  ],
  "scenePhrases": [
    "crossed the exposed tidal causeway",
    "followed the stones at low tide",
    "walked the sandbar toward the island",
    "crossed before the tide returned"
  ],
  "sceneSignals": [
    [
      [
        "tidal causeway",
        "sandbar",
        "sea-washed stones",
        "intertidal causeway"
      ],
      [
        "low tide",
        "ebb tide",
        "tide returned",
        "retreating tide"
      ],
      [
        "crossed",
        "walked",
        "followed",
        "stepped"
      ]
    ]
  ],
  "sceneFamily": "tidal causeway crossing",
  "narrativeFunctions": [
    "time-limited passage",
    "progress across exposed seabed",
    "quiet wonder",
    "reaching distant land"
  ],
  "environmentTags": [
    "coast",
    "sea-washed stones",
    "shallow seawater",
    "ebb tide",
    "salt air"
  ],
  "movement": "steady unhurried steps with a slow rolling undertow",
  "emotionalArc": "caution → openness → arrival",
  "arrangement": "A: repeated harp rise over low strings; B: wider intervals and brighter descending turns; A′: return to the tide figure with lower resolving notes.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They crossed the exposed tidal causeway while the sea lay at low tide, boots clicking on wet stones.",
    "She followed the stones at low tide across the sandbar, walking carefully toward the tidal island."
  ],
  "nonMatchExamples": [
    "He remembered how they crossed the exposed tidal causeway years ago. Now he studied the page in his room.",
    "She imagined how she might walk the sandbar toward the island at low tide. The warm hearth held her attention."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit, celloCredit]
},
{
  "slug": "the-white-expanse",
  "title": "The White Expanse",
  "bpm": 76,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "A Aeolian",
  "duration": 63.158,
  "energy": 2,
  "intensity": 3,
  "tension": 3,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval austere desert chamber",
  "instruments": [
    "bowed cello section",
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "warm bowed sonorities",
    "clear resonant harp plucks",
    "rounded finger-plucked string attacks",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Long cello tones alternate with spare dry plucks and isolated higher answers.",
  "moods": [
    "adventure",
    "mysterious",
    "tense"
  ],
  "scenes": [
    "walking across a dry salt pan",
    "salt-flat navigation",
    "crossing a crystallized lakebed"
  ],
  "settings": [
    "white salt flats",
    "dry salt lake",
    "salt-crusted basin",
    "salt pan"
  ],
  "timeOfDay": [
    "day",
    "afternoon"
  ],
  "styleTags": [
    "stark",
    "expansive",
    "dry",
    "restrained",
    "endurance",
    "desolate",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "sandstorm",
    "city market",
    "snowfall",
    "sea battle",
    "festival"
  ],
  "scenePhrases": [
    "crossed the white salt flats",
    "trudged over the salt pan",
    "followed the salt crust across the basin",
    "walked the crystallized lakebed"
  ],
  "sceneSignals": [
    [
      [
        "salt flat",
        "salt flats",
        "salt pan",
        "salt crust",
        "salt-crusted basin",
        "crystallized lakebed"
      ],
      [
        "dry",
        "cracked",
        "white",
        "crusted",
        "dazzling",
        "crystallized"
      ],
      [
        "crossed",
        "trudged",
        "walking",
        "walked",
        "followed"
      ]
    ]
  ],
  "sceneFamily": "salt-flat expedition",
  "narrativeFunctions": [
    "endurance through exposed terrain",
    "finding direction without landmarks",
    "feeling distance",
    "struggle against thirst"
  ],
  "environmentTags": [
    "salt crystals",
    "white glare",
    "sun-baked surface",
    "bare horizon",
    "cracked salt"
  ],
  "movement": "slow strides and lingering suspended notes",
  "emotionalArc": "concentration → isolation → persistence",
  "arrangement": "A: autumnal low cello phrases with gaps; B: climbing degree sequence over stark chord shifts; A′: broader low answer and an unresolved breath before the loop.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They crossed the white salt flats under a dazzling sun, their boots crushing the dry crystals of the salt crust.",
    "He trudged over the salt pan, following the cracked white salt crust all the way across the basin."
  ],
  "nonMatchExamples": [
    "She remembered how they crossed the white salt flats years ago. She resumed reading.",
    "He imagined how the salt crust might feel beneath his boots. He was still indoors by the fire."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, harpCredit, guitarCredit]
},
{
  "slug": "five-steps-above-the-gorge",
  "title": "Five Steps Above the Gorge",
  "bpm": 74,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "E Phrygian",
  "duration": 64.865,
  "energy": 3,
  "intensity": 3,
  "tension": 4,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval precarious traversal chamber",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "warm bowed sonorities",
    "rounded finger-plucked string attacks",
    "restrained hand-struck drum",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals"
  ],
  "texture": "Odd-meter plucked accents and low bowed weight, hand percussion sparing and foot-paced.",
  "moods": [
    "tense",
    "adventure",
    "mysterious"
  ],
  "scenes": [
    "crossing a suspended rope bridge",
    "careful ascent over a swaying bridge",
    "moving over a hanging footbridge above a ravine"
  ],
  "settings": [
    "suspension footbridge",
    "woven rope bridge",
    "deep gorge",
    "plank bridge"
  ],
  "timeOfDay": [
    "day",
    "afternoon",
    "evening"
  ],
  "styleTags": [
    "precarious",
    "measured",
    "asymmetric",
    "cautious",
    "airborne",
    "narrow",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "siege",
    "rope-making",
    "fishing",
    "festival"
  ],
  "scenePhrases": [
    "stepped onto the swaying rope bridge",
    "crossed the hanging bridge above the gorge",
    "gripped the ropes of the suspension bridge",
    "balanced on the planks across the ravine"
  ],
  "sceneSignals": [
    [
      [
        "rope bridge",
        "swaying bridge",
        "hanging bridge",
        "suspension bridge",
        "plank bridge"
      ],
      [
        "gorge",
        "ravine",
        "chasm",
        "empty drop",
        "abyss"
      ],
      [
        "stepped",
        "crossed",
        "balanced",
        "gripped",
        "walked"
      ]
    ]
  ],
  "sceneFamily": "precarious suspension bridge transit",
  "narrativeFunctions": [
    "height exposure",
    "careful footing",
    "crossing an obstacle",
    "tension without combat"
  ],
  "environmentTags": [
    "ropes",
    "weathered planks",
    "gorge",
    "exposed drop",
    "moving bridge"
  ],
  "movement": "unequal five-beat footing; tension between measured steps",
  "emotionalArc": "trepidation → taut concentration → steady footing",
  "arrangement": "A: narrow guitar semi-tone steps and low pulse; B: higher leaps and more unsettled alternating degrees; A′: recognisable opening gesture with grounded closure.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She stepped onto the swaying rope bridge above the ravine, gripped the ropes and felt the planks shift.",
    "He crossed the hanging bridge above the gorge, balancing carefully over the empty drop between the cliffs."
  ],
  "nonMatchExamples": [
    "He remembered how he crossed the hanging bridge above the gorge years ago. He set down his book.",
    "She imagined how she might step onto the swaying rope bridge. The library was quiet."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [celloCredit, guitarCredit, percussionCredit]
},
{
  "slug": "planks-through-the-reeds",
  "title": "Planks through the Reeds",
  "bpm": 56,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "C Mixolydian",
  "duration": 64.286,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 3,
  "tempo": "slow",
  "genre": "medieval wetland wandering folk",
  "instruments": [
    "nylon-string guitar",
    "concert harp"
  ],
  "timbre": [
    "rounded finger-plucked string attacks",
    "clear resonant harp plucks",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Rippling twin plucked strings, little syncopated questions above a soft triple step.",
  "moods": [
    "peaceful",
    "adventure",
    "mysterious"
  ],
  "scenes": [
    "walking the marsh boardwalk",
    "following a plank path through reeds",
    "crossing peat bog on wooden planks"
  ],
  "settings": [
    "reed marsh boardwalk",
    "wooden walkway over marsh",
    "bog causeway",
    "peat wetland"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "earthy",
    "damp",
    "subtle",
    "wandering",
    "light-footed",
    "curious",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ferry",
    "fishing",
    "sea storm",
    "ambush",
    "battle"
  ],
  "scenePhrases": [
    "followed the boardwalk through the reeds",
    "crossed the marsh on wooden planks",
    "walked the causeway over the peat bog",
    "followed the raised walkway across the marsh"
  ],
  "sceneSignals": [
    [
      [
        "boardwalk",
        "raised walkway",
        "plank path",
        "wooden planks",
        "bog causeway"
      ],
      [
        "marsh",
        "reeds",
        "peat bog",
        "wetland",
        "bog"
      ],
      [
        "followed",
        "crossed",
        "walked",
        "stepped"
      ]
    ]
  ],
  "sceneFamily": "marsh boardwalk exploration",
  "narrativeFunctions": [
    "patient wetland navigation",
    "careful observation",
    "stepwise progress",
    "quiet discovery"
  ],
  "environmentTags": [
    "reeds",
    "peat",
    "brackish pools",
    "raised wood",
    "mud"
  ],
  "movement": "soft three-count walking rhythm with slight hesitation",
  "emotionalArc": "curiosity → wandering warmth → gentle resolve",
  "arrangement": "A: alternating guitar questions and harp echoes; B: higher answering tones; A′: return in a softer descending register.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She followed the boardwalk through the reeds, walking the raised walkway above the dark peat bog.",
    "They crossed the marsh on wooden planks, following the narrow plank path between pools in the wetland."
  ],
  "nonMatchExamples": [
    "He remembered how they crossed the marsh on wooden planks years ago. He read quietly by the hearth.",
    "She imagined how she might follow the raised walkway across the marsh. The book remained open."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "flowing",
  "sampleCredits": [guitarCredit, harpCredit]
},
{
  "slug": "the-silent-oar",
  "title": "The Silent Oar",
  "bpm": 72,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "B Dorian",
  "duration": 66.667,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval lake passage chamber folk",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "clear resonant harp plucks",
    "warm bowed sonorities",
    "rounded finger-plucked string attacks",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Gently repeated harp plucks with longer bowed counterweights and a rounded guitar undertone.",
  "moods": [
    "peaceful",
    "adventure",
    "magical"
  ],
  "scenes": [
    "rowing a skiff across a still lake",
    "paddling a small boat over calm inland water",
    "oar-powered lake crossing"
  ],
  "settings": [
    "small rowing boat",
    "calm inland lake",
    "quiet skiff",
    "mirror lake"
  ],
  "timeOfDay": [
    "dawn",
    "morning",
    "evening"
  ],
  "styleTags": [
    "lyrical",
    "fluid",
    "contemplative",
    "clear",
    "inland-water",
    "restful",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ferry crossing",
    "sea voyage",
    "fishing",
    "storm",
    "ship cargo"
  ],
  "scenePhrases": [
    "rowed the skiff across the lake",
    "pulled the oars through still water",
    "paddled the boat across the inland lake",
    "crossed the mirror lake in a rowing boat"
  ],
  "sceneSignals": [
    [
      [
        "skiff",
        "rowing boat",
        "small boat",
        "oars",
        "paddles"
      ],
      [
        "inland lake",
        "still water",
        "mirror lake",
        "calm lake",
        "lake"
      ],
      [
        "rowed",
        "rowing",
        "pulled the oars",
        "paddled",
        "crossed"
      ]
    ]
  ],
  "sceneFamily": "quiet lake rowing passage",
  "narrativeFunctions": [
    "slow water travel",
    "peaceful progression",
    "private reflection while moving",
    "arriving across still water"
  ],
  "environmentTags": [
    "freshwater lake",
    "oars",
    "wooden boat",
    "reflected sky",
    "quiet shoreline"
  ],
  "movement": "rocking plucked rhythm and long horizontal arcs",
  "emotionalArc": "settling → expansive ease → calm return",
  "arrangement": "A: gently rocking four-note harp ascent; B: broadened upper line over bowed support; A′: lower sinking answers between rests.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They rowed the skiff across the lake, pulling the oars through still water as the far shore slowly approached.",
    "She paddled the boat across the inland lake, the calm lake reflected in the sides of the small rowing boat."
  ],
  "nonMatchExamples": [
    "He remembered how they rowed the skiff across the lake years ago. He turned another page indoors.",
    "She imagined how the oars might sound in still water. She stayed seated beside the hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "the-moving-shale",
  "title": "The Moving Shale",
  "bpm": 72,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "A Dorian",
  "duration": 66.667,
  "energy": 3,
  "intensity": 3,
  "tension": 3,
  "valence": 3,
  "tempo": "moderate",
  "genre": "medieval rocky ascent chamber folk",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "tambourine"
  ],
  "timbre": [
    "rounded finger-plucked string attacks",
    "warm bowed sonorities",
    "soft metallic frame-drum jingles",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals"
  ],
  "texture": "Uneven plucked accents and bowed low support, with discreet dry jingle punctuation.",
  "moods": [
    "adventure",
    "tense",
    "mysterious"
  ],
  "scenes": [
    "climbing a loose scree slope",
    "scrambling across shifting shale",
    "mountain traverse across a steep talus field"
  ],
  "settings": [
    "loose scree",
    "shale slope",
    "talus field",
    "stony mountainside"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "rugged",
    "asymmetric",
    "purposeful",
    "stony",
    "physical",
    "cautious",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "snow pass",
    "battle",
    "falling into a pit",
    "earthquake",
    "mine collapse"
  ],
  "scenePhrases": [
    "climbed the loose scree slope",
    "scrambled through the shifting shale",
    "crossed the steep talus field",
    "traversed the slope of sliding stones"
  ],
  "sceneSignals": [
    [
      [
        "scree",
        "loose shale",
        "talus",
        "sliding stones",
        "loose rock"
      ],
      [
        "slope",
        "mountainside",
        "ridge",
        "steep",
        "ascent"
      ],
      [
        "climbed",
        "scrambled",
        "crossed",
        "traversed",
        "clambered"
      ]
    ]
  ],
  "sceneFamily": "mountain scree traversal",
  "narrativeFunctions": [
    "slow physical struggle",
    "maintaining balance",
    "ascending rugged land",
    "overcoming minor natural obstacles"
  ],
  "environmentTags": [
    "loose shale",
    "rock fragments",
    "talus",
    "steep mountain",
    "dry stone"
  ],
  "movement": "asymmetrical staggered uphill pace",
  "emotionalArc": "uncertain footing → effort → stable progress",
  "arrangement": "A: taut rising guitar figures; B: sharper upper turns, unstable harmony; A′: return with shorter down-going answers before tonic closure.",
  "currentSceneOnly": true,
  "matchExamples": [
    "He climbed the loose scree slope, scrambling over shifting shale and bracing against the stony mountainside.",
    "They crossed the steep talus field, traversing sliding stones on the mountainside until the ridge grew closer."
  ],
  "nonMatchExamples": [
    "He remembered how he climbed the loose scree slope years ago. Now the room was quiet.",
    "She imagined how it would feel to scramble through the shifting shale. She returned to her book."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "along-the-lantern-galleries",
  "title": "Along the Lantern Galleries",
  "bpm": 54,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "E Dorian",
  "duration": 66.667,
  "energy": 1,
  "intensity": 2,
  "tension": 2,
  "valence": 2,
  "tempo": "slow",
  "genre": "medieval underground exploration chamber",
  "instruments": [
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "warm bowed sonorities",
    "clear resonant harp plucks",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Patient rounded bowed phrases in low register alternate with sparse luminous harp tones.",
  "moods": [
    "mysterious",
    "adventure",
    "peaceful"
  ],
  "scenes": [
    "walking along an abandoned mine gallery",
    "navigating a disused mining passage",
    "exploring a mine shaft corridor"
  ],
  "settings": [
    "abandoned mine gallery",
    "mine adit",
    "old mining tunnel",
    "underground haulage passage"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "enclosed",
    "sparse",
    "echoing",
    "curious",
    "shadowed",
    "measured",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "cave magic",
    "burial",
    "prison escape",
    "underground battle",
    "mine collapse"
  ],
  "scenePhrases": [
    "explored the abandoned mine gallery",
    "walked the old mining tunnel",
    "followed the rails down the mine adit",
    "navigated the disused haulage passage"
  ],
  "sceneSignals": [
    [
      [
        "mine gallery",
        "mining tunnel",
        "mine adit",
        "haulage passage",
        "mine shaft"
      ],
      [
        "abandoned",
        "old",
        "disused",
        "empty",
        "lantern",
        "rails",
        "timber"
      ],
      [
        "explored",
        "walked",
        "followed",
        "navigated",
        "descended"
      ]
    ]
  ],
  "sceneFamily": "disused mine passage exploration",
  "narrativeFunctions": [
    "navigating subterranean passages",
    "finding unexpected historical traces",
    "cautious discovery",
    "orienting in dim space"
  ],
  "environmentTags": [
    "mine timber",
    "old rock cuts",
    "shuttered gallery",
    "dim lanterns",
    "old tracks"
  ],
  "movement": "quiet grouped three-beat steps and extended still notes",
  "emotionalArc": "curiosity → enclosure → measured confidence",
  "arrangement": "A: low cello questions against isolated harp; B: higher bowed tones and more distant intervals; A′: familiar notes recede into rests.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They explored the abandoned mine gallery, following the old rails down the mine adit with their lanterns.",
    "She walked the old mining tunnel, navigating the disused haulage passage by its timber supports."
  ],
  "nonMatchExamples": [
    "He remembered how they explored the abandoned mine gallery years ago. He opened a book.",
    "She imagined how it might feel to follow the rails down the mine adit. No one had left the room."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, harpCredit]
},
{
  "slug": "the-terraces-of-green-stone",
  "title": "The Terraces of Green Stone",
  "bpm": 68,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "F Ionian",
  "duration": 63.529,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval terraced hillside walking folk",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "tambourine"
  ],
  "timbre": [
    "rounded finger-plucked string attacks",
    "clear resonant harp plucks",
    "soft metallic frame-drum jingles",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals"
  ],
  "texture": "Bright harp turns and finger-plucked answers, with a soft jingle emphasizing the step.",
  "moods": [
    "joyful",
    "adventure",
    "peaceful"
  ],
  "scenes": [
    "walking between dry stone agricultural terraces",
    "ascending a terraced hillside path",
    "following vineyard terraces uphill"
  ],
  "settings": [
    "stone vineyard terraces",
    "terraced hillside",
    "dry stone retaining walls",
    "vine-covered slope"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "sunlit",
    "buoyant",
    "terraced",
    "pastoral",
    "light",
    "rural",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "harvesting grain",
    "garden banquet",
    "tavern",
    "battle",
    "festival dancing"
  ],
  "scenePhrases": [
    "followed the uphill vineyard terraces",
    "walked between the dry stone terraces",
    "ascended the stepped hillside path",
    "climbed between the vineyard retaining walls"
  ],
  "sceneSignals": [
    [
      [
        "vineyard terraces",
        "vine-covered slope",
        "dry stone terraces",
        "terraced hillside",
        "retaining walls"
      ],
      [
        "path",
        "steps",
        "uphill",
        "hillside",
        "ascent"
      ],
      [
        "walked",
        "followed",
        "ascended",
        "climbed",
        "wound"
      ]
    ]
  ],
  "sceneFamily": "terraced hillside path",
  "narrativeFunctions": [
    "gentle ascent",
    "travel through cultivated landscape",
    "rural appreciation",
    "sunlit progress"
  ],
  "environmentTags": [
    "dry stone walls",
    "vines",
    "green slope",
    "terraces",
    "sunlight"
  ],
  "movement": "light triple steps with little dancing turns",
  "emotionalArc": "warm observation → light joy → contented onward motion",
  "arrangement": "A: buoyant three-note leaps and upper plucked turns; B: brighter ascending progression; A′: first figures with a more conclusive descent.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They followed the uphill vineyard terraces, climbing between the dry stone retaining walls along the winding path.",
    "She walked between the dry stone terraces, ascending the stepped hillside path under the green vines."
  ],
  "nonMatchExamples": [
    "He remembered how they walked between the dry stone terraces years ago. He went back to reading.",
    "She imagined how she might ascend the stepped hillside path. Her chair was still by the hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "a-star-for-a-compass",
  "title": "A Star for a Compass",
  "bpm": 58,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "C Lydian",
  "duration": 66.207,
  "energy": 1,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "genre": "medieval nocturnal navigation chamber ambient",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "clear resonant harp plucks",
    "rounded finger-plucked string attacks",
    "warm bowed sonorities",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals",
    "no percussion"
  ],
  "texture": "Spatial harp answers and suspended string sonorities with considerable space between turns.",
  "moods": [
    "magical",
    "peaceful",
    "adventure"
  ],
  "scenes": [
    "navigating a night road by stars",
    "finding direction from constellations",
    "travel guided by starlight"
  ],
  "settings": [
    "starlit trail",
    "open sky at night",
    "unmarked night route",
    "moonlit wilderness path"
  ],
  "timeOfDay": [
    "night",
    "evening"
  ],
  "styleTags": [
    "luminous",
    "nocturnal",
    "quiet",
    "attentive",
    "slow",
    "open",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "astronomy lesson",
    "magical ritual",
    "watch patrol",
    "campfire conversation",
    "battle"
  ],
  "scenePhrases": [
    "followed the stars to find the road",
    "navigated the night trail by the constellations",
    "found their bearing from the pole star",
    "used the stars to guide their journey"
  ],
  "sceneSignals": [
    [
      [
        "stars",
        "constellations",
        "pole star",
        "north star",
        "starlight"
      ],
      [
        "bearing",
        "direction",
        "trail",
        "road",
        "journey",
        "route"
      ],
      [
        "followed",
        "guided",
        "found",
        "navigated",
        "walked"
      ]
    ]
  ],
  "sceneFamily": "starlight navigation",
  "narrativeFunctions": [
    "finding direction without daylight",
    "quiet observation",
    "travelling by natural signs",
    "nighttime orientation"
  ],
  "environmentTags": [
    "night sky",
    "constellations",
    "unmarked trail",
    "dark horizon",
    "starlight"
  ],
  "movement": "spacious pulses with delicate ascending intervals",
  "emotionalArc": "uncertainty → recognition → clear direction",
  "arrangement": "A: suspended bright intervals over modest chord motion; B: further-reaching high phrases; A′: quiet return to the initial star-like motif.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They navigated the night trail by the constellations, following the stars to find the road across the wilderness.",
    "She found their bearing from the pole star and used the stars to guide their journey along the unmarked night route."
  ],
  "nonMatchExamples": [
    "He remembered how they navigated the night trail by the constellations years ago. He opened his book.",
    "She imagined how the stars might guide their journey. She was still resting beside the hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, guitarCredit, celloCredit]
},
{
  "slug": "whitewater-far-below",
  "title": "Whitewater Far Below",
  "bpm": 80,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "G Mixolydian",
  "duration": 60.0,
  "energy": 3,
  "intensity": 3,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval sea cliff travel folk",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka",
    "tambourine"
  ],
  "timbre": [
    "rounded finger-plucked string attacks",
    "warm bowed sonorities",
    "restrained hand-struck drum",
    "soft metallic frame-drum jingles",
    "acoustic",
    "natural note decay",
    "humanized timing",
    "no vocals"
  ],
  "texture": "Robust plucked melody over rounded bowed support and hand-drum footstep accents.",
  "moods": [
    "adventure",
    "epic",
    "peaceful"
  ],
  "scenes": [
    "walking a clifftop coastal path",
    "approaching a headland on a cliff trail",
    "traversing a high sea cliff ledge"
  ],
  "settings": [
    "coastal clifftop path",
    "sea cliff trail",
    "headland ridge",
    "coastal escarpment"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "open",
    "coastal",
    "purposeful",
    "bold",
    "grounded",
    "uplifting",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "storm aboard ship",
    "ferry",
    "falling",
    "battle",
    "festival"
  ],
  "scenePhrases": [
    "followed the coastal clifftop path",
    "walked the sea cliff trail above the surf",
    "crossed the headland high above the waves",
    "traversed the coastal ridge beside the precipice"
  ],
  "sceneSignals": [
    [
      [
        "clifftop",
        "sea cliff",
        "headland",
        "coastal ridge",
        "coastal escarpment"
      ],
      [
        "surf",
        "waves",
        "sea",
        "whitewater",
        "ocean"
      ],
      [
        "followed",
        "walked",
        "crossed",
        "traversed",
        "strode"
      ]
    ]
  ],
  "sceneFamily": "coastal clifftop trail",
  "narrativeFunctions": [
    "expansive scenic travel",
    "exposed landscape crossing",
    "reaching a vantage point",
    "bold onward motion"
  ],
  "environmentTags": [
    "sea spray",
    "cliff edge",
    "whitewater",
    "headland",
    "open coastline"
  ],
  "movement": "firm walking pulse with broad ascending melodic gestures",
  "emotionalArc": "determination → open vista → buoyant resolve",
  "arrangement": "A: strong guitar upward figures; B: wide-ranging high melody over shifting bass; A′: first phrase with a more rounded cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They followed the coastal clifftop path, walking the sea cliff trail above the surf until the headland came into view.",
    "She crossed the headland high above the waves, traversing the coastal ridge beside the precipice."
  ],
  "nonMatchExamples": [
    "He remembered how he followed the coastal clifftop path years ago. The book lay before him.",
    "She imagined how the surf might sound while walking the sea cliff trail. She remained in the library."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "march",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "rook-and-lantern",
  "title": "Rook and Lantern",
  "bpm": 96,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "D Dorian",
  "duration": 68.75,
  "energy": 2,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval-inspired chamber game music",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "bowed cello section"
  ],
  "timbre": [
    "natural finger-plucked strings",
    "resonant harp plucks",
    "soft sustained bowed strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Uneven five-beat plucked question and answer, restrained bowed bass and light harp resonance.",
  "moods": [
    "peaceful",
    "joyful",
    "mysterious"
  ],
  "scenes": [
    "playing a strategy board game",
    "friendly game of wits",
    "moving board game pieces",
    "considering the next move"
  ],
  "settings": [
    "gaming table",
    "chessboard",
    "fireside game",
    "game of draughts"
  ],
  "timeOfDay": [
    "evening",
    "night",
    "day"
  ],
  "styleTags": [
    "nimble",
    "thoughtful",
    "wry",
    "chamber folk",
    "gentle rivalry",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "warfare",
    "ambush",
    "interrogation",
    "torture",
    "duel"
  ],
  "scenePhrases": [
    "studied the chessboard",
    "moved a carved game piece",
    "played a game of draughts",
    "considered his next move on the board"
  ],
  "sceneSignals": [
    [
      [
        "chessboard",
        "game board",
        "draughts",
        "chess",
        "board game"
      ],
      [
        "rook",
        "pawn",
        "knight piece",
        "game piece",
        "checkmate",
        "pieces"
      ],
      [
        "moved",
        "move",
        "studied",
        "considered",
        "captured",
        "played",
        "game"
      ]
    ]
  ],
  "sceneFamily": [
    "friendly game of wits",
    "indoor leisure"
  ],
  "narrativeFunctions": [
    "playful competition",
    "strategic thinking",
    "companionable downtime",
    "gentle conversation"
  ],
  "environmentTags": [
    "carved wooden game pieces",
    "lamplight",
    "gaming table",
    "fireside seating"
  ],
  "movement": "Light intermittent accents, deliberate pauses for the next move.",
  "emotionalArc": "Curiosity → concentration → amused satisfaction.",
  "arrangement": "A: low guitar motif and open plucked answers; B: rising, more searching degree sequence above contrasting harmony; A-prime: shortened returns and conclusive low-register cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "He studied the chessboard, tapped a pawn and moved it while his friend considered the play.",
    "At the gaming table she captured the rook, then pushed another carved piece across the chessboard with a grin."
  ],
  "nonMatchExamples": [
    "He remembered how they studied the chessboard years ago. Now he lay asleep in bed.",
    "She imagined how she might someday play chess with carved game pieces. The room was quiet."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, harpCredit, celloCredit]
},
{
  "slug": "syllables-by-the-window",
  "title": "Syllables by the Window",
  "bpm": 66,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "C Mixolydian",
  "duration": 65.455,
  "energy": 1,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "genre": "gentle medieval acoustic teaching miniature",
  "instruments": [
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "resonant harp plucks",
    "natural finger-plucked strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Reiterated three-beat melodic questions, answering harp patterns and warm low guitar arpeggiation.",
  "moods": [
    "peaceful",
    "joyful",
    "adventure"
  ],
  "scenes": [
    "learning a foreign language",
    "practising unfamiliar words",
    "learning a new alphabet",
    "a lesson in pronunciation"
  ],
  "settings": [
    "language lesson",
    "school bench",
    "translation exercise",
    "foreign vocabulary"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "patient",
    "curious",
    "gentle",
    "repetitive",
    "intimate",
    "academic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "sword practice",
    "magic ritual",
    "interrogation"
  ],
  "scenePhrases": [
    "practised the unfamiliar syllables",
    "repeated the foreign words",
    "traced the letters of the new alphabet",
    "corrected her pronunciation"
  ],
  "sceneSignals": [
    [
      [
        "foreign tongue",
        "new language",
        "foreign language",
        "foreign words",
        "new alphabet",
        "unfamiliar syllables"
      ],
      [
        "pronunciation",
        "syllable",
        "vocabulary",
        "alphabet",
        "letters",
        "translated",
        "translation",
        "accent"
      ],
      [
        "repeated",
        "practised",
        "practicing",
        "practiced",
        "learned",
        "corrected",
        "taught",
        "sounded"
      ]
    ]
  ],
  "sceneFamily": [
    "language study",
    "patient tutoring"
  ],
  "narrativeFunctions": [
    "learning new vocabulary",
    "translating a foreign text",
    "repeated pronunciation",
    "academic progress"
  ],
  "environmentTags": [
    "open book",
    "school bench",
    "ink marks",
    "daylight"
  ],
  "movement": "Small recurring rises, clear cadential pauses.",
  "emotionalArc": "Tentative effort → focused improvement → quiet clarity.",
  "arrangement": "A: harp phrases with pauses, alternating guitar support; B: brighter upper responses and changed chord motion; A-prime: opening gesture returns, resolving by a gentler descent.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She repeated the foreign words until the tutor corrected her pronunciation in the new language.",
    "He traced the letters of the new alphabet, sounding each syllable as the teacher corrected his pronunciation."
  ],
  "nonMatchExamples": [
    "He remembered how she repeated the foreign words in a new language. He went back to sleep.",
    "She imagined how she might someday learn the pronunciation of a foreign tongue. For now she rested in the garden."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit]
},
{
  "slug": "the-common-stockpot",
  "title": "The Common Stockpot",
  "bpm": 72,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "G Mixolydian",
  "duration": 60.0,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "moderate",
  "genre": "rustic medieval kitchen dance",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "tambourine"
  ],
  "timbre": [
    "natural finger-plucked strings",
    "resonant harp plucks",
    "soft metallic tambourine jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "Lilting bright plucked tune with harp chords and restrained offbeat tambourine.",
  "moods": [
    "joyful",
    "peaceful",
    "adventure"
  ],
  "scenes": [
    "cooking stew for supper",
    "preparing vegetables in a shared kitchen",
    "stirring a pot of broth",
    "making food together"
  ],
  "settings": [
    "kitchen hearth",
    "iron stockpot",
    "stew pot",
    "cookhouse"
  ],
  "timeOfDay": [
    "day",
    "afternoon",
    "evening"
  ],
  "styleTags": [
    "rustic",
    "lilting",
    "warm",
    "communal",
    "playful",
    "homely",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "famine",
    "poison",
    "funeral"
  ],
  "scenePhrases": [
    "stirred the simmering stew",
    "chopped onions for the broth",
    "seasoned the bubbling stockpot",
    "dropped vegetables into the stew"
  ],
  "sceneSignals": [
    [
      [
        "stew",
        "broth",
        "stockpot",
        "stew pot",
        "soup"
      ],
      [
        "stirred",
        "chopped",
        "seasoned",
        "simmering",
        "boiling",
        "ladled",
        "cooking"
      ],
      [
        "onions",
        "carrots",
        "vegetables",
        "herbs",
        "pot",
        "spoon",
        "kitchen",
        "hearth"
      ]
    ]
  ],
  "sceneFamily": [
    "communal cooking",
    "domestic activity"
  ],
  "narrativeFunctions": [
    "preparing a common meal",
    "sharing kitchen tasks",
    "conversing while cooking"
  ],
  "environmentTags": [
    "iron stockpot",
    "wooden spoon",
    "chopped vegetables",
    "kitchen fire"
  ],
  "movement": "Steady swaying work rhythm with light dancing accents.",
  "emotionalArc": "Pleasant bustle → shared laughter → appetite and welcome.",
  "arrangement": "A: guitar work tune; B: higher, brighter turns and faster stepwise answers; A-prime: dancing motif returns with alternative endings.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She stirred the simmering stew while the others chopped onions beside the kitchen hearth.",
    "The cook ladled broth from the stockpot and dropped carrots and herbs into the iron pot."
  ],
  "nonMatchExamples": [
    "He recalled how she stirred the simmering stew years ago. Now the room lay dark.",
    "She imagined how she might someday cook broth in a large stockpot. She slept peacefully."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "the-cradle-song-without-words",
  "title": "The Cradle Song Without Words",
  "bpm": 66,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "A Aeolian",
  "duration": 65.455,
  "energy": 1,
  "intensity": 1,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "genre": "medieval-inspired intimate lullaby instrumental",
  "instruments": [
    "concert harp",
    "bowed cello section"
  ],
  "timbre": [
    "resonant harp plucks",
    "soft sustained bowed strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Soft triple-meter harp motif floating over a sustained warm cello line, long breathing spaces.",
  "moods": [
    "peaceful",
    "romantic",
    "sad"
  ],
  "scenes": [
    "soothing a restless child",
    "rocking a baby to sleep",
    "bedtime lullaby",
    "comforting an infant"
  ],
  "settings": [
    "cradle",
    "childs bedside",
    "nursery",
    "cot"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "tender",
    "hushed",
    "rocking",
    "sleepy",
    "protective",
    "minimal",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "duel",
    "battle",
    "festival",
    "alarm"
  ],
  "scenePhrases": [
    "rocked the baby to sleep",
    "soothed the infant in its cradle",
    "hummed a lullaby to the child",
    "settled the little one into the cradle"
  ],
  "sceneSignals": [
    [
      [
        "baby",
        "infant",
        "child",
        "little one"
      ],
      [
        "cradle",
        "cot",
        "bedside",
        "lullaby"
      ],
      [
        "rocked",
        "soothed",
        "hummed",
        "sleep",
        "settled",
        "cradled",
        "sang"
      ]
    ]
  ],
  "sceneFamily": [
    "caregiving",
    "bedtime"
  ],
  "narrativeFunctions": [
    "comforting a child",
    "reducing distress",
    "settling a child to sleep",
    "quiet family bonding"
  ],
  "environmentTags": [
    "cradle blankets",
    "warm room",
    "dim lamp",
    "bedside"
  ],
  "movement": "Gentle three-beat rocking, fading final gestures.",
  "emotionalArc": "Restlessness → reassurance → comfortable sleep.",
  "arrangement": "A: small harp rocking gesture with bowed support; B: higher reaching phrases and a shade of minor longing; A-prime: softened, descending restatement with a long final rest.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She rocked the baby to sleep in the cradle, humming until the infant finally relaxed.",
    "The restless child settled into the cot as his father soothed him with a lullaby."
  ],
  "nonMatchExamples": [
    "He remembered how she rocked the baby to sleep in the cradle years ago. He watched the still garden.",
    "She imagined how she might someday soothe a baby in a cradle. For now she was resting."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, celloCredit]
},
{
  "slug": "steam-on-cedarwood",
  "title": "Steam on Cedarwood",
  "bpm": 60,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "F Lydian",
  "duration": 60.0,
  "energy": 1,
  "intensity": 1,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "genre": "medieval chamber pastoral for quiet repose",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "soft sustained bowed strings",
    "natural finger-plucked strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Long, unhurried bowed phrases, breathing nylon-string accompaniment and bright modal fourths.",
  "moods": [
    "peaceful",
    "romantic",
    "joyful"
  ],
  "scenes": [
    "relaxing in a hot bath",
    "washing away the dust of travel",
    "soaking in warmed water",
    "bathing alone in comfort"
  ],
  "settings": [
    "wooden bath tub",
    "bathhouse",
    "steaming bathtub",
    "washing room"
  ],
  "timeOfDay": [
    "day",
    "afternoon",
    "evening",
    "night"
  ],
  "styleTags": [
    "serene",
    "soft",
    "unhurried",
    "restorative",
    "warm",
    "floating",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "pursuit",
    "battle",
    "drowning",
    "torture",
    "disease"
  ],
  "scenePhrases": [
    "sank into the hot bath",
    "soaked in the steaming tub",
    "washed the dust from his skin",
    "relaxed in the wooden bathtub"
  ],
  "sceneSignals": [
    [
      [
        "bath",
        "bathwater",
        "bath tub",
        "bathhouse",
        "bathtub",
        "tub"
      ],
      [
        "steaming",
        "warm water",
        "hot water",
        "heated water",
        "soap",
        "washed",
        "washing"
      ],
      [
        "soaked",
        "sank",
        "relaxed",
        "bathed",
        "scrubbed",
        "washed"
      ]
    ]
  ],
  "sceneFamily": [
    "bathing and recovery",
    "bodily rest"
  ],
  "narrativeFunctions": [
    "washing and refreshing",
    "recovering from a journey",
    "taking care of oneself"
  ],
  "environmentTags": [
    "warm water",
    "steam",
    "wooden tub",
    "soft cloth",
    "lamplight"
  ],
  "movement": "Floating long notes over slow arpeggiated ripples.",
  "emotionalArc": "Physical relief → sensory comfort → deep repose.",
  "arrangement": "A: low cello phrase and widely spaced plucks; B: luminous ascending fourths in a more elevated register; A-prime: opening colors return and settle gradually.",
  "currentSceneOnly": true,
  "matchExamples": [
    "He sank into the hot bath and soaked away the dirt in the steaming tub.",
    "In the bathhouse she relaxed in the warm water as steam rose from the wooden bathtub."
  ],
  "nonMatchExamples": [
    "He recalled how he sank into the hot bath years ago. His room was quiet.",
    "She imagined what it would be like to soak in a steaming tub. For now she rested in bed."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, guitarCredit]
},
{
  "slug": "brush-and-bridle",
  "title": "Brush and Bridle",
  "bpm": 88,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "E Dorian",
  "duration": 65.455,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval stableyard acoustic work song",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka"
  ],
  "timbre": [
    "natural finger-plucked strings",
    "soft sustained bowed strings",
    "quiet skin drum accents",
    "acoustic",
    "no vocals"
  ],
  "texture": "Warm articulate guitar and softly grounded cello pulse with a gentle hand-drum marking bouts of work.",
  "moods": [
    "peaceful",
    "joyful",
    "adventure"
  ],
  "scenes": [
    "grooming a horse in a stable",
    "brushing a horses coat",
    "feeding and tending horses",
    "cleaning a horse after travel"
  ],
  "settings": [
    "horse stall",
    "stables",
    "stable yard",
    "grooming area"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "steady",
    "earthy",
    "friendly",
    "rustic",
    "warm",
    "work rhythm",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "chase",
    "battle",
    "mounted charge",
    "sword practice",
    "animal attack"
  ],
  "scenePhrases": [
    "brushed the horses coat",
    "combed the horses mane",
    "groomed the mare in the stable",
    "cleaned the horses hooves"
  ],
  "sceneSignals": [
    [
      [
        "stable",
        "stables",
        "stall",
        "horse stall"
      ],
      [
        "horse",
        "mare",
        "stallion",
        "pony",
        "gelding"
      ],
      [
        "brush",
        "brushed",
        "combed",
        "groomed",
        "grooming",
        "hooves",
        "mane",
        "fed"
      ]
    ]
  ],
  "sceneFamily": [
    "stable care",
    "companion animal care"
  ],
  "narrativeFunctions": [
    "bonding with an animal",
    "tending mounts",
    "quiet daily duties"
  ],
  "environmentTags": [
    "horse coat",
    "mane",
    "grooming brush",
    "wooden horse stall",
    "fresh straw"
  ],
  "movement": "Patient regular hand movements with a soft grounded pulse.",
  "emotionalArc": "Companionable work → easy affection → readiness for the day.",
  "arrangement": "A: measured guitar phrase, bowed bass and quiet hand accents; B: higher playful motif with busier chord changes; A-prime: original work rhythm returns with longer pauses.",
  "currentSceneOnly": true,
  "matchExamples": [
    "He groomed the mare in the stable, then combed the horses mane and offered a handful of oats.",
    "At the horse stall she brushed the horses coat and cleaned the muddy hooves."
  ],
  "nonMatchExamples": [
    "He remembered how he groomed the mare in the stable years ago. He sat silently.",
    "She imagined how she might someday brush a horses coat in the stable. She continued reading peacefully."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "a-stitch-at-the-cuff",
  "title": "A Stitch at the Cuff",
  "bpm": 70,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "B Aeolian",
  "duration": 61.714,
  "energy": 1,
  "intensity": 2,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "genre": "medieval domestic needlework miniature",
  "instruments": [
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "resonant harp plucks",
    "natural finger-plucked strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Small interlaced harp and guitar figures like stitches in a slow, patient triple meter.",
  "moods": [
    "peaceful",
    "sad",
    "joyful"
  ],
  "scenes": [
    "repairing a torn garment",
    "sewing a patch onto clothing",
    "mending a cloak by hand",
    "repairing loose seams"
  ],
  "settings": [
    "sewing basket",
    "needlework corner",
    "mending bench",
    "tailors table"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "methodical",
    "delicate",
    "graceful",
    "repetitive",
    "handmade",
    "domestic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "bleeding",
    "surgical stitches",
    "smithing",
    "weaving at a loom"
  ],
  "scenePhrases": [
    "stitched the torn cuff",
    "sewed a patch onto the cloak",
    "mended the hole in his shirt",
    "threaded a needle to mend"
  ],
  "sceneSignals": [
    [
      [
        "needle",
        "thread",
        "stitches",
        "sewing needle"
      ],
      [
        "cloth",
        "garment",
        "cuff",
        "cloak",
        "shirt",
        "tunic",
        "sleeve",
        "seam"
      ],
      [
        "mended",
        "repaired",
        "stitched",
        "sewed",
        "sewing",
        "patch",
        "patched"
      ]
    ]
  ],
  "sceneFamily": [
    "hand mending",
    "domestic craft"
  ],
  "narrativeFunctions": [
    "repairing possessions",
    "quiet manual labor",
    "small acts of helpfulness"
  ],
  "environmentTags": [
    "cloth scraps",
    "needle and thread",
    "sewing basket",
    "loose seam",
    "soft lamplight"
  ],
  "movement": "Fine repeating small gestures with modest arch-shaped phrases.",
  "emotionalArc": "Careful attention → rhythmic flow → quiet accomplishment.",
  "arrangement": "A: small, close interweaving motif; B: wider and higher phrases over a darker chord sequence; A-prime: stitches return with slightly fuller cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She threaded a needle to mend the cuff, stitched the torn cuff closed and smoothed the cloth.",
    "He sewed a patch onto the cloak, pulling the thread tight through the damaged seam."
  ],
  "nonMatchExamples": [
    "She recalled how she sewed a patch onto the cloak before their journey. She went back to bed.",
    "He imagined how he might someday mend the hole in his shirt. He watched the clouds."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit]
},
{
  "slug": "the-kettles-whisper",
  "title": "The Kettle’s Whisper",
  "bpm": 70,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "D Mixolydian",
  "duration": 61.714,
  "energy": 1,
  "intensity": 1,
  "tension": 1,
  "valence": 5,
  "tempo": "slow",
  "genre": "soft medieval fireside chamber music",
  "instruments": [
    "concert harp",
    "bowed cello section"
  ],
  "timbre": [
    "resonant harp plucks",
    "soft sustained bowed strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Low sustained bowed tones and spare watery harp motifs, leaving room for a companionable silence.",
  "moods": [
    "peaceful",
    "joyful",
    "romantic"
  ],
  "scenes": [
    "brewing tea for company",
    "pouring a cup of tea",
    "sharing hot tea by the hearth",
    "waiting for tea to steep"
  ],
  "settings": [
    "tea table",
    "tea kettle",
    "fireside tea setting",
    "earthenware teacups"
  ],
  "timeOfDay": [
    "morning",
    "afternoon",
    "evening"
  ],
  "styleTags": [
    "soft",
    "comforting",
    "unhurried",
    "fragrant",
    "warm",
    "domestic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "poisoning",
    "herbal remedy",
    "healing ritual",
    "funeral"
  ],
  "scenePhrases": [
    "poured the freshly brewed tea",
    "waited for the tea to steep",
    "filled the teacups with hot tea",
    "set the steaming teapot on the table"
  ],
  "sceneSignals": [
    [
      [
        "tea",
        "teapot",
        "teacup",
        "tea kettle"
      ],
      [
        "poured",
        "steeped",
        "steeping",
        "brewed",
        "brewing",
        "filled"
      ],
      [
        "cup",
        "teacup",
        "kettle",
        "pot",
        "water",
        "table"
      ]
    ]
  ],
  "sceneFamily": [
    "tea respite",
    "quiet hospitality"
  ],
  "narrativeFunctions": [
    "brewing and serving refreshments",
    "quiet conversation",
    "companionable silence"
  ],
  "environmentTags": [
    "earthenware teacup",
    "steam",
    "tea leaves",
    "warm table",
    "kettle"
  ],
  "movement": "Gentle notes and very little forward motion.",
  "emotionalArc": "Quiet anticipation → shared warmth → contented stillness.",
  "arrangement": "A: simple harp motif with long rests; B: raised, rounder melodic line over a warmer bowed harmonic change; A-prime: return of the first notes punctuated by silence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She poured the freshly brewed tea into earthenware cups and set the steaming teapot on the table.",
    "He waited for the tea to steep in the kettle and filled his companions teacups."
  ],
  "nonMatchExamples": [
    "She remembered how she poured the freshly brewed tea many years ago. She closed her eyes.",
    "He imagined how he might someday brew tea in a fine kettle. For now he returned to bed."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, celloCredit]
},
{
  "slug": "lines-across-the-parchment",
  "title": "Lines Across the Parchment",
  "bpm": 90,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "G Dorian",
  "duration": 66.667,
  "energy": 2,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval learned chamber folk for cartography",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "resonant harp plucks",
    "natural finger-plucked strings",
    "soft sustained bowed strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Patient five-beat harp lines, answering guitar intervals and low bowed support; slightly irregular cadence.",
  "moods": [
    "peaceful",
    "adventure",
    "mysterious"
  ],
  "scenes": [
    "drawing a map at a desk",
    "plotting a route onto a parchment map",
    "copying a coastline",
    "making a geographical chart"
  ],
  "settings": [
    "mapmakers desk",
    "cartography table",
    "parchment map",
    "chartmakers workroom"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "measured",
    "curious",
    "academic",
    "patient",
    "precise",
    "thoughtful",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "active travel",
    "pursuit",
    "storm",
    "magic ritual"
  ],
  "scenePhrases": [
    "traced the coastline onto the map",
    "drew a new line on the parchment map",
    "charted the river bend in ink",
    "inked the borders of the map"
  ],
  "sceneSignals": [
    [
      [
        "map",
        "maps",
        "chart",
        "parchment map",
        "cartography"
      ],
      [
        "ink",
        "quill",
        "parchment",
        "desk",
        "ruler",
        "compass",
        "line"
      ],
      [
        "drew",
        "traced",
        "charted",
        "inked",
        "sketched",
        "copied",
        "mapped"
      ]
    ]
  ],
  "sceneFamily": [
    "mapmaking study",
    "cartography"
  ],
  "narrativeFunctions": [
    "explaining a route",
    "working with maps",
    "recording unfamiliar terrain",
    "geographic study"
  ],
  "environmentTags": [
    "inked coastlines",
    "ruler",
    "quill",
    "geographic chart",
    "compass points"
  ],
  "movement": "Precise yet wandering five-beat motion.",
  "emotionalArc": "Analytical curiosity → concentrated work → clearer understanding.",
  "arrangement": "A: narrow measured harp motif, low open harmony; B: searching higher contour and ambiguous modal turning points; A-prime: opening lines return with an orderly tonic cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She traced the coastline onto the map with her quill, then charted the river bend in ink.",
    "At the mapmakers desk he sketched the mountains onto the parchment map with a ruler and ink."
  ],
  "nonMatchExamples": [
    "He remembered how she traced the coastline onto the map long ago. He sat quietly.",
    "She imagined how she might someday draw a parchment map in ink. For now she was asleep."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit, celloCredit]
},
{
  "slug": "baskets-of-white-linen",
  "title": "Baskets of White Linen",
  "bpm": 92,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "C Dorian",
  "duration": 62.609,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "moderate",
  "genre": "light medieval acoustic kitchen and household dance",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "tambourine"
  ],
  "timbre": [
    "natural finger-plucked strings",
    "resonant harp plucks",
    "soft metallic tambourine jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "Buoyant repeated acoustic gestures over plucked bass, warm harp accompaniment and occasional soft jingle.",
  "moods": [
    "joyful",
    "peaceful",
    "adventure"
  ],
  "scenes": [
    "putting away clean linen",
    "folding the household laundry",
    "sweeping a room and tidying",
    "washing clothes by hand"
  ],
  "settings": [
    "washhouse",
    "linen cupboard",
    "household courtyard",
    "laundry room"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "airy",
    "homely",
    "rhythmic",
    "tidy",
    "easygoing",
    "rustic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "bloodstain",
    "field hospital",
    "duel",
    "funeral"
  ],
  "scenePhrases": [
    "folded the freshly washed linen",
    "hung the clothes out to dry",
    "swept the dust from the floor",
    "carried a basket of clean laundry"
  ],
  "sceneSignals": [
    [
      [
        "linen",
        "laundry",
        "clothes",
        "washing",
        "sheets"
      ],
      [
        "basket",
        "cupboard",
        "clothesline",
        "line",
        "washhouse",
        "floor"
      ],
      [
        "folded",
        "hung",
        "washed",
        "swept",
        "tidied",
        "put away",
        "carried"
      ]
    ]
  ],
  "sceneFamily": [
    "housekeeping",
    "domestic rhythm"
  ],
  "narrativeFunctions": [
    "cleaning a room",
    "sorting and washing clothes",
    "restoring order",
    "ordinary daily activities"
  ],
  "environmentTags": [
    "clean linen",
    "woven basket",
    "sunny courtyard",
    "broom",
    "open shutters"
  ],
  "movement": "Steady bouncy gestures with a lightly swaying handwork pulse.",
  "emotionalArc": "Routine motion → pleasant flow → satisfaction.",
  "arrangement": "A: bouncy plucked phrase; B: higher playful question and answer over changing roots; A-prime: original work motif returns, ending with a modest resolving turn.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She folded the freshly washed linen, carried the basket of clean laundry and put away the sheets in the cupboard.",
    "He hung the clothes out to dry on a line in the courtyard, then tidied the washhouse."
  ],
  "nonMatchExamples": [
    "She remembered how she folded the freshly washed linen in other days. Her new room was still.",
    "He imagined how he might someday hang the clothes out to dry. He sat quietly."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "shields-at-the-command",
  "title": "Shields at the Command",
  "bpm": 92,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "A Dorian",
  "duration": 62.609,
  "energy": 4,
  "intensity": 3,
  "tension": 3,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval-inspired formation drill chamber march",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka"
  ],
  "timbre": [
    "warm woody fingerplucks",
    "soft bowed low strings",
    "muted hand-drum skin",
    "acoustic",
    "no vocals"
  ],
  "texture": "Firm guitar phrases over a bowed low underpinning and deliberate hand-drum pulse.",
  "moods": [
    "adventure",
    "tense",
    "epic"
  ],
  "scenes": [
    "shield wall drill",
    "formation rehearsal",
    "locking shields in practice",
    "militia formation practice"
  ],
  "settings": [
    "practice shield line",
    "militia drill field",
    "formation ground"
  ],
  "timeOfDay": [
    "morning",
    "day"
  ],
  "styleTags": [
    "stately",
    "discipline",
    "resolute",
    "unison",
    "marching",
    "collective effort",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "wedding",
    "funeral",
    "sleep",
    "feast"
  ],
  "scenePhrases": [
    "locked their shields in the drill",
    "rehearsed the shield wall formation",
    "practised closing the shield ranks"
  ],
  "sceneSignals": [
    [
      [
        "shield wall",
        "shield ranks",
        "shield line",
        "shields"
      ],
      [
        "rehearsed",
        "practised",
        "practiced",
        "drill"
      ],
      [
        "formation",
        "militia",
        "instructor",
        "recruits",
        "locked"
      ]
    ]
  ],
  "sceneFamily": [
    "collective military training"
  ],
  "narrativeFunctions": [
    "learning unit discipline",
    "cooperative practice",
    "obeying a leader",
    "training defense"
  ],
  "environmentTags": [
    "open drill ground",
    "practice shields",
    "daylight",
    "ordered ranks"
  ],
  "movement": "sturdy grounded four-beat movement",
  "emotionalArc": "anticipation → coordinated resolve → earned cohesion",
  "arrangement": "A: tightly bounded ascending and answering guitar phrases; B: more spacious, higher arch and altered roots; A-prime: first contour returns with descending answers and firmer cadences.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The recruits locked their shields in the drill while their instructor called the next formation.",
    "In the militia drill field they rehearsed the shield wall formation until every gap closed."
  ],
  "nonMatchExamples": [
    "She remembered how they rehearsed the shield wall formation years ago. She read in her room.",
    "He imagined how they might practise closing the shield ranks tomorrow. He turned another page."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "march",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "oak-post-and-lance",
  "title": "Oak Post and Lance",
  "bpm": 60,
  "meter": "6/8",
  "beatUnit": "dotted quarter",
  "mode": "D Mixolydian",
  "duration": 64.0,
  "energy": 4,
  "intensity": 3,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval-inspired cantering string folk for equestrian practice",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "darbuka",
    "tambourine"
  ],
  "timbre": [
    "warm woody fingerplucks",
    "resonant plucked harp strings",
    "muted hand-drum skin",
    "light metal jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "Bright harp runs ride above uneven guitar figures and lightly struck hand percussion.",
  "moods": [
    "adventure",
    "joyful",
    "epic"
  ],
  "scenes": [
    "mounted lance practice",
    "striking the quintain",
    "jousting drill",
    "practicing the lance from horseback"
  ],
  "settings": [
    "tiltyard practice lane",
    "quintain post",
    "practice jousting ground"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "equestrian",
    "agile",
    "exertion",
    "playful discipline",
    "bouncing",
    "competitive",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "funeral",
    "wedding",
    "sleep",
    "grief"
  ],
  "scenePhrases": [
    "practised striking the quintain",
    "rode at the wooden quintain",
    "repeated the mounted lance drill"
  ],
  "sceneSignals": [
    [
      [
        "quintain",
        "tiltyard",
        "training lance",
        "lance drill"
      ],
      [
        "practised",
        "practiced",
        "drill",
        "repeated",
        "trained"
      ],
      [
        "mounted",
        "horse",
        "horseback",
        "rode",
        "lance"
      ]
    ]
  ],
  "sceneFamily": [
    "mounted martial practice"
  ],
  "narrativeFunctions": [
    "rehearsing mounted skill",
    "repeated skill attempt",
    "competitive improvement",
    "learning timing"
  ],
  "environmentTags": [
    "quintain post",
    "horse arena",
    "sand track",
    "daylight"
  ],
  "movement": "lilting compound canter and short sustained pauses",
  "emotionalArc": "eager approach → playful difficulty → confident repetition",
  "arrangement": "A: climbing three-note harp figures with skips; B: higher leaping responses and deliberate gaps; A-prime: earlier canter contour returns with longer upper answers and a grounded close.",
  "currentSceneOnly": true,
  "matchExamples": [
    "On horseback he practised striking the quintain, turned, and began the mounted exercise again.",
    "The squire rode at the wooden quintain and swung round the post for another lance drill."
  ],
  "nonMatchExamples": [
    "He remembered how he rode at the wooden quintain months ago. He opened the letter.",
    "She imagined how she might practise striking the quintain at the school. She sat quietly."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "a-staff-against-the-dust",
  "title": "A Staff Against the Dust",
  "bpm": 96,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "E Dorian",
  "duration": 62.5,
  "energy": 3,
  "intensity": 3,
  "tension": 3,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval-inspired asymmetric practice dance",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "tambourine"
  ],
  "timbre": [
    "warm woody fingerplucks",
    "resonant plucked harp strings",
    "light metal jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "Dry pluck strokes against bright harp replies and restrained jingles, grouped unevenly.",
  "moods": [
    "adventure",
    "joyful",
    "tense"
  ],
  "scenes": [
    "quarterstaff practice",
    "training with wooden staves",
    "staff sparring",
    "staff exercise"
  ],
  "settings": [
    "staff training ring",
    "dusty practice field",
    "wooden staff lesson"
  ],
  "timeOfDay": [
    "morning",
    "day"
  ],
  "styleTags": [
    "nimble",
    "asymmetric",
    "focused",
    "rhythmic",
    "quick responses",
    "dry plucks",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "funeral",
    "romance",
    "sleep",
    "battlefield"
  ],
  "scenePhrases": [
    "practised with quarterstaves",
    "repeated the staff exercise",
    "trained with wooden staves"
  ],
  "sceneSignals": [
    [
      [
        "quarterstaff",
        "quarterstaves",
        "wooden staff",
        "wooden staves",
        "staff sparring"
      ],
      [
        "practised",
        "practiced",
        "drilled",
        "training",
        "exercise"
      ],
      [
        "teacher",
        "instructor",
        "pupil",
        "partner",
        "novice",
        "lesson"
      ]
    ]
  ],
  "sceneFamily": [
    "staff skill practice"
  ],
  "narrativeFunctions": [
    "learning agility",
    "friendly sparring",
    "repeating technique",
    "testing coordination"
  ],
  "environmentTags": [
    "outdoor training ring",
    "wooden staves",
    "dust",
    "open air"
  ],
  "movement": "five-beat broken-footed swing",
  "emotionalArc": "curiosity → vigorous focus → mastery",
  "arrangement": "A: clipped guitar motif with uneven rests; B: harp-friendly open upper leaps and a contrasting harmonic route; A-prime: motif transformed with rising extension and quiet final landing.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The pupil practised with quarterstaves until his teacher called the end of the staff exercise.",
    "They trained with wooden staves on the dusty practice field while their instructor corrected the rhythm."
  ],
  "nonMatchExamples": [
    "She remembered how they practised with quarterstaves last spring. She poured more tea.",
    "He imagined how he might train with wooden staves at dawn. He sat down to read."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "a-grip-and-a-breath",
  "title": "A Grip and a Breath",
  "bpm": 84,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "G Dorian",
  "duration": 60.0,
  "energy": 3,
  "intensity": 3,
  "tension": 2,
  "valence": 3,
  "tempo": "moderate",
  "genre": "earthy medieval-inspired grappling chamber folk",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "soft bowed low strings",
    "warm woody fingerplucks",
    "muted hand-drum skin",
    "acoustic",
    "no vocals"
  ],
  "texture": "Close, muscular bowed melody and offbeat fingerplucked answers with understated drum taps.",
  "moods": [
    "adventure",
    "tense",
    "joyful"
  ],
  "scenes": [
    "wrestling practice",
    "grappling lesson",
    "training holds",
    "unarmed sparring"
  ],
  "settings": [
    "wrestling yard",
    "practice sand ring",
    "grappling lesson"
  ],
  "timeOfDay": [
    "morning",
    "day"
  ],
  "styleTags": [
    "earthy",
    "grounded",
    "athletic",
    "breathing",
    "focused",
    "rhythmic restraint",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "wedding",
    "funeral",
    "battlefield",
    "sleep"
  ],
  "scenePhrases": [
    "practised wrestling holds",
    "rehearsed the grappling exercise",
    "trained at wrestling in the sand"
  ],
  "sceneSignals": [
    [
      [
        "wrestling",
        "wrestlers",
        "grappling",
        "training holds"
      ],
      [
        "practised",
        "practiced",
        "trained",
        "exercise",
        "lesson"
      ],
      [
        "sand",
        "practice",
        "instructor",
        "coach",
        "pair",
        "partner"
      ]
    ]
  ],
  "sceneFamily": [
    "unarmed martial instruction"
  ],
  "narrativeFunctions": [
    "learning leverage",
    "strength training",
    "turn-taking practice",
    "discipline"
  ],
  "environmentTags": [
    "sand ring",
    "sweaty clothes",
    "practice ground",
    "daylight"
  ],
  "movement": "compact three-beat pulses and pauses",
  "emotionalArc": "effort → strain → control",
  "arrangement": "A: cello dips and grounded rising replies; B: higher sighing notes over less settled bass; A-prime: lower answer opens out into a calmer final cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "Two novices practised wrestling holds in the sand while the instructor watched their exercise.",
    "The partners rehearsed the grappling exercise in the wrestling yard, separating at each call."
  ],
  "nonMatchExamples": [
    "He remembered how they practised wrestling holds at the school. He studied the map.",
    "She imagined how she might rehearse the grappling exercise. She rested beside the hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "pulse",
  "sampleCredits": [celloCredit, guitarCredit, percussionCredit]
},
{
  "slug": "the-beast-in-the-clearing",
  "title": "The Beast in the Clearing",
  "bpm": 150,
  "meter": "7/8",
  "beatUnit": "eighth note",
  "mode": "B Phrygian",
  "duration": 67.2,
  "energy": 5,
  "intensity": 5,
  "tension": 5,
  "valence": 1,
  "tempo": "moderate",
  "genre": "medieval-inspired dark creature encounter strings",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "soft bowed low strings",
    "warm woody fingerplucks",
    "muted hand-drum skin",
    "acoustic",
    "no vocals"
  ],
  "texture": "Uneven low bowed surges, sharp plucked responses, and sparse skin-drum accents.",
  "moods": [
    "tense",
    "dark",
    "epic"
  ],
  "scenes": [
    "fighting a giant monster",
    "repelling a monstrous beast",
    "creature attack",
    "struggling against a giant creature"
  ],
  "settings": [
    "beast lair",
    "monster den",
    "forest combat clearing"
  ],
  "timeOfDay": [
    "night",
    "day",
    "evening"
  ],
  "styleTags": [
    "predatory",
    "dangerous",
    "unstable",
    "dramatic",
    "low bowed",
    "asymmetric",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "tournament",
    "harvest",
    "wedding",
    "sleep"
  ],
  "scenePhrases": [
    "the giant creature lunged at them",
    "fought the monstrous clawed beast",
    "the monster attacked from its lair"
  ],
  "sceneSignals": [
    [
      [
        "monster",
        "monstrous beast",
        "giant creature",
        "clawed beast"
      ],
      [
        "attacked",
        "lunged",
        "fought",
        "charged",
        "struck"
      ],
      [
        "fangs",
        "claws",
        "lair",
        "beast",
        "roared",
        "clearing"
      ]
    ]
  ],
  "sceneFamily": [
    "live fantastical creature combat"
  ],
  "narrativeFunctions": [
    "survival struggle",
    "monster encounter",
    "protecting companions",
    "escaping a creature"
  ],
  "environmentTags": [
    "claws and fangs",
    "dark clearing",
    "lair",
    "shadows"
  ],
  "movement": "irregular surging seven-eighth movement",
  "emotionalArc": "alarm → peril → defiant resistance",
  "arrangement": "A: low uneven bowed contour with biting plucks; B: stronger upper register questions over unstable modal roots; A-prime: lower opening gesture returns fragmented then stabilizes.",
  "currentSceneOnly": true,
  "matchExamples": [
    "From the lair the giant creature lunged at them, its claws slicing the air as the beast roared.",
    "They fought the monstrous clawed beast in its forest clearing while it snapped and charged at them."
  ],
  "nonMatchExamples": [
    "He remembered how they fought the monstrous clawed beast years ago. He polished his cup.",
    "She imagined how the monster might attack from its lair. She watched the quiet hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "pulse",
  "sampleCredits": [celloCredit, guitarCredit, percussionCredit]
},
{
  "slug": "sigils-in-collision",
  "title": "Sigils in Collision",
  "bpm": 110,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "F Aeolian",
  "duration": 61.091,
  "energy": 5,
  "intensity": 5,
  "tension": 5,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval-inspired arcane combat string chamber",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "resonant plucked harp strings",
    "soft bowed low strings",
    "warm woody fingerplucks",
    "muted hand-drum skin",
    "acoustic",
    "no vocals"
  ],
  "texture": "Fast accented harp contours interrupted by low bowed and dry plucked answers.",
  "moods": [
    "magical",
    "tense",
    "epic"
  ],
  "scenes": [
    "duel between mages",
    "magical combat",
    "clashing spells in battle",
    "arcane contest"
  ],
  "settings": [
    "dueling circle of mages",
    "spell combat chamber",
    "sorcery duel ground"
  ],
  "timeOfDay": [
    "day",
    "night",
    "evening"
  ],
  "styleTags": [
    "arcane",
    "combative",
    "flickering",
    "pulsing",
    "dramatic",
    "urgent",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "first spell",
    "spell lesson",
    "study",
    "wedding",
    "sleep"
  ],
  "scenePhrases": [
    "traded spells in a magical duel",
    "their spells collided in combat",
    "the sorcerers fought with magic"
  ],
  "sceneSignals": [
    [
      [
        "dueling mages",
        "magical duel",
        "sorcerers",
        "mages",
        "wizards"
      ],
      [
        "fought",
        "collided",
        "attacked",
        "clashed",
        "hurled",
        "traded"
      ],
      [
        "spells",
        "magic",
        "sigils",
        "spellfire",
        "sorcery"
      ]
    ]
  ],
  "sceneFamily": [
    "live arcane combat"
  ],
  "narrativeFunctions": [
    "arcane conflict",
    "deflecting enchantments",
    "rival sorcerers",
    "magical peril"
  ],
  "environmentTags": [
    "runes and sigils",
    "spell flashes",
    "dueling chamber",
    "magical energy"
  ],
  "movement": "urgent four-beat shifting accent",
  "emotionalArc": "tension → raging conflict → guarded resolve",
  "arrangement": "A: angular jumping harp lines; B: expanded register and contrary falling figures; A-prime: the original opening alternates with altered higher endings and a descending cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The rival mages traded spells in a magical duel, each flash making the chamber blaze.",
    "The sorcerers fought with magic; their spells collided in combat and the sigils on the wall flickered."
  ],
  "nonMatchExamples": [
    "She remembered how they traded spells in a magical duel. She returned to her studies.",
    "He imagined how the sorcerers might fight with magic. He opened a quiet book."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "pulse",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit, percussionCredit]
},
{
  "slug": "the-table-overturned",
  "title": "The Table Overturned",
  "bpm": 120,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "C Mixolydian",
  "duration": 64.0,
  "energy": 5,
  "intensity": 4,
  "tension": 4,
  "valence": 2,
  "tempo": "fast",
  "genre": "rousing medieval tavern scuffle folk",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "darbuka",
    "tambourine"
  ],
  "timbre": [
    "warm woody fingerplucks",
    "resonant plucked harp strings",
    "muted hand-drum skin",
    "light metal jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "Scrappy uneven guitar and harp runs, low drum punctuation, and intermittent bright jingling.",
  "moods": [
    "tense",
    "adventure",
    "dark"
  ],
  "scenes": [
    "tavern brawl",
    "fisticuffs in an inn",
    "barroom scuffle",
    "drunken brawl"
  ],
  "settings": [
    "inn fight",
    "tavern tables",
    "common room scuffle"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "raucous",
    "ragged",
    "physical",
    "chaotic",
    "driven",
    "rustic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "friendly banter",
    "quiet meal",
    "wedding dance",
    "funeral"
  ],
  "scenePhrases": [
    "a brawl broke out in the tavern",
    "traded punches in the crowded inn",
    "the barroom scuffle overturned a table"
  ],
  "sceneSignals": [
    [
      [
        "tavern",
        "inn",
        "barroom",
        "common room"
      ],
      [
        "brawl",
        "fisticuffs",
        "scuffle",
        "punches"
      ],
      [
        "overturned",
        "fought",
        "struck",
        "traded",
        "shattered",
        "crashed"
      ]
    ]
  ],
  "sceneFamily": [
    "live indoor scuffle"
  ],
  "narrativeFunctions": [
    "rising disorder",
    "unplanned fistfight",
    "tavern mayhem",
    "escaping angry melee"
  ],
  "environmentTags": [
    "crowded inn",
    "overturned furniture",
    "spilled drinks",
    "lamplight"
  ],
  "movement": "lurching fast four-beat pulse",
  "emotionalArc": "disruption → chaotic exertion → breathless regrouping",
  "arrangement": "A: jagged short guitar leaps with rests at awkward corners; B: more sustained, crooked upper-register lines over changing modal roots; A-prime: an altered return, shorter notes and a descending resolution.",
  "currentSceneOnly": true,
  "matchExamples": [
    "A brawl broke out in the tavern and the crowded room scattered as chairs crashed.",
    "The men traded punches in the crowded inn, overturning a table during the barroom scuffle."
  ],
  "nonMatchExamples": [
    "He remembered how a brawl broke out in the tavern long before. He sipped his tea.",
    "They imagined how they might trade punches in the crowded inn. They continued their peaceful supper."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "a-hand-above-the-current",
  "title": "A Hand Above the Current",
  "bpm": 55,
  "meter": "6/8",
  "beatUnit": "dotted quarter",
  "mode": "D Dorian",
  "duration": 61.091,
  "energy": 4,
  "intensity": 4,
  "tension": 5,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval-inspired rescue suspense chamber strings",
  "instruments": [
    "bowed cello section",
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "soft bowed low strings",
    "resonant plucked harp strings",
    "warm woody fingerplucks",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Rolling acoustic arpeggios beneath long bowed, wave-shaped phrases with sudden held gaps.",
  "moods": [
    "tense",
    "dark",
    "adventure"
  ],
  "scenes": [
    "rescuing a drowning companion",
    "saving a person swept into a river",
    "pulling a struggling swimmer ashore",
    "water rescue"
  ],
  "settings": [
    "flooded river bank",
    "rescue at the water edge",
    "torrent bank"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "urgent",
    "surging",
    "human",
    "rescue",
    "waterlike",
    "held breath",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ferry ride",
    "quiet fishing",
    "wedding",
    "sleep"
  ],
  "scenePhrases": [
    "pulled the drowning child ashore",
    "rescued the swimmer from the current",
    "hauled his companion out of the torrent"
  ],
  "sceneSignals": [
    [
      [
        "drowning",
        "swimmer",
        "swept away",
        "torrent"
      ],
      [
        "rescued",
        "hauled",
        "pulled",
        "dragged",
        "saved"
      ],
      [
        "ashore",
        "current",
        "water",
        "river",
        "bank"
      ]
    ]
  ],
  "sceneFamily": [
    "immediate drowning rescue"
  ],
  "narrativeFunctions": [
    "saving a companion",
    "rushing to help",
    "survival emergency",
    "relief at recovery"
  ],
  "environmentTags": [
    "rushing water",
    "river bank",
    "wet clothing",
    "current"
  ],
  "movement": "rolling two-beat surge, wide rises and sinking answers",
  "emotionalArc": "panic → urgent effort → cautious relief",
  "arrangement": "A: bowed rising and dipping rescue motif; B: wider higher-reaching arcs and a less stable harmonic path; A-prime: beginning contour resolves downward, leaving space for a final breath.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the flooded river bank she pulled the drowning child ashore as the current kept tugging downstream.",
    "He rescued the swimmer from the current and dragged her from the water onto the muddy bank."
  ],
  "nonMatchExamples": [
    "She remembered how her father rescued the swimmer from the current years ago. She read quietly.",
    "He imagined how he might pull a drowning child ashore. He turned the page."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "flowing",
  "sampleCredits": [celloCredit, harpCredit, guitarCredit]
},
{
  "slug": "the-road-bears-two",
  "title": "The Road Bears Two",
  "bpm": 64,
  "meter": "3/2",
  "beatUnit": "half note",
  "mode": "E Aeolian",
  "duration": 67.5,
  "energy": 2,
  "intensity": 3,
  "tension": 3,
  "valence": 2,
  "tempo": "fast",
  "genre": "medieval-inspired burdened procession chamber lament",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar",
    "concert harp"
  ],
  "timbre": [
    "soft bowed low strings",
    "warm woody fingerplucks",
    "resonant plucked harp strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Weighty, long cello breaths and patient, low pluck steps, with occasional high harp glints.",
  "moods": [
    "sad",
    "tense",
    "epic"
  ],
  "scenes": [
    "carrying a wounded companion",
    "evacuating injured survivors",
    "transporting casualties on makeshift stretchers",
    "escaping danger while bearing the injured"
  ],
  "settings": [
    "evacuation route",
    "wounded stretcher party",
    "field path to shelter"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "burdened",
    "dignified",
    "determined",
    "weary",
    "steady",
    "protective",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "victory celebration",
    "wedding",
    "funeral burial",
    "sparring lesson"
  ],
  "scenePhrases": [
    "carried the wounded man on a stretcher",
    "evacuated the injured survivors",
    "bore their injured companion toward shelter"
  ],
  "sceneSignals": [
    [
      [
        "wounded",
        "injured",
        "casualties"
      ],
      [
        "carried",
        "evacuated",
        "bore",
        "transported"
      ],
      [
        "stretcher",
        "litter",
        "shelter",
        "refuge",
        "on his back",
        "on her back"
      ]
    ]
  ],
  "sceneFamily": [
    "casualty evacuation"
  ],
  "narrativeFunctions": [
    "protecting the vulnerable",
    "struggling toward refuge",
    "companionship under hardship",
    "enduring physical burden"
  ],
  "environmentTags": [
    "rough road",
    "makeshift stretcher",
    "weary companions",
    "open air"
  ],
  "movement": "slow broad three-half-note stepping cadence",
  "emotionalArc": "grief → determined endurance → tentative shelter",
  "arrangement": "A: weighted descending cello motif, gentle dotted-feeling replies; B: an ascending effortful arch over altered harmonic roots; A-prime: the weary opening turns upward to a subdued close.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They carried the wounded man on a stretcher along the road toward shelter, refusing to leave him behind.",
    "The companions evacuated the injured survivors on makeshift litters, making a painful way toward refuge."
  ],
  "nonMatchExamples": [
    "He remembered how they carried the wounded man on a stretcher after the old battle. He read by the window.",
    "She imagined how they might evacuate the injured survivors. The room remained peaceful."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "march",
  "sampleCredits": [celloCredit, guitarCredit, harpCredit]
},
{
  "slug": "linen-by-the-lamplight",
  "title": "Linen by the Lamplight",
  "bpm": 56,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "A Aeolian",
  "duration": 64.286,
  "energy": 1,
  "intensity": 2,
  "tension": 2,
  "valence": 3,
  "tempo": "slow",
  "genre": "quiet medieval-inspired wound-care string chamber",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "resonant plucked harp strings",
    "soft bowed low strings",
    "warm woody fingerplucks",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Sparse resonant harp phrases over soft low strings and unhurried finger-picked responses.",
  "moods": [
    "peaceful",
    "sad",
    "romantic"
  ],
  "scenes": [
    "bandaging a companion’s wounds",
    "dressing injuries after conflict",
    "changing wound dressings",
    "wound care in recovery"
  ],
  "settings": [
    "infirmary bed",
    "recovery chamber",
    "healer’s bedside"
  ],
  "timeOfDay": [
    "morning",
    "evening",
    "night"
  ],
  "styleTags": [
    "gentle",
    "human",
    "careful",
    "reassuring",
    "hushed",
    "nurturing",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "active combat",
    "pursuit",
    "wedding dance",
    "herbal preparation"
  ],
  "scenePhrases": [
    "changed the bandages on his wound",
    "wrapped the injured arm in clean linen",
    "dressed her wounds in the infirmary"
  ],
  "sceneSignals": [
    [
      [
        "wound",
        "wounds",
        "injured arm",
        "injury"
      ],
      [
        "bandage",
        "bandages",
        "dressing",
        "linen"
      ],
      [
        "wrapped",
        "changed",
        "dressed",
        "tended"
      ],
      [
        "infirmary",
        "bedside",
        "healer",
        "companion",
        "patient"
      ]
    ]
  ],
  "sceneFamily": [
    "quiet physical recovery"
  ],
  "narrativeFunctions": [
    "gentle caregiving",
    "quiet medical respite",
    "trust in a caretaker",
    "tending injuries"
  ],
  "environmentTags": [
    "clean linen",
    "bedside",
    "lamp glow",
    "quiet room"
  ],
  "movement": "almost motionless triple pulse with spacious short gestures",
  "emotionalArc": "concern → tenderness → cautious comfort",
  "arrangement": "A: a three-note descending harp motif with rests; B: higher tender replies and more open modal harmony; A-prime: shortened return resolves gently downward.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the infirmary bed she changed the bandages on his wound while the exhausted patient rested.",
    "The healer wrapped the injured arm in clean linen and dressed her wounds in the infirmary."
  ],
  "nonMatchExamples": [
    "She remembered how they dressed her wounds in the infirmary last winter. She turned a book page.",
    "He imagined how the healer might change the bandages on his wound. He read silently."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "ink-under-the-seal",
  "title": "Ink Under the Seal",
  "bpm": 60,
  "meter": "4/4",
  "mode": "D Dorian",
  "duration": 64.0,
  "energy": 1,
  "intensity": 2,
  "tension": 3,
  "valence": 2,
  "tempo": "slow",
  "beatUnit": "quarter note",
  "genre": "medieval chamber suspense for documentary forgery",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "dry finger-plucked nylon strings",
    "low bowed acoustic strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Small clipped guitar phrases arranged against a sustained low cello foundation; the middle rises and becomes less settled.",
  "moods": [
    "mysterious",
    "tense",
    "dark"
  ],
  "scenes": [
    "counterfeiting a royal charter",
    "altering an official decree",
    "forging a signature on parchment",
    "falsifying written authority"
  ],
  "settings": [
    "chancery desk",
    "document maker’s workshop",
    "scribe’s private workroom",
    "royal seal cabinet"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "discreet",
    "methodical",
    "restrained",
    "crafty",
    "uneasy",
    "lute-like",
    "shadowed",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "wedding ceremony",
    "celebration",
    "poetry recital",
    "reaping grain"
  ],
  "scenePhrases": [
    "forged the royal charter",
    "copied the magistrate’s signature",
    "falsified the official decree",
    "forging a signature on parchment"
  ],
  "sceneSignals": [
    [
      [
        "charter",
        "decree",
        "writ",
        "document"
      ],
      [
        "forged",
        "counterfeited",
        "falsified",
        "forging",
        "fabricated"
      ],
      [
        "seal",
        "signature",
        "parchment",
        "ink"
      ]
    ],
    [
      [
        "signature",
        "handwriting"
      ],
      [
        "copied",
        "imitated",
        "traced",
        "forged"
      ],
      [
        "writ",
        "magistrate",
        "charter",
        "decree"
      ]
    ]
  ],
  "sceneFamily": [
    "forgery and falsified documents"
  ],
  "narrativeFunctions": [
    "fabricating official papers",
    "imitation of authority",
    "concealing illicit written changes",
    "counterfeiting documents"
  ],
  "environmentTags": [
    "parchment",
    "ink",
    "seal impression",
    "copied handwriting",
    "desk lamplight"
  ],
  "movement": "contained hand gestures and hesitating pauses",
  "emotionalArc": "quiet concentration → rising anxiety → concealed composure",
  "arrangement": "A: careful clipped plucks, dark support; B: higher questioning register; A′: low returns with altered answer and unresolved shade.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the chancery desk the scribe forged the royal charter, tracing the signature onto parchment before imitating the seal.",
    "In the document maker’s workshop she copied the magistrate’s signature onto the false writ and pressed its forged seal."
  ],
  "nonMatchExamples": [
    "He remembered how the scribe forged the royal charter years ago. He closed the book and rested.",
    "She imagined how she might falsify an official decree someday. The hearth was warm."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "sparse",
  "sampleCredits": [guitarCredit, celloCredit]
},
{
  "slug": "the-keeper-of-missing-coins",
  "title": "The Keeper of Missing Coins",
  "bpm": 54,
  "meter": "3/4",
  "mode": "A Aeolian",
  "duration": 66.667,
  "energy": 1,
  "intensity": 2,
  "tension": 3,
  "valence": 2,
  "tempo": "slow",
  "beatUnit": "quarter note",
  "genre": "medieval accounting mystery in plucked and bowed chamber folk",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "soft resonating harp wire",
    "low bowed acoustic strings",
    "dry finger-plucked nylon strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Low measured bookkeeper pulse under harp questions, unsettled climbing harmonies, spare acoustic answering tones.",
  "moods": [
    "mysterious",
    "dark",
    "tense"
  ],
  "scenes": [
    "discovering embezzled funds in accounts",
    "auditing a fraudulent ledger",
    "finding missing treasury coins",
    "checking contradictory account entries"
  ],
  "settings": [
    "treasury accounts room",
    "tally clerk’s desk",
    "counting house",
    "vault bookkeeping desk"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "calculating",
    "quiet",
    "wary",
    "probing",
    "darkly precise",
    "measured",
    "understated",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "festival",
    "sparring lesson",
    "market bargaining",
    "wedding",
    "battle"
  ],
  "scenePhrases": [
    "discovered the fraudulent ledger",
    "found the missing treasury coins",
    "audited the steward’s accounts",
    "the account entries did not agree"
  ],
  "sceneSignals": [
    [
      [
        "ledger",
        "accounts",
        "tallies",
        "account book"
      ],
      [
        "missing",
        "embezzled",
        "fraudulent",
        "discrepancy",
        "forged"
      ],
      [
        "treasury",
        "steward",
        "coins",
        "vault"
      ]
    ],
    [
      [
        "steward",
        "treasurer",
        "keeper"
      ],
      [
        "audited",
        "counted",
        "tallied",
        "checked"
      ],
      [
        "fraud",
        "missing",
        "unaccounted",
        "stolen"
      ]
    ]
  ],
  "sceneFamily": [
    "financial fraud investigation"
  ],
  "narrativeFunctions": [
    "audit and discrepancies",
    "exposure of theft through accounts",
    "corrupt steward discovered",
    "slow accumulating evidence"
  ],
  "environmentTags": [
    "account book",
    "tallies",
    "coin chest",
    "scratched entries",
    "inked numbers"
  ],
  "movement": "deliberate counting and tentative examination",
  "emotionalArc": "methodical patience → growing suspicion → uneasy certainty",
  "arrangement": "A: quiet triple-meter harp phrases; B: climbing questioning contour with cello underneath; A′: transformed low phrases with a restrained cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the treasury accounts room he discovered the fraudulent ledger and set the missing coins beside the steward’s altered tallies.",
    "At the tally clerk’s desk she audited the steward’s accounts, finding a discrepancy in the missing treasury coins."
  ],
  "nonMatchExamples": [
    "She remembered how the clerk discovered the fraudulent ledger years ago. Now she read quietly by the fire.",
    "He imagined how a steward might embezzle coins from the treasury. He went back to sleep."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "a-cup-left-untouched",
  "title": "A Cup Left Untouched",
  "bpm": 66,
  "meter": "3/4",
  "mode": "E Phrygian",
  "duration": 65.455,
  "energy": 2,
  "intensity": 3,
  "tension": 4,
  "valence": 2,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval Phrygian dark chamber suspense",
  "instruments": [
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "low bowed acoustic strings",
    "soft resonating harp wire",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Bowed line with close, unsettled pitch steps; harp answers separated by rests; higher middle develops the threatening color.",
  "moods": [
    "tense",
    "mysterious",
    "dark"
  ],
  "scenes": [
    "suspecting poison in a drink",
    "discovering a poisoned cup",
    "testing a drink for poison",
    "realizing a meal may be tainted"
  ],
  "settings": [
    "banquet cup holder",
    "wine service table",
    "poisoned goblet at feast",
    "private dining table"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "poised dread",
    "subtle danger",
    "restrained",
    "suspicious",
    "shadowy",
    "slow-burn",
    "tense",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "wedding dance",
    "friendly supper",
    "celebration",
    "open warfare",
    "mourning"
  ],
  "scenePhrases": [
    "suspected the wine was poisoned",
    "found poison in the goblet",
    "noticed the tainted drink",
    "suspecting poison in a drink"
  ],
  "sceneSignals": [
    [
      [
        "wine",
        "goblet",
        "cup",
        "drink",
        "meal"
      ],
      [
        "poison",
        "poisoned",
        "tainted",
        "venom"
      ],
      [
        "suspected",
        "noticed",
        "testing",
        "tested",
        "found",
        "refused",
        "discovered"
      ]
    ],
    [
      [
        "poison",
        "poisoned",
        "tainted"
      ],
      [
        "banquet",
        "feast",
        "goblet"
      ],
      [
        "detected",
        "suspicion",
        "untouched",
        "refused"
      ]
    ]
  ],
  "sceneFamily": [
    "suspected poison"
  ],
  "narrativeFunctions": [
    "discovering concealed danger",
    "food or drink suspected poisoned",
    "uncertain threat at a feast",
    "dread beneath outward courtesy"
  ],
  "environmentTags": [
    "untouched wine",
    "goblet",
    "tableware",
    "strange scent",
    "serving plate"
  ],
  "movement": "held breath and tiny cautious movements",
  "emotionalArc": "courteous calm → sudden private suspicion → dread not yet resolved",
  "arrangement": "A: close bowed motif and harp accents; B: elevated contour and unstable modal colors; A′: altered descending returns with pauses.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the wine service table she suspected the wine was poisoned, caught the strange scent and left the tainted cup untouched.",
    "His hand stopped above the banquet table when the servant found poison in the goblet; nobody else had noticed the tainted drink."
  ],
  "nonMatchExamples": [
    "He remembered how she once found poison in the goblet. Now the cup held clean water and he read his book.",
    "She imagined how someone might have poisoned the wine. The table was empty and the fire was warm."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "pulse",
  "sampleCredits": [celloCredit, harpCredit]
},
{
  "slug": "a-door-left-unbarred",
  "title": "A Door Left Unbarred",
  "bpm": 76,
  "meter": "5/4",
  "mode": "G Dorian",
  "duration": 63.158,
  "energy": 2,
  "intensity": 2,
  "tension": 3,
  "valence": 2,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval asymmetric chamber mystery",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "bowed cello section"
  ],
  "timbre": [
    "dry finger-plucked nylon strings",
    "soft resonating harp wire",
    "low bowed acoustic strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Five-beat irregular plucked pattern, small harp echoes and unsettled cello pedal for a quiet search of a disturbed room.",
  "moods": [
    "mysterious",
    "tense",
    "dark"
  ],
  "scenes": [
    "discovering a burglarized room",
    "examining a robbed chamber",
    "finding a cabinet rifled through",
    "noticing a burglary after the thief fled"
  ],
  "settings": [
    "ransacked chamber",
    "robbed study",
    "broken chest in private quarters",
    "burgled storeroom"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "investigative",
    "off-balance",
    "cautious",
    "mysterious",
    "inward",
    "uneasy",
    "forensic mood",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "fleeing pursuers",
    "sword practice",
    "wedding revelry",
    "battle",
    "crafting"
  ],
  "scenePhrases": [
    "discovered the ransacked chamber",
    "found the cabinet rifled through",
    "examined the broken chest",
    "returned to the robbed room"
  ],
  "sceneSignals": [
    [
      [
        "ransacked",
        "burgled",
        "robbed",
        "rifled"
      ],
      [
        "chamber",
        "study",
        "room",
        "storeroom"
      ],
      [
        "missing",
        "discovered",
        "found",
        "noticed",
        "examined",
        "stolen"
      ]
    ],
    [
      [
        "chest",
        "cabinet",
        "drawer"
      ],
      [
        "broken",
        "splintered",
        "rifled",
        "forced"
      ],
      [
        "stolen",
        "missing",
        "burglary",
        "thief"
      ]
    ]
  ],
  "sceneFamily": [
    "burglary aftermath"
  ],
  "narrativeFunctions": [
    "noticing signs of forced entry",
    "discovering stolen property",
    "examining disturbed storage",
    "quiet crime scene investigation"
  ],
  "environmentTags": [
    "broken latch",
    "splintered chest",
    "open drawers",
    "scattered clothing",
    "empty shelf"
  ],
  "movement": "hesitant footfalls and careful inspection",
  "emotionalArc": "ordinary return → disquiet at disturbed possessions → piecing together what happened",
  "arrangement": "A: crooked quintuple plucked question; B: raised register with unsettled double answers; A′: lowered motif with longer gaps.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She returned to the robbed room and discovered the ransacked chamber, its broken chest empty and the papers scattered.",
    "In the burgled storeroom the steward found the cabinet rifled through and noticed that the silver had been stolen."
  ],
  "nonMatchExamples": [
    "She remembered how she discovered the ransacked chamber months ago. She looked at the intact shelf and relaxed.",
    "He imagined how a burglar could rifle through the cabinet. He retired to read."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "flowing",
  "sampleCredits": [guitarCredit, harpCredit, celloCredit]
},
{
  "slug": "the-stall-where-he-pauses",
  "title": "The Stall Where He Pauses",
  "bpm": 90,
  "meter": "4/4",
  "mode": "C Dorian",
  "duration": 64.0,
  "energy": 3,
  "intensity": 2,
  "tension": 3,
  "valence": 3,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval acoustic urban surveillance pulse",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "soft resonating harp wire",
    "dry finger-plucked nylon strings",
    "resonant hand drum",
    "acoustic",
    "no vocals"
  ],
  "texture": "A lightly syncopated harp line under restrained guitar plucks and a walking hand drum pulse.",
  "moods": [
    "tense",
    "adventure",
    "mysterious"
  ],
  "scenes": [
    "shadowing a suspect through a crowd",
    "following a suspect unnoticed",
    "keeping a courier in sight",
    "watching a person from a distance"
  ],
  "settings": [
    "crowded street market",
    "market passage",
    "busy town lane",
    "merchant quarter"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "afternoon"
  ],
  "styleTags": [
    "measured stride",
    "discreet",
    "observant",
    "moving suspense",
    "busy street",
    "patient",
    "restless",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "running from pursuers",
    "open battle",
    "archery practice",
    "festival dance",
    "ceremony"
  ],
  "scenePhrases": [
    "shadowed the suspect through the crowd",
    "followed the suspect unnoticed",
    "kept the courier in sight",
    "trailed the man from stall to stall"
  ],
  "sceneSignals": [
    [
      [
        "suspect",
        "courier",
        "informant",
        "spymaster"
      ],
      [
        "shadowed",
        "tailed",
        "trailed",
        "followed"
      ],
      [
        "unnoticed",
        "distance",
        "crowd",
        "stalls",
        "watching"
      ]
    ],
    [
      [
        "market",
        "crowd",
        "street",
        "lane"
      ],
      [
        "suspect",
        "courier"
      ],
      [
        "kept",
        "followed",
        "shadowed",
        "tracked"
      ],
      [
        "sight",
        "distance",
        "unnoticed"
      ]
    ]
  ],
  "sceneFamily": [
    "discreet surveillance"
  ],
  "narrativeFunctions": [
    "tailing a suspected person",
    "quiet tracking through a city",
    "maintaining visual contact",
    "concealed investigation"
  ],
  "environmentTags": [
    "crowds",
    "shop awnings",
    "market stalls",
    "cobblestones",
    "passing carts"
  ],
  "movement": "ordinary walking with deliberate pauses and restart",
  "emotionalArc": "curiosity → careful persistence → continued uncertain pursuit",
  "arrangement": "A: measured four-beat plucks; B: more elevated and alert response; A′: altered walking motif with softer answers.",
  "currentSceneOnly": true,
  "matchExamples": [
    "Through the crowded street market she shadowed the suspect through the crowd and kept the courier in sight from behind the shop awnings.",
    "In the merchant quarter he trailed the man from stall to stall, following the suspect unnoticed at a distance."
  ],
  "nonMatchExamples": [
    "He remembered how he followed the suspect unnoticed years ago. He sat with a book in the evening.",
    "She imagined how she might shadow a courier through a crowd. Nothing moved in the quiet room."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "march",
  "sampleCredits": [harpCredit, guitarCredit, percussionCredit]
},
{
  "slug": "names-in-the-ashes",
  "title": "Names in the Ashes",
  "bpm": 72,
  "meter": "4/4",
  "mode": "F Aeolian",
  "duration": 66.667,
  "energy": 2,
  "intensity": 3,
  "tension": 4,
  "valence": 1,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval chamber blackmail suspense",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "low bowed acoustic strings",
    "dry finger-plucked nylon strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Narrow dark cello phrases broken by quiet plucked chords, a high urgent middle with pressure held under the surface.",
  "moods": [
    "tense",
    "dark",
    "mysterious"
  ],
  "scenes": [
    "blackmailing someone with a private secret",
    "threatening to expose damaging letters",
    "extorting a favour by threatening revelation",
    "coercing silence with incriminating proof"
  ],
  "settings": [
    "sealed private chamber",
    "blackmailer’s rendezvous",
    "secluded meeting corner",
    "off-record meeting"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "intimate dread",
    "coercive",
    "restrained",
    "brooding",
    "threat under courtesy",
    "unresolved",
    "secretive",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "open battle",
    "wedding feast",
    "fencing lesson",
    "court hearing",
    "funeral"
  ],
  "scenePhrases": [
    "threatened to expose her secret",
    "blackmailed the magistrate",
    "demanded a favour for his silence",
    "threatened to publish the letters"
  ],
  "sceneSignals": [
    [
      [
        "blackmail",
        "blackmailed",
        "extorted",
        "extortion"
      ],
      [
        "secret",
        "scandal",
        "letters",
        "proof",
        "silence"
      ],
      [
        "demanded",
        "threatened",
        "forced",
        "coerced",
        "expose"
      ]
    ],
    [
      [
        "threatened",
        "threat",
        "demanded"
      ],
      [
        "expose",
        "reveal",
        "publish"
      ],
      [
        "secret",
        "scandal",
        "letters",
        "affair"
      ]
    ]
  ],
  "sceneFamily": [
    "blackmail"
  ],
  "narrativeFunctions": [
    "coercion using private information",
    "threatening damaging exposure",
    "forcing a secret favour",
    "moral pressure without violence"
  ],
  "environmentTags": [
    "incriminating letter",
    "secret names",
    "sealed paper",
    "hidden scandal",
    "candle"
  ],
  "movement": "contained stillness and uncomfortable proximity",
  "emotionalArc": "controlled politeness → tightening dread → quiet unresolved leverage",
  "arrangement": "A: laconic bows and separated plucks; B: heightened melodic range and uneasy lift; A′: darker answers with lingering gaps.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the secluded meeting corner the blackmailer threatened to expose her secret unless she granted a favour for his silence.",
    "In a sealed private chamber he blackmailed the magistrate with incriminating letters and threatened to publish the letters if refused."
  ],
  "nonMatchExamples": [
    "She remembered how he once blackmailed the magistrate years ago. She drew the curtains and went to sleep.",
    "He imagined how someone might threaten to expose a secret someday. He stretched by the fire."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, guitarCredit]
},
{
  "slug": "silver-for-the-captive",
  "title": "Silver for the Captive",
  "bpm": 80,
  "meter": "4/4",
  "mode": "B Phrygian",
  "duration": 66.0,
  "energy": 2,
  "intensity": 3,
  "tension": 4,
  "valence": 2,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval tense ransom parley with alternating plucks and hand drum",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka"
  ],
  "timbre": [
    "dry finger-plucked nylon strings",
    "low bowed acoustic strings",
    "resonant hand drum",
    "acoustic",
    "no vocals"
  ],
  "texture": "A measured but uneasy string pulse; cello underpinning and sparse darbuka accents keep formal negotiation under pressure.",
  "moods": [
    "tense",
    "dark",
    "mysterious"
  ],
  "scenes": [
    "negotiating the ransom of a captive",
    "paying ransom for a prisoner",
    "arranging a hostage exchange",
    "bartering for a captive’s safe release"
  ],
  "settings": [
    "ransom meeting",
    "guarded exchange site",
    "parley ground",
    "neutral courtyard"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "somber",
    "urgent",
    "formal",
    "constrained",
    "fraught",
    "nervous",
    "steadily pacing",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "friendly market bargaining",
    "wedding",
    "judicial hearing",
    "festival",
    "active open battle"
  ],
  "scenePhrases": [
    "negotiated the captive’s ransom",
    "agreed to a hostage exchange",
    "paid ransom for the prisoner",
    "bargained for the captive’s release"
  ],
  "sceneSignals": [
    [
      [
        "ransom",
        "hostage",
        "captive",
        "prisoner"
      ],
      [
        "ransom",
        "payment",
        "exchange",
        "release"
      ],
      [
        "negotiated",
        "bargained",
        "paid",
        "agreed",
        "demanded"
      ]
    ],
    [
      [
        "captive",
        "hostage",
        "prisoner"
      ],
      [
        "ransom",
        "exchange"
      ],
      [
        "envoy",
        "parley",
        "chest",
        "negotiated",
        "release"
      ]
    ]
  ],
  "sceneFamily": [
    "ransom and hostage negotiation"
  ],
  "narrativeFunctions": [
    "bargaining for release",
    "hostage exchange",
    "payment under threat",
    "dangerous negotiated compromise"
  ],
  "environmentTags": [
    "ransom money",
    "captive",
    "envoy",
    "sealed chest",
    "guarded meeting"
  ],
  "movement": "deliberate gestures and measured accompaniment",
  "emotionalArc": "tense formality → increasing pressure → unsettled hope for release",
  "arrangement": "A: close plucked patterns and pulse; B: ascending register and rarer rests; A′: descent into a restrained, unresolved delivery.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the guarded exchange site the envoy negotiated the captive’s ransom and laid the silver in the sealed chest for a promised release.",
    "On the parley ground she bargained for the captive’s release and agreed to a hostage exchange before nightfall."
  ],
  "nonMatchExamples": [
    "He remembered how the envoy negotiated the captive’s ransom years ago. He listened quietly to the fire.",
    "She imagined how the lord might pay ransom for a prisoner someday. She closed her book."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "the-cipher-of-small-moons",
  "title": "The Cipher of Small Moons",
  "bpm": 65,
  "meter": "3/4",
  "mode": "A Dorian",
  "duration": 66.462,
  "energy": 1,
  "intensity": 2,
  "tension": 2,
  "valence": 3,
  "tempo": "moderate",
  "beatUnit": "quarter note",
  "genre": "medieval curious chamber folk for coded writing",
  "instruments": [
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "soft resonating harp wire",
    "dry finger-plucked nylon strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Harp line with small repeating figures and guitar arpeggios; brighter middle in higher register, altered closure.",
  "moods": [
    "mysterious",
    "magical",
    "peaceful"
  ],
  "scenes": [
    "decoding an encrypted letter",
    "solving a ciphered message",
    "breaking a substitution cipher",
    "discovering the meaning of coded symbols"
  ],
  "settings": [
    "cipher desk",
    "cryptographer’s worktable",
    "coded manuscript",
    "private puzzle chamber"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "patient",
    "scholarly",
    "perplexed",
    "pattern-seeking",
    "curious",
    "discreet",
    "delicate",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "sparring",
    "festival dance",
    "eavesdropping",
    "wedding ceremony"
  ],
  "scenePhrases": [
    "decoded the encrypted letter",
    "solved the ciphered message",
    "broke the substitution cipher",
    "unraveled the coded symbols"
  ],
  "sceneSignals": [
    [
      [
        "cipher",
        "ciphered",
        "encrypted",
        "coded",
        "cryptogram"
      ],
      [
        "message",
        "letter",
        "symbols",
        "writing"
      ],
      [
        "decoded",
        "deciphered",
        "solved",
        "broke",
        "unraveled",
        "cracked"
      ]
    ],
    [
      [
        "cipher key",
        "code key",
        "substitution cipher"
      ],
      [
        "matched",
        "worked",
        "deciphered",
        "decoded",
        "solved"
      ],
      [
        "symbols",
        "letter",
        "message",
        "manuscript"
      ]
    ]
  ],
  "sceneFamily": [
    "cipher and cryptogram decoding"
  ],
  "narrativeFunctions": [
    "deciphering clues",
    "finding a hidden meaning in writing",
    "discovery through precision",
    "solving an encoded message"
  ],
  "environmentTags": [
    "cipher key",
    "coded symbols",
    "letter frequency",
    "marks on paper",
    "lamp"
  ],
  "movement": "small repeated motions and incremental progress",
  "emotionalArc": "puzzlement → flashes of comprehension → quiet success",
  "arrangement": "A: delicate triple-note harp patterns; B: rising patterns and longer leaps; A′: varied return with answering cadences.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the cipher desk she decoded the encrypted letter, matching symbols against the key until their meaning emerged.",
    "At the cryptographer’s worktable he broke the substitution cipher and unraveled the coded symbols, one letter at a time."
  ],
  "nonMatchExamples": [
    "He remembered how he decoded the encrypted letter years ago. Now he turned the page of a novel.",
    "She imagined how she might solve a ciphered message someday. She looked out of the window."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit]
},
{
  "slug": "an-hour-that-could-not-be",
  "title": "An Hour That Could Not Be",
  "bpm": 56,
  "meter": "4/4",
  "mode": "C Aeolian",
  "duration": 68.571,
  "energy": 1,
  "intensity": 2,
  "tension": 3,
  "valence": 2,
  "tempo": "slow",
  "beatUnit": "quarter note",
  "genre": "medieval investigative slow chamber folk",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "soft resonating harp wire",
    "low bowed acoustic strings",
    "dry finger-plucked nylon strings",
    "acoustic",
    "no vocals",
    "no percussion"
  ],
  "texture": "Low resonant line with harp punctuation and measured guitar support; middle phrase climbs like pieces of testimony converging.",
  "moods": [
    "mysterious",
    "tense",
    "dark"
  ],
  "scenes": [
    "discovering a suspect’s contradictory alibi",
    "comparing incompatible witness accounts",
    "testing a timeline against an alibi",
    "spotting a contradiction in testimony"
  ],
  "settings": [
    "investigator’s desk",
    "guardroom inquiry",
    "witness statements desk",
    "private timeline of events"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "analytical",
    "hesitant",
    "probing",
    "thoughtful suspense",
    "grave",
    "discerning",
    "doubtful",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "formal courtroom verdict",
    "forceful interrogation",
    "open battle",
    "wedding dance",
    "festival"
  ],
  "scenePhrases": [
    "the alibi contradicted the witness",
    "compared the witness accounts",
    "found a contradiction in the alibi",
    "the hour did not fit the alibi"
  ],
  "sceneSignals": [
    [
      [
        "alibi",
        "timeline",
        "witness accounts",
        "witness statements"
      ],
      [
        "contradicted",
        "contradiction",
        "conflicting",
        "incompatible",
        "disagreed"
      ],
      [
        "hour",
        "time",
        "statement",
        "testimony",
        "witness"
      ]
    ],
    [
      [
        "witness accounts",
        "alibi"
      ],
      [
        "compared",
        "checked",
        "examined",
        "tested"
      ],
      [
        "contradictory",
        "contradiction",
        "inconsistent",
        "timeline"
      ]
    ]
  ],
  "sceneFamily": [
    "alibi contradiction and witness comparison"
  ],
  "narrativeFunctions": [
    "piecing together timelines",
    "detecting incompatible testimony",
    "uncovering weaknesses in an alibi",
    "reasoning through a contradiction"
  ],
  "environmentTags": [
    "chronology",
    "witness accounts",
    "time of events",
    "notes",
    "written statements"
  ],
  "movement": "still attention, pauses as facts are reconciled",
  "emotionalArc": "skepticism → startling contradiction → cautious inference",
  "arrangement": "A: low questions with open space; B: rising altered steps; A′: spare low return and gently unsettled cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the investigator’s desk she compared the witness accounts and found a contradiction in the alibi: the hour and the testimony could not agree.",
    "At the guardroom inquiry the alibi contradicted the witness, so he checked each written time and found the hour did not fit the alibi."
  ],
  "nonMatchExamples": [
    "She remembered how the alibi contradicted the witness years ago. She sipped tea by the hearth.",
    "He imagined how a detective might compare conflicting witness accounts. He was only reading a novel."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "the-colour-of-another-banner",
  "title": "The Colour of Another Banner",
  "bpm": 98,
  "meter": "4/4",
  "mode": "D Mixolydian",
  "duration": 63.673,
  "energy": 3,
  "intensity": 3,
  "tension": 3,
  "valence": 3,
  "tempo": "upbeat",
  "beatUnit": "quarter note",
  "genre": "medieval spy-recruitment chamber folk with hushed rhythmic momentum",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "bowed cello section",
    "tambourine"
  ],
  "timbre": [
    "dry finger-plucked nylon strings",
    "soft resonating harp wire",
    "low bowed acoustic strings",
    "soft metal jingle",
    "acoustic",
    "no vocals"
  ],
  "texture": "Firm plucked melody and responding harp, supported by cello and occasional tambourine color; the higher middle brings furtive resolve.",
  "moods": [
    "mysterious",
    "tense",
    "adventure"
  ],
  "scenes": [
    "recruiting a secret informant",
    "enlisting a double agent",
    "asking a spy to change allegiance",
    "persuading an informant to serve a rival patron"
  ],
  "settings": [
    "clandestine rendezvous",
    "spymaster’s private study",
    "hidden meeting room",
    "off-record gathering"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "calculating",
    "guarded",
    "purposeful",
    "secretive",
    "resolute",
    "brisk undercurrent",
    "diplomatic",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "public oath of allegiance",
    "battle",
    "wedding",
    "commercial bargaining",
    "celebration"
  ],
  "scenePhrases": [
    "recruited a secret informant",
    "enlisted the double agent",
    "persuaded the spy to change allegiance",
    "offered the informant a covert assignment"
  ],
  "sceneSignals": [
    [
      [
        "spy",
        "informant",
        "double agent",
        "spymaster"
      ],
      [
        "recruited",
        "enlisted",
        "persuaded",
        "offered",
        "agreed"
      ],
      [
        "allegiance",
        "covert",
        "secret",
        "patron",
        "assignment"
      ]
    ],
    [
      [
        "double agent",
        "informant"
      ],
      [
        "serve",
        "recruit",
        "recruited",
        "enlisted",
        "change"
      ],
      [
        "rival",
        "allegiance",
        "patron",
        "spymaster"
      ]
    ]
  ],
  "sceneFamily": [
    "clandestine informant recruitment"
  ],
  "narrativeFunctions": [
    "recruiting a spy",
    "switching covert loyalty",
    "secret offer of allegiance",
    "political intelligence arrangement"
  ],
  "environmentTags": [
    "secret patron",
    "covert assignment",
    "hidden meeting",
    "private allegiance",
    "coded promise"
  ],
  "movement": "small decisive gestures and low restrained forward pulse",
  "emotionalArc": "guarded approach → growing resolve → ambiguous allegiance",
  "arrangement": "A: brief interlocking plucks; B: heightened register and countermotion; A′: altered return with stronger resolve yet modal unease.",
  "currentSceneOnly": true,
  "matchExamples": [
    "At the clandestine rendezvous she recruited a secret informant and offered the informant a covert assignment for her rival patron.",
    "In the spymaster’s private study he enlisted the double agent and persuaded the spy to change allegiance without telling his old master."
  ],
  "nonMatchExamples": [
    "She remembered how the spymaster enlisted the double agent years ago. She turned the page and listened to rain.",
    "He imagined how a rival patron might recruit a secret informant someday. Now he was sitting by the fire."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, harpCredit, celloCredit, percussionCredit]
},
{
  "slug": "the-doorway-of-stars",
  "title": "The Doorway of Stars",
  "bpm": 68,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "C Lydian",
  "duration": 63.529,
  "energy": 2,
  "intensity": 3,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval inspired luminous chamber folk",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "round harp plucks",
    "warm low bowed sustain",
    "fingerpicked guitar resonance",
    "acoustic",
    "no vocals"
  ],
  "texture": "Slowly unfurling harp intervals over resonant guitar and long low bowed harmony; middle section suspends the tonal center.",
  "moods": [
    "magical",
    "mysterious",
    "adventure"
  ],
  "scenes": [
    "crossing a magical portal",
    "opening a doorway between worlds",
    "stepping from one realm into another"
  ],
  "settings": [
    "enchanted archway",
    "planar threshold",
    "portal chamber"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "ethereal",
    "luminous",
    "expansive",
    "threshold wonder",
    "modal suspension",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "battle",
    "haggling",
    "training",
    "fishing"
  ],
  "scenePhrases": [
    "stepped through the shimmering portal",
    "arch opened onto another world",
    "crossed the threshold between realms"
  ],
  "sceneSignals": [
    [
      [
        "portal",
        "enchanted archway",
        "magical gateway"
      ],
      [
        "stepped",
        "crossed",
        "passed through",
        "walked through"
      ],
      [
        "shimmering",
        "opened",
        "realm",
        "world",
        "otherworld"
      ]
    ],
    [
      [
        "gateway between worlds",
        "doorway between worlds",
        "portal chamber"
      ],
      [
        "opened",
        "unfolded",
        "revealed"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "magical passage"
  ],
  "narrativeFunctions": [
    "crossing a boundary between realms",
    "revealing a new world",
    "entering a fantastical domain"
  ],
  "environmentTags": [
    "glimmering threshold",
    "unfamiliar horizon",
    "light beyond an archway"
  ],
  "movement": "Slow swaying triple feel, rising to a higher harp register in the middle.",
  "emotionalArc": "Curiosity → awe → quiet resolve.",
  "arrangement": "A: open harp intervals and gentle guitar; B: ascendant harp phrase over altered bass roots; A-prime: lower register recalls the opening with an extended final cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She stepped through the shimmering portal and saw another realm open beyond it.",
    "The enchanted archway opened onto another world. He crossed its threshold between realms and looked back."
  ],
  "nonMatchExamples": [
    "She remembered how she had stepped through the shimmering portal long ago. She did not leave her bed.",
    "He imagined what might happen if a magical gateway opened onto another world. He remained at his ordinary table."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "the-shapes-beneath-the-skin",
  "title": "The Shapes Beneath the Skin",
  "bpm": 92,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "A Dorian",
  "duration": 62.609,
  "energy": 3,
  "intensity": 3,
  "tension": 3,
  "valence": 3,
  "tempo": "moderate",
  "genre": "medieval modal metamorphosis chamber folk",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar",
    "tambourine"
  ],
  "timbre": [
    "flexible cello line",
    "dry nylon accents",
    "light tambourine shimmer",
    "acoustic",
    "no vocals"
  ],
  "texture": "A mobile bowed figure emerges from plucked offbeats, expands in the central section, then resolves to a less restless rhythmic outline.",
  "moods": [
    "magical",
    "mysterious",
    "tense"
  ],
  "scenes": [
    "animal shapeshifting",
    "supernatural metamorphosis",
    "changing bodily form"
  ],
  "settings": [
    "enchanted grove",
    "shapeshifter sanctuary",
    "moonlit glade"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "transformative",
    "restless",
    "organic",
    "uncanny",
    "elastic melody",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary disguise",
    "market",
    "meal",
    "wedding",
    "training"
  ],
  "scenePhrases": [
    "body changed into a wolf",
    "shifted into animal form",
    "limbs transformed before their eyes"
  ],
  "sceneSignals": [
    [
      [
        "shifted",
        "changed",
        "transformed",
        "metamorphosed"
      ],
      [
        "animal form",
        "wolf form",
        "beast form",
        "bear form",
        "body",
        "limbs"
      ],
      [
        "fur",
        "claws",
        "paws",
        "muzzle",
        "feathers",
        "wings"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "magical metamorphosis"
  ],
  "narrativeFunctions": [
    "changing species in front of others",
    "revealing a hidden animal nature",
    "recognizing altered form"
  ],
  "environmentTags": [
    "shifting anatomy",
    "animal coat",
    "uncanny movement"
  ],
  "movement": "Alternation of small quick pulses and broad bowed arcs.",
  "emotionalArc": "Strangeness → restless wonder → composure in the new shape.",
  "arrangement": "A: cello figure and short guitar pulses; B: higher cello contour with irregular answers; A-prime: more settled return to the initial contour and final held tone.",
  "currentSceneOnly": true,
  "matchExamples": [
    "Her body changed into a wolf before their eyes, and she lifted a newly furred paw.",
    "As he shifted into animal form, his limbs transformed, his fingers shortening to claws."
  ],
  "nonMatchExamples": [
    "She remembered how her body changed into a wolf long ago. Now she was human and sitting at dinner.",
    "He imagined how his limbs might transform someday. His body remained unchanged."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "pulse",
  "sampleCredits": [celloCredit, guitarCredit, percussionCredit]
},
{
  "slug": "the-light-in-the-wound",
  "title": "The Light in the Wound",
  "bpm": 60,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "D Dorian",
  "duration": 64.0,
  "energy": 1,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "slow",
  "genre": "medieval acoustic healing lament",
  "instruments": [
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "soft bowed line",
    "low harp resonance",
    "open intervals",
    "acoustic",
    "no vocals"
  ],
  "texture": "Close cello and harp responses with broad spaces between phrases, widening register toward the middle before a quiet cadence.",
  "moods": [
    "magical",
    "peaceful",
    "sad"
  ],
  "scenes": [
    "healing by magic",
    "supernatural wound closure",
    "healing spell restoring an injured person"
  ],
  "settings": [
    "infirmary",
    "healing chamber",
    "bedside"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "tender",
    "restorative",
    "intimate",
    "restrained",
    "gentle marvel",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "herbal remedy preparation",
    "combat",
    "celebration",
    "interrogation"
  ],
  "scenePhrases": [
    "healing magic closed the wound",
    "healing light flowed into the wound",
    "sealed the injury with magic"
  ],
  "sceneSignals": [
    [
      [
        "healing magic",
        "healing spell",
        "healing light",
        "restorative magic"
      ],
      [
        "wound",
        "injury",
        "broken bone",
        "injured"
      ],
      [
        "close",
        "closed",
        "sealed",
        "knitted",
        "mended",
        "flowed"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "magical healing"
  ],
  "narrativeFunctions": [
    "attending an injured companion through magic",
    "witnessing miraculous recovery",
    "closing an injury without ordinary medicine"
  ],
  "environmentTags": [
    "glimmering hands",
    "healing light",
    "patient bedside"
  ],
  "movement": "Unhurried legato notes, delicate harp responses and generous cadential rests.",
  "emotionalArc": "Pain and worry → tender concentration → quiet relief.",
  "arrangement": "A: low cello replies to spare harp; B: rises over warmer harmonies; A-prime: opening gestures transformed into reassuring descending phrases.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She watched healing magic close the wound as radiant light gathered around his bruised arm.",
    "At the bedside the healing light flowed into the wound, knitting the injured flesh as he breathed steadily."
  ],
  "nonMatchExamples": [
    "He remembered how healing magic closed the wound years ago. His present injury was treated with bandages.",
    "She imagined how a healing spell could repair his injury, but no spell was cast."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, harpCredit]
},
{
  "slug": "a-circle-to-keep-the-night",
  "title": "A Circle to Keep the Night",
  "bpm": 80,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "E Phrygian",
  "duration": 67.5,
  "energy": 2,
  "intensity": 3,
  "tension": 4,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval asymmetric occult acoustic chamber",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka"
  ],
  "timbre": [
    "low bowed sustain",
    "muted guitar plucks",
    "soft clay drum",
    "acoustic",
    "no vocals"
  ],
  "texture": "Measured asymmetric five-count guitar line over sustained cello tones with discreet low drum punctuation.",
  "moods": [
    "magical",
    "tense",
    "mysterious"
  ],
  "scenes": [
    "erecting a magical barrier",
    "holding a protective spell",
    "preventing entry with magical wards"
  ],
  "settings": [
    "boundary ward",
    "protected shelter",
    "enchanted circle"
  ],
  "timeOfDay": [
    "evening",
    "night"
  ],
  "styleTags": [
    "uneasy",
    "ritualistic",
    "watchful",
    "protective",
    "dark modal",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary fence",
    "sword practice",
    "court bargaining",
    "harvest"
  ],
  "scenePhrases": [
    "protective ward rose around them",
    "magical barrier held back the darkness",
    "renewed the protective wards"
  ],
  "sceneSignals": [
    [
      [
        "protective ward",
        "protective spell",
        "magical barrier",
        "warding spell",
        "warding circle"
      ],
      [
        "raised",
        "reinforced",
        "held",
        "renewed",
        "strengthened"
      ],
      [
        "barrier",
        "boundary",
        "circle",
        "around them",
        "darkness",
        "outside"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "protective magic"
  ],
  "narrativeFunctions": [
    "conjuring shelter against supernatural threat",
    "maintaining a ward",
    "enforcing an enchanted boundary"
  ],
  "environmentTags": [
    "faint circular markings",
    "darkness outside",
    "shielding light"
  ],
  "movement": "Uneven five-beat motion and brief restrained accents.",
  "emotionalArc": "Anxiety → concentration → precarious safety.",
  "arrangement": "A: low guitar and bowed pedal; B: expanded guitar intervals climb above the low drum; A-prime: terse recollection of the opening with compressed cadential steps.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She reinforced the protective ward around them and watched the glowing barrier hold back the darkness.",
    "He renewed the protective wards, strengthening the magical barrier just outside their shelter."
  ],
  "nonMatchExamples": [
    "She remembered how the magical barrier held back the darkness last winter. Her ordinary room was safe.",
    "He wondered what it would take to raise a protective ward around them someday. He had cast nothing."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
},
{
  "slug": "the-hour-seen-before",
  "title": "The Hour Seen Before",
  "bpm": 65,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "B Aeolian",
  "duration": 66.462,
  "energy": 2,
  "intensity": 3,
  "tension": 3,
  "valence": 2,
  "tempo": "moderate",
  "genre": "medieval prophetic vision chamber",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "dreamlike harp",
    "resonant muted guitar",
    "soft bowed low notes",
    "acoustic",
    "no vocals"
  ],
  "texture": "An irregularly interrupted harp line hangs over low sustained strings; the middle phrase reaches upward before returning to an uncertain cadence.",
  "moods": [
    "mysterious",
    "magical",
    "tense"
  ],
  "scenes": [
    "receiving a prophetic vision",
    "seeing an omen during trance",
    "witnessing future events through a seer"
  ],
  "settings": [
    "oracle chamber",
    "seer shrine",
    "vision trance"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "dreamlike",
    "uncertain",
    "suspended",
    "visionary",
    "foreboding",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary dream",
    "court bargaining",
    "archery practice",
    "market"
  ],
  "scenePhrases": [
    "prophetic vision seized her",
    "seer fell into a trance",
    "saw a vision of the future"
  ],
  "sceneSignals": [
    [
      [
        "prophetic vision",
        "prophecy",
        "seer",
        "oracle",
        "premonition"
      ],
      [
        "vision",
        "trance",
        "future",
        "foreseen",
        "foretelling"
      ],
      [
        "seized",
        "saw",
        "fell",
        "appeared",
        "flashed",
        "revealed",
        "entered"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "prophecy"
  ],
  "narrativeFunctions": [
    "revealing a future possibility",
    "interruption by supernatural insight",
    "interpreting a sudden revelation"
  ],
  "environmentTags": [
    "oracle shrine",
    "vision imagery",
    "momentary stillness"
  ],
  "movement": "Deliberate sustained pulses, irregularly staggered harp responses.",
  "emotionalArc": "Anticipation → disquieting revelation → unresolved reflection.",
  "arrangement": "A: incomplete harp phrases against reserved guitar; B: brighter high fragments above displaced roots; A-prime: draws the opening figure into an uncertain final low resolution.",
  "currentSceneOnly": true,
  "matchExamples": [
    "A prophetic vision seized her; scenes of the future flashed before her unfocused eyes.",
    "The seer fell into a trance at the oracle chamber and saw a vision of the future."
  ],
  "nonMatchExamples": [
    "She remembered how a prophetic vision seized her years ago. Nothing strange happened during dinner.",
    "He dreamed of one day visiting an oracle and seeing a vision of the future, but he had no such vision."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "sparse",
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "leaves-above-the-world",
  "title": "Leaves Above the World",
  "bpm": 70,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "F Lydian",
  "duration": 61.714,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "moderate",
  "genre": "medieval pastoral wonder chamber",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "glassy harp plucks",
    "warm guitar",
    "broad cello sustain",
    "acoustic",
    "no vocals"
  ],
  "texture": "A spreading three-beat arpeggio under widely spaced melodic branches and warm sustained low strings.",
  "moods": [
    "magical",
    "peaceful",
    "adventure"
  ],
  "scenes": [
    "marvelling at a colossal sacred tree",
    "encountering the world tree",
    "standing beneath enormous enchanted branches"
  ],
  "settings": [
    "ancient sacred grove",
    "colossal world tree",
    "giant tree sanctuary"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "sublime",
    "pastoral",
    "open",
    "reverent",
    "sunlit wonder",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary woodland walk",
    "logging",
    "ambush",
    "market",
    "funeral"
  ],
  "scenePhrases": [
    "sacred tree towered above them",
    "stood beneath the world tree",
    "gazed up at the colossal tree"
  ],
  "sceneSignals": [
    [
      [
        "sacred tree",
        "world tree",
        "colossal tree",
        "giant tree",
        "ancient magical tree"
      ],
      [
        "branches",
        "canopy",
        "trunk",
        "roots"
      ],
      [
        "towered",
        "gazed",
        "looked up",
        "stood beneath",
        "marvelled",
        "beheld"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "natural marvel"
  ],
  "narrativeFunctions": [
    "confronting immense living scale",
    "arriving at a sacred natural landmark",
    "finding wonder in ancient growth"
  ],
  "environmentTags": [
    "immense canopy",
    "sunlight through leaves",
    "vast trunk",
    "ancient roots"
  ],
  "movement": "Slow triple sway with gently expanding spaces and rising melodic spans.",
  "emotionalArc": "Quiet approach → reverence at enormous scale → inward peace.",
  "arrangement": "A: rising harp figures under a rounded guitar response; B: high reaching notes and wide cello-supported bass roots; A-prime: lower answers broaden into a tranquil close.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The sacred tree towered above them; they stood beneath the world tree and marvelled at the immense canopy.",
    "She gazed up at the colossal tree, its living branches reaching far beyond the clouds."
  ],
  "nonMatchExamples": [
    "She remembered how she had stood beneath the world tree many years before. Today she walked a quiet woodland path.",
    "He imagined what the colossal tree might look like if he found it someday. There was only a small oak beside him."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "flowing",
  "sampleCredits": [harpCredit, guitarCredit, celloCredit]
},
{
  "slug": "the-stone-that-stirs",
  "title": "The Stone That Stirs",
  "bpm": 84,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "G Mixolydian",
  "duration": 62.857,
  "energy": 3,
  "intensity": 3,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval enchanted relic chamber folk",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "bowed cello section",
    "tambourine"
  ],
  "timbre": [
    "nimble guitar attacks",
    "bright harp resonance",
    "soft bowed texture",
    "subdued jingles",
    "acoustic",
    "no vocals"
  ],
  "texture": "A rippling plucked figure over resonant cello with occasional small metallic percussive accents; a climbing middle becomes more animated.",
  "moods": [
    "magical",
    "mysterious",
    "adventure"
  ],
  "scenes": [
    "awakening a dormant magical object",
    "enchanted artifact opening or activating",
    "touching a relic that responds"
  ],
  "settings": [
    "relic pedestal",
    "artifact vault",
    "enchanted object"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "curious",
    "awakening",
    "numinous",
    "rhythmic",
    "bright uncertainty",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary crafting",
    "smithing",
    "political intrigue",
    "field battle"
  ],
  "scenePhrases": [
    "dormant relic awakened at his touch",
    "enchanted artifact began to glow",
    "ancient relic pulsed with magic"
  ],
  "sceneSignals": [
    [
      [
        "dormant relic",
        "enchanted artifact",
        "magical relic",
        "ancient relic"
      ],
      [
        "awakened",
        "activated",
        "glowed",
        "pulsed",
        "responded",
        "stirred"
      ],
      [
        "touch",
        "touched",
        "hand",
        "pedestal",
        "magic",
        "light"
      ]
    ]
  ],
  "sceneFamily": [
    "wonder",
    "artifact activation"
  ],
  "narrativeFunctions": [
    "revealing an artifact’s latent power",
    "responding to touch",
    "witnessing an object awaken"
  ],
  "environmentTags": [
    "relic pedestal",
    "radiant object",
    "enchanted markings"
  ],
  "movement": "Small plucked pulses gather upward and relax toward the endpoint.",
  "emotionalArc": "Curiosity → surprising animation → settled fascination.",
  "arrangement": "A: clipped guitar articulation with harp answer; B: expanding upward intervals and warm cello; A-prime: steady low return with thinner tambourine accents.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The dormant relic awakened at his touch, pulsing with a strange light above its pedestal.",
    "She laid a hand on the pedestal, and the enchanted artifact began to glow. The ancient relic pulsed with magic."
  ],
  "nonMatchExamples": [
    "She recalled how the enchanted artifact began to glow. Now the stone sat dark on the shelf.",
    "He imagined how an ancient relic might awaken at his touch someday, though the object before him was lifeless."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "pulse",
  "sampleCredits": [guitarCredit, harpCredit, celloCredit, percussionCredit]
},
{
  "slug": "the-debt-of-the-heart",
  "title": "The Debt of the Heart",
  "bpm": 56,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "G Aeolian",
  "duration": 68.571,
  "energy": 1,
  "intensity": 2,
  "tension": 3,
  "valence": 1,
  "tempo": "slow",
  "genre": "medieval subdued acoustic remorse lament",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "low tender bowed sustain",
    "bare guitar intervals",
    "quiet finger plucks",
    "acoustic",
    "no vocals"
  ],
  "texture": "A bowed line sinks through bare plucked intervals, grows more searching in the middle, then accepts a restrained cadence.",
  "moods": [
    "sad",
    "dark",
    "peaceful"
  ],
  "scenes": [
    "feeling remorse over harm done",
    "facing personal guilt",
    "ashamed of ones own actions"
  ],
  "settings": [
    "private room",
    "quiet solitude",
    "secluded bench"
  ],
  "timeOfDay": [
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "regretful",
    "burdened",
    "fragile",
    "honest",
    "slow lament",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "actual battle",
    "joyous feast",
    "political negotiation",
    "wedding",
    "funeral"
  ],
  "scenePhrases": [
    "guilt weighed on his conscience",
    "ashamed of what she had done",
    "remorse washed over him"
  ],
  "sceneSignals": [
    [
      [
        "guilt",
        "remorse",
        "ashamed",
        "conscience"
      ],
      [
        "his fault",
        "her fault",
        "own actions",
        "what she had done",
        "what he had done",
        "hurt someone",
        "hurting them"
      ],
      [
        "felt",
        "weighed",
        "admitted",
        "could not forgive",
        "washed over",
        "gnawed"
      ]
    ]
  ],
  "sceneFamily": [
    "emotion",
    "remorse and guilt"
  ],
  "narrativeFunctions": [
    "confronting harm one caused",
    "admitting responsibility",
    "recognizing moral injury"
  ],
  "environmentTags": [
    "private stillness",
    "downcast posture",
    "quiet surroundings"
  ],
  "movement": "Slow suspended cello phrases and almost motionless guitar.",
  "emotionalArc": "Shame → painful acknowledgment → solemn contrition.",
  "arrangement": "A: descending cello and bare guitar; B: wider higher cello arcs over changing bass roots; A-prime: shorter return to the original lament with unresolved inflection before the close.",
  "currentSceneOnly": true,
  "matchExamples": [
    "Guilt weighed on his conscience; remorse washed over him when he admitted that it was his fault.",
    "She sat alone, ashamed of what she had done, unable to dismiss the guilt of hurting them."
  ],
  "nonMatchExamples": [
    "She remembered how guilt weighed on his conscience years earlier. Today her companion was happy.",
    "He imagined how guilty he might feel if he hurt someone someday, but he had done nothing wrong."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "sparse",
  "sampleCredits": [celloCredit, guitarCredit]
},
{
  "slug": "bread-offered-with-empty-hands",
  "title": "Bread Offered with Empty Hands",
  "bpm": 84,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "D Ionian",
  "duration": 60.0,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "moderate",
  "genre": "medieval tender acoustic gratitude ballad",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "bowed cello section"
  ],
  "timbre": [
    "rounded fingerpicked guitar",
    "answering harp",
    "soft sustained bowed bass",
    "acoustic",
    "no vocals"
  ],
  "texture": "Gently buoyant plucks and warm bowed support, expanding to bright intervals in the middle and returning to a rounded final phrase.",
  "moods": [
    "peaceful",
    "joyful",
    "romantic"
  ],
  "scenes": [
    "expressing heartfelt gratitude",
    "deeply touched by unexpected kindness",
    "thanking someone for a selfless act"
  ],
  "settings": [
    "humble dwelling",
    "doorstep",
    "quiet gathering"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening"
  ],
  "styleTags": [
    "warm",
    "affectionate",
    "grateful",
    "unassuming",
    "gentle sway",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "ordinary meal",
    "formal oath",
    "battle",
    "sad farewell",
    "merchant bargaining"
  ],
  "scenePhrases": [
    "overwhelmed by their kindness",
    "tears of gratitude filled her eyes",
    "thanked him for his selfless kindness"
  ],
  "sceneSignals": [
    [
      [
        "gratitude",
        "grateful",
        "kindness",
        "selfless gift"
      ],
      [
        "overwhelmed",
        "touched",
        "thanked",
        "thank you",
        "tears"
      ],
      [
        "offered",
        "shared",
        "helped",
        "given",
        "gift",
        "kindness",
        "selfless"
      ]
    ]
  ],
  "sceneFamily": [
    "emotion",
    "heartfelt gratitude"
  ],
  "narrativeFunctions": [
    "receiving a remarkable act of generosity",
    "expressing thanks",
    "being moved by unexpected goodwill"
  ],
  "environmentTags": [
    "humble gift",
    "gentle gestures",
    "quiet company"
  ],
  "movement": "Gentle triple pulse, rising and answering plucks without sharp accents.",
  "emotionalArc": "Surprise → gratitude → warmth and connection.",
  "arrangement": "A: small guitar gestures and harp replies; B: outward-reaching brighter phrases over a wider bass line; A-prime: familiar intervals in a gentle cadence.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She was overwhelmed by their kindness, and tears of gratitude filled her eyes when they offered what little they had.",
    "He was deeply touched by the selfless gift; he thanked them for their kindness and held their hands."
  ],
  "nonMatchExamples": [
    "She remembered how tears of gratitude filled her eyes years ago. Now she quietly sharpened her quill.",
    "He imagined how grateful he would be if someone were to offer him a selfless gift. No gift had arrived."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "dance",
  "sampleCredits": [guitarCredit, harpCredit, celloCredit]
},
{
  "slug": "the-name-she-kept",
  "title": "The Name She Kept",
  "bpm": 74,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "C Dorian",
  "duration": 64.865,
  "energy": 2,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "genre": "medieval introspective chamber ballad",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "intimate nylon guitar",
    "warm harp intervals",
    "gentle bowed sustain",
    "acoustic",
    "no vocals"
  ],
  "texture": "Measured guitar melody supported by harp and broad cello tones; searching harmony opens outward in the middle and settles tenderly.",
  "moods": [
    "peaceful",
    "sad",
    "magical"
  ],
  "scenes": [
    "accepting ones true self",
    "embracing a long-hidden identity",
    "learning not to be ashamed of who one is"
  ],
  "settings": [
    "quiet room",
    "private sanctuary",
    "secluded woodland seat"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "styleTags": [
    "accepting",
    "vulnerable",
    "hopeful",
    "introspective",
    "dignified",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "avoid": [
    "physical disguise",
    "interrogation",
    "rivalry",
    "tournament",
    "grief over death"
  ],
  "scenePhrases": [
    "accepted who she truly was",
    "no longer ashamed of his true self",
    "embraced the person he had become"
  ],
  "sceneSignals": [
    [
      [
        "true self",
        "true identity",
        "who she truly was",
        "who he truly was",
        "person he had become",
        "person she had become"
      ],
      [
        "accepted",
        "embraced",
        "acknowledged",
        "no longer ashamed",
        "made peace"
      ],
      [
        "felt",
        "identity",
        "true self",
        "finally",
        "relief",
        "at last"
      ]
    ]
  ],
  "sceneFamily": [
    "emotion",
    "self-acceptance"
  ],
  "narrativeFunctions": [
    "reconciling with ones own identity",
    "recognizing personal worth",
    "letting go of internal shame"
  ],
  "environmentTags": [
    "quiet solitude",
    "unguarded posture",
    "private surroundings"
  ],
  "movement": "An inward gentle four-beat arc that opens into higher phrases before calming.",
  "emotionalArc": "Vulnerability → recognition → grounded self-acceptance.",
  "arrangement": "A: narrow guitar lines and cello pedals; B: higher intervals, stronger consonance and open harp; A-prime: transformed opening over reassuring bass descent.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She finally accepted who she truly was, and relief replaced her shame at last.",
    "He felt no longer ashamed of his true self; he embraced the person he had become with quiet relief."
  ],
  "nonMatchExamples": [
    "She remembered how she accepted who she truly was many years ago. She read her book today.",
    "He imagined that perhaps someday he might accept his true identity. For now his doubts remained."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "flowing",
  "sampleCredits": [guitarCredit, celloCredit, harpCredit]
},
{
  "slug": "a-wheel-on-the-road",
  "title": "A Wheel on the Road",
  "bpm": 104,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "A Mixolydian",
  "genre": "medieval-inspired working folk",
  "duration": 64.61538461538461,
  "energy": 3,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "upbeat",
  "moods": [
    "adventure",
    "peaceful",
    "joyful"
  ],
  "scenes": [
    "wagon repair",
    "mending a broken wheel",
    "fixing a cart axle",
    "roadside repairs"
  ],
  "settings": [
    "stalled wagon",
    "roadside cart",
    "broken cart wheel"
  ],
  "movement": "Brisk uneven handwork, steady four-beat pulse.",
  "texture": "Lute-like alternating bass, answering harp and light low hand drum.",
  "arrangement": "A: clipped plucks and bass. B: higher harp answers and open fifths. A-prime: altered melody with lighter cadential drums.",
  "styleTags": [
    "work song",
    "steady",
    "earthy",
    "practical",
    "nimble",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "wagon wheel had broken",
    "repair the cart axle",
    "replaced the broken spoke"
  ],
  "sceneSignals": [
    [
      [
        "wagon",
        "cart",
        "carriage"
      ],
      [
        "broken wheel",
        "cracked axle",
        "broken spoke",
        "wheel came off"
      ],
      [
        "repair",
        "mended",
        "fixed",
        "replaced",
        "hammered",
        "lifted"
      ]
    ]
  ],
  "avoid": [
    "battle",
    "chase",
    "ritual",
    "harvest"
  ],
  "sceneFamily": [
    "roadside craft",
    "travel interruption"
  ],
  "narrativeFunctions": [
    "repairing transport",
    "working together",
    "resuming journey"
  ],
  "environmentTags": [
    "wooden spokes",
    "wheel hub",
    "roadside tools"
  ],
  "emotionalArc": "Frustration \u2192 industrious focus \u2192 renewed momentum.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The wagon wheel had broken; they lifted the cart and mended the cracked axle with their tools.",
    "The cart lurched to a halt. He replaced the broken spoke and fixed the wheel before they set off."
  ],
  "nonMatchExamples": [
    "She remembered how the wagon wheel had broken on their last journey. Today she read by the fire.",
    "He imagined that someday he might repair the cart axle; for now he rested quietly."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "syncopated alternating bass",
  "instruments": [
    "nylon-string guitar",
    "concert harp",
    "darbuka"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "restrained hand percussion"
  ],
  "timeOfDay": ["morning", "day", "evening"],
  "sampleCredits": [guitarCredit, harpCredit, percussionCredit]
},
{
  "slug": "berries-in-the-underwood",
  "title": "Berries in the Underwood",
  "bpm": 68,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "F Lydian",
  "genre": "pastoral medieval-inspired chamber folk",
  "duration": 63.529411764705884,
  "energy": 2,
  "intensity": 1,
  "tension": 1,
  "valence": 5,
  "tempo": "moderate",
  "moods": [
    "peaceful",
    "adventure",
    "joyful"
  ],
  "scenes": [
    "gathering wild berries",
    "foraging for mushrooms",
    "picking berries",
    "collecting edible plants"
  ],
  "settings": [
    "wild berry patch",
    "forest undergrowth",
    "woodland foraging",
    "bramble thicket"
  ],
  "movement": "Unhurried walking and small gathering gestures in a triple lilt.",
  "texture": "Clear harp arpeggios with soft, spaced guitar responses.",
  "arrangement": "A: small harp phrases. B: luminous upper notes and more flowing guitar answers. A-prime: lower intervals settle into stillness.",
  "styleTags": [
    "pastoral",
    "delicate",
    "rustic",
    "sunlit",
    "gentle lilt",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "gathered wild berries",
    "foraging for mushrooms",
    "picked ripe berries"
  ],
  "sceneSignals": [
    [
      [
        "berries",
        "mushrooms",
        "wild edible plants"
      ],
      [
        "picked",
        "gathered",
        "foraging",
        "collected",
        "filled her basket"
      ],
      [
        "woods",
        "forest",
        "thicket",
        "basket",
        "undergrowth"
      ]
    ]
  ],
  "avoid": [
    "battle",
    "pursuit",
    "poisoning",
    "grief"
  ],
  "sceneFamily": [
    "woodland foraging",
    "food gathering"
  ],
  "narrativeFunctions": [
    "collecting provisions",
    "quiet woodland exploration",
    "companionable task"
  ],
  "environmentTags": [
    "leafy undergrowth",
    "brambles",
    "wicker baskets"
  ],
  "emotionalArc": "Curiosity \u2192 simple pleasure \u2192 warmth.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She gathered wild berries from the bramble thicket, filling a wicker basket as she wandered through the woods.",
    "They went foraging for mushrooms in the forest and collected edible plants in their baskets."
  ],
  "nonMatchExamples": [
    "She remembered how they gathered wild berries when they were children. She turned the page quietly.",
    "He imagined that someday he might go foraging for mushrooms. He stayed at the desk."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "gentle triple arpeggios",
  "instruments": [
    "concert harp",
    "nylon-string guitar"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "no percussion"
  ],
  "timeOfDay": ["morning", "day", "evening"],
  "sampleCredits": [harpCredit, guitarCredit]
},
{
  "slug": "the-tailors-measure",
  "title": "The Tailor\u2019s Measure",
  "bpm": 74,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "C Dorian",
  "genre": "medieval-inspired chamber artisan folk",
  "duration": 64.86486486486487,
  "energy": 2,
  "intensity": 2,
  "tension": 2,
  "valence": 4,
  "tempo": "moderate",
  "moods": [
    "peaceful",
    "joyful",
    "romantic"
  ],
  "scenes": [
    "tailor fitting",
    "measuring for a garment",
    "trying on a new robe",
    "choosing fabric for clothes"
  ],
  "settings": [
    "tailor shop",
    "dressmaker workshop",
    "fitting room"
  ],
  "movement": "Measured turns and inspection; a lightly asymmetric pulse.",
  "texture": "Fingerpicked guitar phrases with soft bowed cello and selective harp notes.",
  "arrangement": "A: low plucked questions. B: brighter harp answer and moving cello. A-prime: transformed opening motif and quieter bass.",
  "styleTags": [
    "lightly courtly",
    "measured",
    "intimate",
    "craft",
    "playful restraint",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "tailor took his measurements",
    "fitted the new doublet",
    "measured her for a gown"
  ],
  "sceneSignals": [
    [
      [
        "tailor",
        "dressmaker",
        "seamstress"
      ],
      [
        "measurements",
        "measured",
        "fitted",
        "fitting"
      ],
      [
        "robe",
        "gown",
        "doublet",
        "garment",
        "cloth"
      ]
    ]
  ],
  "avoid": [
    "battle",
    "grief",
    "interrogation",
    "chase"
  ],
  "sceneFamily": [
    "garment fitting",
    "ordinary social errands"
  ],
  "narrativeFunctions": [
    "getting fitted for clothes",
    "choosing garments",
    "talking with artisans"
  ],
  "environmentTags": [
    "measuring tape",
    "fabric bolts",
    "fitting mirror"
  ],
  "emotionalArc": "Self-consciousness \u2192 relaxed conversation \u2192 satisfaction.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The tailor took his measurements, turning the new doublet carefully while they discussed the cloth.",
    "The dressmaker measured her for a gown, holding the fabric against her shoulders as she fitted the garment."
  ],
  "nonMatchExamples": [
    "He remembered how the tailor took his measurements years ago. Now he read quietly.",
    "She imagined that someday a dressmaker would measure her for a gown. She returned to her writing."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "five-beat conversational plucks",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": ["morning", "day", "evening"],
  "sampleCredits": [guitarCredit, celloCredit, harpCredit]
},
{
  "slug": "a-letter-with-good-tidings",
  "title": "A Letter with Good Tidings",
  "bpm": 60,
  "meter": "6/8",
  "beatUnit": "dotted quarter note",
  "mode": "D Ionian",
  "genre": "medieval-inspired lyrical chamber",
  "duration": 64.0,
  "energy": 2,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "slow",
  "moods": [
    "joyful",
    "peaceful",
    "romantic"
  ],
  "scenes": [
    "receiving good news",
    "reading a joyful letter",
    "happy tidings",
    "sharing good news"
  ],
  "settings": [
    "messenger with a letter",
    "private chamber",
    "family gathering"
  ],
  "movement": "Still at first, then uplift through widening compound phrases.",
  "texture": "Warm bowed cello melody against softly rolled harp intervals.",
  "arrangement": "A: intimate cello over suspended harp. B: ascending D-major theme with brighter chords. A-prime: gentle descending response and quiet tonic.",
  "styleTags": [
    "lyrical",
    "hopeful",
    "tender",
    "restrained celebration",
    "warm",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "letter brought good news",
    "opened the letter and smiled",
    "messenger brought glad tidings"
  ],
  "sceneSignals": [
    [
      [
        "letter",
        "message",
        "messenger",
        "dispatch"
      ],
      [
        "good news",
        "glad tidings",
        "joyful news",
        "wonderful news",
        "happy news"
      ],
      [
        "read",
        "opened",
        "received",
        "brought",
        "smiled",
        "laughed",
        "embraced"
      ]
    ]
  ],
  "avoid": [
    "bad news",
    "bereavement",
    "battle",
    "interrogation"
  ],
  "sceneFamily": [
    "hopeful correspondence",
    "emotional dialogue"
  ],
  "narrativeFunctions": [
    "receiving positive news",
    "sharing relief",
    "gentle celebration"
  ],
  "environmentTags": [
    "sealed envelope",
    "warm interior",
    "close companions"
  ],
  "emotionalArc": "Anticipation \u2192 relief \u2192 quiet happiness.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She opened the letter and smiled; it brought good news at last, and she read the joyful message aloud.",
    "The messenger brought glad tidings. They embraced upon hearing the wonderful news in his letter."
  ],
  "nonMatchExamples": [
    "She remembered how the letter brought good news last summer. Today she read her book quietly.",
    "He imagined that someday a messenger would bring glad tidings. For now he waited in silence."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "soft compound-time lyrical arc",
  "instruments": [
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": ["morning", "day", "evening"],
  "sampleCredits": [celloCredit, harpCredit]
},
{
  "slug": "shelves-before-winter",
  "title": "Shelves Before Winter",
  "bpm": 60,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "G Aeolian",
  "genre": "medieval-inspired domestic folk ambient",
  "duration": 64.0,
  "energy": 1,
  "intensity": 1,
  "tension": 1,
  "valence": 4,
  "tempo": "slow",
  "moods": [
    "peaceful",
    "adventure",
    "sad"
  ],
  "scenes": [
    "preserving food",
    "packing winter provisions",
    "salting meat",
    "storing vegetables for winter"
  ],
  "settings": [
    "pantry shelves",
    "storehouse",
    "winter larder",
    "root cellar"
  ],
  "movement": "Slow, repetitive lifting and arranging; steady breathing spaces.",
  "texture": "Muted harp and lute-like plucks with lower bowed warmth.",
  "arrangement": "A: spacious low harp. B: cello counterline and slightly higher guitar. A-prime: opening theme softened and returned to tonic.",
  "styleTags": [
    "domestic",
    "warm",
    "practical",
    "restful",
    "old folk",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "stocked the winter larder",
    "preserving food for winter",
    "salted meat for the winter"
  ],
  "sceneSignals": [
    [
      [
        "larder",
        "pantry",
        "storehouse",
        "cellar"
      ],
      [
        "winter",
        "cold months"
      ],
      [
        "preserving",
        "salted",
        "stored",
        "stocked",
        "provisions",
        "packed"
      ]
    ]
  ],
  "avoid": [
    "battle",
    "festival",
    "pursuit",
    "horror"
  ],
  "sceneFamily": [
    "domestic provisioning",
    "routine household work"
  ],
  "narrativeFunctions": [
    "preparing for winter",
    "storing supplies",
    "quiet household chores"
  ],
  "environmentTags": [
    "wooden shelves",
    "jars and sacks",
    "cool storeroom"
  ],
  "emotionalArc": "Quiet concentration \u2192 reassurance \u2192 contentment.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They stocked the winter larder with salted meat and packed the pantry shelves with provisions for the cold months.",
    "She was preserving food for winter, storing vegetables and jars in the root cellar."
  ],
  "nonMatchExamples": [
    "He remembered how they stocked the winter larder before the old frost. He went back to his book.",
    "She imagined that someday she could stock a winter larder. She sat quietly by the fire."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "spaced plucked chorale",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "bowed cello section"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": ["morning", "day", "evening"],
  "sampleCredits": [harpCredit, guitarCredit, celloCredit]
},
{
  "slug": "words-left-by-the-fire",
  "title": "Words Left by the Fire",
  "bpm": 62,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "A Aeolian",
  "genre": "medieval-inspired intimate string lament",
  "duration": 69.6774193548387,
  "energy": 1,
  "intensity": 2,
  "tension": 2,
  "valence": 2,
  "tempo": "slow",
  "moods": [
    "sad",
    "peaceful",
    "romantic"
  ],
  "scenes": [
    "quiet farewell conversation",
    "expressing regret to a companion",
    "unspoken feelings",
    "reconciling after hardship"
  ],
  "settings": [
    "quiet fireside conversation",
    "sheltered evening room",
    "private parting"
  ],
  "movement": "Long breaths and pauses over slow measured plucks.",
  "texture": "Soft bowed cello with intimate finger-plucked guitar, no drums.",
  "arrangement": "A: low questioning bowed theme. B: rising melody with wider guitar intervals. A-prime: descending response and open fifth cadence.",
  "styleTags": [
    "tender",
    "reflective",
    "restrained",
    "melancholy",
    "slow chamber",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "words caught in her throat",
    "could not bring himself to say goodbye",
    "apologized for leaving"
  ],
  "sceneSignals": [
    [
      [
        "companion",
        "friend",
        "sister",
        "brother"
      ],
      [
        "goodbye",
        "farewell",
        "parting",
        "regret",
        "apology"
      ],
      [
        "spoke",
        "whispered",
        "apologized",
        "embraced",
        "paused"
      ]
    ]
  ],
  "avoid": [
    "battle",
    "festival",
    "chase",
    "tournament"
  ],
  "sceneFamily": [
    "reflective dialogue",
    "separation",
    "regret"
  ],
  "narrativeFunctions": [
    "admitting regret",
    "saying goodbye",
    "comforting companionship"
  ],
  "environmentTags": [
    "firelight",
    "low voices",
    "still evening"
  ],
  "emotionalArc": "Hesitation → open vulnerability → quiet acceptance.",
  "currentSceneOnly": true,
  "matchExamples": [
    "Her words caught in her throat as she told her companion goodbye by the fire.",
    "He apologized for leaving, whispered his regret to his friend, and paused before they parted."
  ],
  "nonMatchExamples": [
    "She remembered how her words caught in her throat years ago. Today she studied quietly.",
    "He imagined that someday he might apologize for leaving. For now he enjoyed his meal."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "bowed cello section",
  "arrangementPattern": "long bowed phrases over broken fifths",
  "instruments": [
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "sampleCredits": [celloCredit, guitarCredit]
},
{
  "slug": "under-a-narrow-arch",
  "title": "Under a Narrow Arch",
  "bpm": 82,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "F Phrygian",
  "genre": "medieval nocturnal chamber suspense",
  "duration": 65.85365853658537,
  "energy": 2,
  "intensity": 3,
  "tension": 3,
  "valence": 2,
  "tempo": "moderate",
  "moods": [
    "mysterious",
    "tense",
    "dark"
  ],
  "scenes": [
    "exploring a passage cautiously",
    "peering past a narrow entrance",
    "moving through an unfamiliar building",
    "hesitant exploration"
  ],
  "settings": [
    "shadowed stone arch",
    "narrow passage",
    "dim interior"
  ],
  "movement": "Uneven three-step pulse, frequent pauses.",
  "texture": "Low muted guitar, cello pedal and sparse harp harmonics.",
  "arrangement": "A: short questioning guitar fragments. B: lifted harp figures over shifting cello notes. A-prime: quieter compressed reprise.",
  "styleTags": [
    "wary",
    "hollow",
    "subdued",
    "modal",
    "suspense",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "peered beneath the narrow arch",
    "edged down the shadowed passage",
    "felt his way along the stone wall"
  ],
  "sceneSignals": [
    [
      [
        "arch",
        "passage",
        "corridor",
        "hallway"
      ],
      [
        "shadow",
        "dim",
        "dark",
        "stone"
      ],
      [
        "peered",
        "edged",
        "crept",
        "paused",
        "felt his way"
      ]
    ]
  ],
  "avoid": [
    "open field",
    "festival",
    "wedding",
    "loud battle"
  ],
  "sceneFamily": [
    "uncertain exploration",
    "quiet suspense"
  ],
  "narrativeFunctions": [
    "investigating unfamiliar space",
    "moving cautiously",
    "anticipating discovery"
  ],
  "environmentTags": [
    "stone",
    "dim arch",
    "low light"
  ],
  "emotionalArc": "Caution → unease → unresolved quiet.",
  "currentSceneOnly": true,
  "matchExamples": [
    "She peered beneath the narrow arch and edged down the shadowed passage.",
    "He felt his way along the stone wall of the dim corridor, then paused to listen."
  ],
  "nonMatchExamples": [
    "She remembered how she peered beneath the narrow arch years ago. Today she read in the garden.",
    "He imagined that someday he might edge down the shadowed passage. He stayed beside the hearth."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "low triplet-like hesitant stepping",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "concert harp"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "sampleCredits": [guitarCredit, celloCredit, harpCredit]
},
{
  "slug": "the-well-in-the-square",
  "title": "The Well in the Square",
  "bpm": 112,
  "meter": "3/4",
  "beatUnit": "quarter note",
  "mode": "D Mixolydian",
  "genre": "medieval-inspired village chamber dance",
  "duration": 64.28571428571429,
  "energy": 3,
  "intensity": 2,
  "tension": 1,
  "valence": 5,
  "tempo": "upbeat",
  "moods": [
    "joyful",
    "adventure",
    "peaceful"
  ],
  "scenes": [
    "chatting around a village well",
    "neighbors meeting in public",
    "sharing local news",
    "ordinary communal errands"
  ],
  "settings": [
    "village square",
    "stone well",
    "busy village lane"
  ],
  "movement": "Brisk circular harp figures and lightly accented three-beat pulse.",
  "texture": "Bright harp, fingerplucked guitar and occasional soft darbuka accents.",
  "arrangement": "A: small rising dance theme. B: wide harp phrases and playful guitar responses. A-prime: shorter motifs and lighter drum.",
  "styleTags": [
    "buoyant",
    "neighborly",
    "earthy",
    "nimble",
    "restrained dance",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "gathered around the village well",
    "drawing water from the well",
    "swapped news in the square"
  ],
  "sceneSignals": [
    [
      [
        "well",
        "water bucket",
        "village square"
      ],
      [
        "neighbors",
        "villagers",
        "friends",
        "children"
      ],
      [
        "chatted",
        "drew water",
        "gathered",
        "laughed",
        "swapped news"
      ]
    ]
  ],
  "avoid": [
    "grief",
    "siege",
    "battle",
    "horror"
  ],
  "sceneFamily": [
    "ordinary village life",
    "social warmth"
  ],
  "narrativeFunctions": [
    "friendly gossip",
    "communal gathering",
    "running errands"
  ],
  "environmentTags": [
    "stone well",
    "wooden buckets",
    "village square"
  ],
  "emotionalArc": "Friendly curiosity → cheerful bustle → contentment.",
  "currentSceneOnly": true,
  "matchExamples": [
    "The villagers gathered around the village well; friends drew water and chatted.",
    "Neighbors swapped news in the square while children laughed beside the stone well."
  ],
  "nonMatchExamples": [
    "He remembered how they gathered around the village well years ago. He returned to his scroll.",
    "She imagined that someday she might have friends who swapped news in the square. Today she sat alone."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "light circular three-beat folk dance",
  "instruments": [
    "concert harp",
    "nylon-string guitar",
    "darbuka"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "restrained hand percussion"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "sampleCredits": [harpCredit, guitarCredit, percussionCredit]
},
{
  "slug": "a-thread-of-doubt",
  "title": "A Thread of Doubt",
  "bpm": 75,
  "meter": "5/4",
  "beatUnit": "quarter note",
  "mode": "C Dorian",
  "genre": "medieval-inspired introspective intrigue chamber folk",
  "duration": 64,
  "energy": 2,
  "intensity": 2,
  "tension": 3,
  "valence": 3,
  "tempo": "moderate",
  "moods": [
    "mysterious",
    "tense",
    "peaceful"
  ],
  "scenes": [
    "comparing conflicting stories",
    "noticing an inconsistency in a letter",
    "quiet deliberation over a suspicion",
    "trying to understand uncertain motives"
  ],
  "settings": [
    "private discussion",
    "scattered letters",
    "quiet study chamber"
  ],
  "movement": "Five-beat questioning phrases separated by rests.",
  "texture": "Soft harp notes against slow cello movement and isolated guitar tones.",
  "arrangement": "A: angular harp question, intermittent plucks. B: higher intervals and a changing cello line. A-prime: low motif returns with a spare cadence.",
  "styleTags": [
    "thoughtful",
    "skeptical",
    "subtle",
    "asymmetric",
    "questioning",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "something in his story did not fit",
    "compared the two accounts",
    "could not reconcile the details"
  ],
  "sceneSignals": [
    [
      [
        "letter",
        "account",
        "story",
        "testimony"
      ],
      [
        "discrepancy",
        "inconsistency",
        "contradiction",
        "doubt"
      ],
      [
        "compared",
        "read",
        "examined",
        "questioned",
        "considered"
      ]
    ]
  ],
  "avoid": [
    "active battle",
    "festival",
    "chase",
    "sudden danger"
  ],
  "sceneFamily": [
    "analysis",
    "quiet intrigue",
    "doubt"
  ],
  "narrativeFunctions": [
    "questioning an account",
    "weighing conflicting clues",
    "considering motives"
  ],
  "environmentTags": [
    "letters",
    "quiet room",
    "ink"
  ],
  "emotionalArc": "Curiosity → ambiguity → thoughtful resolve.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They compared the two accounts and questioned the discrepancy in the letter.",
    "Something in his story did not fit; she examined the contradiction and could not reconcile the details."
  ],
  "nonMatchExamples": [
    "She remembered how they compared the two accounts years ago. Today she read a poem quietly.",
    "He imagined that someday he might examine an inconsistency in a letter. Today he watched the fire."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "concert harp",
  "arrangementPattern": "five-beat restrained question and answer",
  "instruments": [
    "concert harp",
    "bowed cello section",
    "nylon-string guitar"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "no percussion"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "sampleCredits": [harpCredit, celloCredit, guitarCredit]
},
{
  "slug": "the-unbroken-pace",
  "title": "The Unbroken Pace",
  "bpm": 100,
  "meter": "4/4",
  "beatUnit": "quarter note",
  "mode": "G Dorian",
  "genre": "medieval-inspired urgent travel and action folk",
  "duration": 67.2,
  "energy": 4,
  "intensity": 3,
  "tension": 3,
  "valence": 4,
  "tempo": "upbeat",
  "moods": [
    "adventure",
    "tense",
    "epic"
  ],
  "scenes": [
    "hurrying along a road",
    "rushing toward shelter",
    "pressing onward under pressure",
    "urgent movement"
  ],
  "settings": [
    "long road",
    "rough trail",
    "open country"
  ],
  "movement": "Alternating low plucks and restrained hand-drum syncopation.",
  "texture": "Nimble finger-plucked guitar, low cello pulses and subdued darbuka.",
  "arrangement": "A: forward-moving plucked motif. B: higher phrases, changing accents and bowed responses. A-prime: rising reprise settles into open modal cadence.",
  "styleTags": [
    "propulsive",
    "determined",
    "sparse",
    "rhythmic",
    "earthy",
    "wind-free",
    "string-led",
    "developed arrangement"
  ],
  "scenePhrases": [
    "pressed onward without stopping",
    "hurried down the road before nightfall",
    "kept up the relentless pace"
  ],
  "sceneSignals": [
    [
      [
        "road",
        "trail",
        "path",
        "journey"
      ],
      [
        "hurried",
        "pressed onward",
        "rushed",
        "quickened",
        "kept up"
      ],
      [
        "nightfall",
        "deadline",
        "shelter",
        "urgent",
        "pace"
      ]
    ]
  ],
  "avoid": [
    "quiet study",
    "sleep",
    "funeral",
    "intimate dialogue"
  ],
  "sceneFamily": [
    "urgent travel",
    "determined movement"
  ],
  "narrativeFunctions": [
    "moving with purpose",
    "reaching safety",
    "racing time"
  ],
  "environmentTags": [
    "road",
    "distant shelter",
    "quick footsteps"
  ],
  "emotionalArc": "Determination → strain → continuing momentum.",
  "currentSceneOnly": true,
  "matchExamples": [
    "They hurried down the road before nightfall and quickened their pace toward shelter.",
    "The party pressed onward without stopping, rushing along the rough trail to reach shelter before dark."
  ],
  "nonMatchExamples": [
    "He remembered how they hurried down the road before nightfall years ago. Today he sat quietly.",
    "She imagined that someday she might press onward without stopping. For now she rested."
  ],
  "metadataVersion": 2,
  "fluteFree": true,
  "leadInstrument": "nylon-string guitar",
  "arrangementPattern": "forward-moving alternating pulse with irregular accents",
  "instruments": [
    "nylon-string guitar",
    "bowed cello section",
    "darbuka"
  ],
  "timbre": [
    "acoustic",
    "natural recorded notes",
    "finger-plucked",
    "human timing",
    "no vocals",
    "wind-free",
    "soft bowed sustain",
    "restrained hand percussion"
  ],
  "timeOfDay": [
    "morning",
    "day",
    "evening",
    "night"
  ],
  "sampleCredits": [guitarCredit, celloCredit, percussionCredit]
}
];

// Additional per-cue narrative and musical metadata for the original 55 recordings.
// Narrow aliases participate in the established scene/setting ranking; descriptive
// fields remain available for richer catalog search and future contextual features.
const legacyDetails = {
  "candlelit-scriptorium":{"sceneFamily":"quiet contemplation","movement":"still, seated","emotionalArc":"quiet attention settling into calm","narrativeFunctions":["private reading","thoughtful pause","restful conversation"],"settingAliases":["candlelit room","small writing desk"],"sceneAliases":["turning manuscript pages","writing by candlelight","quiet solitary thought"],"environmentTags":["books and parchment","soft hearth glow"],"paletteTags":["meditative instrumental","slow fingerstyle","intimate acoustic"]},
  "market-at-first-light":{"sceneFamily":"village bustle","movement":"light foot traffic","emotionalArc":"anticipation into cheer","narrativeFunctions":["market browsing","friendly bargaining","meeting townsfolk"],"settingAliases":["stall-lined street","market stalls"],"sceneAliases":["merchants setting up stalls","buying provisions","busy morning trade"],"environmentTags":["open stalls","baskets and awnings"],"paletteTags":["bright rustic folk","social bustle","light dance"]},
  "under-the-abbey":{"sceneFamily":"ominous exploration","movement":"cautious steps","emotionalArc":"uncertainty into reverent unease","narrativeFunctions":["exploring ruins","sensing a hidden secret","solemn ritual"],"settingAliases":["shadowed crypt","abandoned sanctuary"],"sceneAliases":["examining ancient tombs","entering a ruined shrine","unsettling discovery"],"environmentTags":["damp stone","low candlelight"],"paletteTags":["spare dark chamber","modal suspense","low-register"]},
  "across-the-moor":{"sceneFamily":"overland journey","movement":"steady walking or riding","emotionalArc":"purposeful movement into open anticipation","narrativeFunctions":["travelling between settlements","leaving a familiar place","quiet exploration"],"settingAliases":["windswept heath","open country road"],"sceneAliases":["walking across the heath","following a long road","journeying between villages"],"environmentTags":["open landscape","distant hills"],"paletteTags":["meandering folk","pastoral motion","open fifths"]},
  "the-keep-at-dusk":{"sceneFamily":"active danger","movement":"urgent controlled movement","emotionalArc":"apprehension into confrontation","narrativeFunctions":["defensive peril","impending attack","active pursuit"],"settingAliases":["fortified courtyard","besieged stronghold"],"sceneAliases":["confrontation at the gates","fleeing immediate danger","defending a fortress"],"environmentTags":["stone walls","darkening sky"],"paletteTags":["urgent low strings","tense acoustic pulse","dark suspense"]},
  "a-hearth-gone-cold":{"sceneFamily":"empty silence","movement":"stillness","emotionalArc":"emptiness into unease","narrativeFunctions":["lonely aftermath","silence after closing","watchful waiting"],"settingAliases":["deserted taproom","unlit fireplace"],"sceneAliases":["empty tavern at closing","listening in an empty room","silent watch by a cold fire"],"environmentTags":["empty benches","dying embers"],"paletteTags":["hushed drone","long rests","somber acoustic"]},
  "a-room-above-the-inn":{"sceneFamily":"private dialogue","movement":"seated conversation","emotionalArc":"reserved attention into quiet confession","narrativeFunctions":["confiding in a listener","recounting events","intimate storytelling"],"settingAliases":["inn guest chamber","private inn room"],"sceneAliases":["telling a personal story","speaking in confidence","recounting a memory aloud"],"environmentTags":["private table","low firelight"],"paletteTags":["plainspoken fingerstyle","conversational answer","soft acoustic"]},
  "under-canvas":{"sceneFamily":"camp and caravan","movement":"rolling communal motion","emotionalArc":"companionship into anticipation","narrativeFunctions":["caravan companionship","camp setup","travelling group"],"settingAliases":["wagon encampment","roadside tents"],"sceneAliases":["pitching canvas tents","riding with a travelling company","preparing a campfire"],"environmentTags":["wagons and bedding","canvas shelter"],"paletteTags":["rolling folk","travel camaraderie","warm pulse"]},
  "lessons-on-the-road":{"sceneFamily":"learning and discovery","movement":"measured demonstration","emotionalArc":"curiosity into understanding","narrativeFunctions":["instruction","guided experiment","student discovery"],"settingAliases":["traveller's campsite","open-air lesson"],"sceneAliases":["practising a lesson with a mentor","learning through demonstration","testing a magical principle"],"environmentTags":["training objects","roadside clearing"],"paletteTags":["curiosity","question and answer","patient plucking"]},
  "a-verse-half-remembered":{"sceneFamily":"folklore and legend","movement":"still listening","emotionalArc":"curiosity into uncanny uncertainty","narrativeFunctions":["listening to legends","hearing a warning tale","remembered folklore"],"settingAliases":["fireside story circle","late-night gathering"],"sceneAliases":["listening to an ancient legend","reciting an old ballad","passing down a cautionary tale"],"environmentTags":["embers","night shadows"],"paletteTags":["uneven ballad","low drone","uncanny folk"]},
  "where-the-fire-went-out":{"sceneFamily":"loss and aftermath","movement":"slow grieving stillness","emotionalArc":"shock into desolation","narrativeFunctions":["processing devastating loss","surveying deserted camp","mourning companions"],"settingAliases":["deserted encampment","scorched camp"],"sceneAliases":["standing among the remnants","finding an abandoned camp","grieving after catastrophe"],"environmentTags":["scattered belongings","cold embers"],"paletteTags":["thin acoustic lament","descending phrases","bereft"]},
  "a-roof-against-the-rain":{"sceneFamily":"hardship and shelter","movement":"low weary movement","emotionalArc":"exposure into fragile relief","narrativeFunctions":["poverty","seeking shelter","exhausted solitude"],"settingAliases":["cramped shelter","rain-soaked city street"],"sceneAliases":["huddling against the cold","seeking a dry doorway","sleeping in a makeshift shelter"],"environmentTags":["wet cobbles","sheltering eaves"],"paletteTags":["muted folk","weary lyric","close-miked feeling"]},
  "a-heel-on-the-cobblestones":{"sceneFamily":"urban pursuit","movement":"quick evasive motion","emotionalArc":"alarm into urgent escape","narrativeFunctions":["being pursued","urban confrontation","running away"],"settingAliases":["narrow city alley","winding backstreet"],"sceneAliases":["running through narrow lanes","fleeing down a backstreet","pursued across rooftops"],"environmentTags":["cobbles","close buildings"],"paletteTags":["clipped bass","syncopated suspense","urgent stride"]},
  "road-to-the-university":{"sceneFamily":"hopeful departure","movement":"regular walking","emotionalArc":"uncertainty into hope","narrativeFunctions":["setting out to learn","approaching destination","hopeful departure"],"settingAliases":["roadside bridge","long-distance crossing"],"sceneAliases":["approaching a distant school","walking toward a new home","crossing the road bridge"],"environmentTags":["road and milestone","open horizon"],"paletteTags":["hopeful walking pulse","steady folk","upward melody"]},
  "a-place-at-the-table":{"sceneFamily":"formal scrutiny","movement":"seated restrained","emotionalArc":"anticipation into uncertainty","narrativeFunctions":["being interviewed","requesting acceptance","formal deliberation"],"settingAliases":["admissions chamber","examining council"],"sceneAliases":["answering an examiner's questions","appearing before an academic council","awaiting a decision"],"environmentTags":["high table","official papers"],"paletteTags":["hesitant triple pulse","contained tension","questioning"]},
  "lamps-in-the-stacks":{"sceneFamily":"research and study","movement":"quiet deliberate motion","emotionalArc":"concentration into discovery","narrativeFunctions":["searching written knowledge","studying records","reading quietly"],"settingAliases":["archive shelves","manuscript collection"],"sceneAliases":["searching through old manuscripts","looking up a forgotten text","studying a book by lamplight"],"environmentTags":["dusty shelves","paper and ink"],"paletteTags":["hushed arpeggios","scholarly ambient","spaced lines"]},
  "brass-and-binding":{"sceneFamily":"artificing and workshop","movement":"repetitive focused actions","emotionalArc":"curiosity into invention","narrativeFunctions":["constructing devices","fine craft","learning technique"],"settingAliases":["inventor's bench","artificing room"],"sceneAliases":["fitting tiny mechanical parts","assembling a crafted device","adjusting a magical instrument"],"environmentTags":["tools and components","workbench"],"paletteTags":["precise plucks","interlocking patterns","nimble folk"]},
  "the-weight-of-a-promise":{"sceneFamily":"debt and uneasy bargaining","movement":"still, measured","emotionalArc":"worry into reluctant resolve","narrativeFunctions":["financial obligation","difficult promise","personal bargain"],"settingAliases":["moneylender's office","private bargaining table"],"sceneAliases":["negotiating repayment","weighing a difficult promise","reckoning with a debt"],"environmentTags":["coins and ledgers","private chamber"],"paletteTags":["uneasy suspension","clipped notes","restrained chamber"]},
  "across-the-common-room":{"sceneFamily":"companionship and supper","movement":"lively seated motion","emotionalArc":"warmth into shared cheer","narrativeFunctions":["sharing food","friendly banter","relaxing after travel"],"settingAliases":["crowded inn dining room","communal table"],"sceneAliases":["eating together at an inn","sharing stories over supper","laughing over mugs"],"environmentTags":["wooden tables","warm fire"],"paletteTags":["companionable dance","soft chord brush","social folk"]},
  "before-the-first-chord":{"sceneFamily":"performance preparation","movement":"still, poised","emotionalArc":"expectation into nerves","narrativeFunctions":["preparing a recital","tuning instrument","waiting for entrance"],"settingAliases":["musicians' waiting room","side of the stage"],"sceneAliases":["waiting behind the curtain","checking instrument strings","preparing to perform"],"environmentTags":["audience murmur","instrument case"],"paletteTags":["poised acoustic","quiet plucks","suspended anticipation"]},
  "the-second-voice":{"sceneFamily":"live musical performance","movement":"flowing phrase movement","emotionalArc":"tender expression into connection","narrativeFunctions":["duet","public recital","audience response"],"settingAliases":["performance hall","small music stage"],"sceneAliases":["singing a duet together","performing for an audience","finishing a recital"],"environmentTags":["lute and strings","listening crowd"],"paletteTags":["lyrical duet texture","expressive counterlines","warm fingerstyle"]},
  "on-the-far-bank":{"sceneFamily":"romantic intimacy","movement":"unhurried stroll or seated","emotionalArc":"tender uncertainty into connection","narrativeFunctions":["private affection","quiet parting","romantic closeness"],"settingAliases":["secluded stream bank","willow-shaded bank"],"sceneAliases":["holding hands beside the stream","speaking softly by the water","saying a private farewell"],"environmentTags":["water and willow shade","quiet shore"],"paletteTags":["tender acoustic dialogue","open-string warmth","unhurried"]},
  "a-village-gone-quiet":{"sceneFamily":"aftermath investigation","movement":"cautious wandering","emotionalArc":"unease into grief","narrativeFunctions":["investigating deserted place","discovering aftermath","searching for clues"],"settingAliases":["damaged farmstead","deserted settlement"],"sceneAliases":["examining a ravaged settlement","looking through abandoned homes","discovering traces of destruction"],"environmentTags":["empty streets","charred beams"],"paletteTags":["hollow modal","shadowy sparse","unsettled"]},
  "beneath-the-broken-stone":{"sceneFamily":"secret passage exploration","movement":"slow careful steps","emotionalArc":"curiosity into wonder","narrativeFunctions":["exploring old underground structures","uncovering a route","hidden discovery"],"settingAliases":["old stone tunnel","buried corridor"],"sceneAliases":["stepping through a secret tunnel","discovering a concealed entrance","exploring forgotten ruins"],"environmentTags":["rough stone","dark passage"],"paletteTags":["resonant low plucks","spacious mystery","uncanny"]},
  "the-ground-gives-way":{"sceneFamily":"emergency and peril","movement":"rapid urgent motion","emotionalArc":"fear into desperate action","narrativeFunctions":["emergency escape","escaping fire","sudden catastrophe"],"settingAliases":["collapsing ridge","smoke-filled village"],"sceneAliases":["running from spreading flames","escaping a dangerous collapse","fleeing a burning building"],"environmentTags":["smoke","falling debris"],"paletteTags":["insistent ostinato","soft treble urgency","peril"]},
  "vigil-of-the-lanterns":{"sceneFamily":"grief and remembrance","movement":"still solemn","emotionalArc":"sorrow into remembrance","narrativeFunctions":["mourning together","keeping a vigil","communal memorial"],"settingAliases":["candlelit memorial","quiet churchyard"],"sceneAliases":["standing in remembrance","lighting candles for the fallen","holding a solemn vigil"],"environmentTags":["lanterns","memorial stones"],"paletteTags":["bowed elegy","spaced harp","solemn chamber"]},
  "dew-on-the-orchard-wall":{"sceneFamily":"morning respite","movement":"light wandering","emotionalArc":"calm into quiet pleasure","narrativeFunctions":["garden respite","dawn reflection","restoring peace"],"settingAliases":["apple orchard path","enclosed garden"],"sceneAliases":["walking among blooming branches","resting in a garden at dawn","watching the morning dew"],"environmentTags":["leaves and blossoms","early sunlight"],"paletteTags":["delicate harp chamber","pastoral light","quiet morning"]},
  "ferry-of-the-reed-banks":{"sceneFamily":"calm river transit","movement":"rocking boat movement","emotionalArc":"purposeful travel into ease","narrativeFunctions":["ferry boarding","crossing water","river journey"],"settingAliases":["ferry pier","reedy river shore"],"sceneAliases":["ferryman setting off","crossing to the far shore","rowing across a river"],"environmentTags":["current and reeds","waterborne transit"],"paletteTags":["lilting woodwind","compound pulse","river folk"]},
  "ribbons-at-the-fair":{"sceneFamily":"festival dance","movement":"quick circular dance","emotionalArc":"cheer into communal celebration","narrativeFunctions":["village dance","fair festivities","wedding revelry"],"settingAliases":["festival meadow","outdoor dancing ground"],"sceneAliases":["forming a dancing circle","dancing around the village pole","joining a folk dance"],"environmentTags":["ribbons","village crowd"],"paletteTags":["sprightly acoustic dance","harp and percussion","festive folk"]},
  "whispers-behind-the-tapestry":{"sceneFamily":"secret court intrigue","movement":"still or quiet footsteps","emotionalArc":"suspicion into revelation","narrativeFunctions":["overhearing secrets","court conspiracy","private plotting"],"settingAliases":["hidden alcove","palace council chamber"],"sceneAliases":["overhearing a secret exchange","listening behind a curtain","plotting in confidence"],"environmentTags":["tapestry","secluded palace corridor"],"paletteTags":["shadowy chamber","low bowed pulse","discreet mystery"]},
  "arches-of-the-procession":{"sceneFamily":"sacred ceremony","movement":"solemn procession","emotionalArc":"reverence into solemn uplift","narrativeFunctions":["ritual procession","religious service","ceremonial devotion"],"settingAliases":["monastery cloister","cathedral nave"],"sceneAliases":["filing toward the altar","following a priestly procession","carrying sacred symbols"],"environmentTags":["stone arches","incense"],"paletteTags":["solemn chamber folk","broad half-note pulse","sacred atmosphere"]},
  "snow-at-the-high-pass":{"sceneFamily":"winter traversal","movement":"slow climbing steps","emotionalArc":"exposure into endurance","narrativeFunctions":["mountain journey","crossing snow","enduring winter travel"],"settingAliases":["frost-covered slope","snowy trail"],"sceneAliases":["climbing through deep snow","traversing a frozen ridge","struggling up an icy pass"],"environmentTags":["drifting snow","cold mountain air"],"paletteTags":["asymmetric alpine folk","hushed wind and harp","winter"]},
  "anvil-and-ember":{"sceneFamily":"metal craft","movement":"rhythmic repeated actions","emotionalArc":"focus into vigorous progress","narrativeFunctions":["forge work","blacksmith labour","skilled manual craft"],"settingAliases":["glowing smithy","ironworking workshop"],"sceneAliases":["working at hot iron","hammering metal in a smithy","stoking forging coals"],"environmentTags":["bellows","iron and sparks"],"paletteTags":["driven artisan folk","percussion accents","interlocking plucks"]},
  "squall-over-the-cog":{"sceneFamily":"storm at sea","movement":"unsteady urgent rocking","emotionalArc":"alarm into struggle","narrativeFunctions":["seafaring weather danger","enduring a gale","danger aboard ship"],"settingAliases":["storm-lashed vessel","rough sea deck"],"sceneAliases":["clinging to a pitching ship","struggling in a sea storm","waves battering a mast"],"environmentTags":["spray","wind and waves"],"paletteTags":["compound storm pulse","bowed tension","nautical suspense"]},
  "astrolabe-of-the-stars":{"sceneFamily":"celestial study","movement":"still, deliberate","emotionalArc":"quiet curiosity into wonder","narrativeFunctions":["astronomical study","observing the heavens","mapping the night sky"],"settingAliases":["star observatory","astronomer's desk"],"sceneAliases":["measuring a planet's position","studying the night sky with instruments","drawing a map of stars"],"environmentTags":["celestial charts","moonlight"],"paletteTags":["spacious harp and wind","celestial ambient","patient phrases"]},
  "bowl-of-bitter-herbs":{"sceneFamily":"herbalist healing","movement":"careful small gestures","emotionalArc":"concern into care","narrativeFunctions":["preparing medicine","quiet healing work","mixing a remedy"],"settingAliases":["herbalist's bench","healing room"],"sceneAliases":["mixing medicinal leaves","preparing a herbal infusion","pounding dried medicinal roots"],"environmentTags":["mortar and pestle","dried plants"],"paletteTags":["gentle plucked folk","spaced ocarina","healing"]},
  "footprints-in-the-bracken":{"sceneFamily":"woodland tracking","movement":"alert cautious stride","emotionalArc":"concentration into suspense","narrativeFunctions":["following animal spoor","looking for quarry","tracking signs"],"settingAliases":["woodland animal trail","bracken-covered forest"],"sceneAliases":["examining tracks of a stag","following fresh animal prints","tracking quarry through brush"],"environmentTags":["hoofprints","forest floor"],"paletteTags":["asymmetric woodland rhythm","nimble recorder","alert folk"]},
  "the-golden-sheaves":{"sceneFamily":"harvest labour","movement":"communal repeated work","emotionalArc":"steady effort into abundance","narrativeFunctions":["reaping grain","working together","harvest celebration"],"settingAliases":["ripened grain field","farm at harvest"],"sceneAliases":["loading bundles of barley","cutting ripe grain","collecting sheaves in the field"],"environmentTags":["wheat and sickle","sunlit field"],"paletteTags":["buoyant harvest folk","jingling dance","agrarian"]},
  "the-sworn-banner":{"sceneFamily":"formal oath","movement":"stately kneeling or standing","emotionalArc":"solemn resolve into dignity","narrativeFunctions":["pledging loyalty","taking a knightly oath","formal allegiance"],"settingAliases":["royal ceremonial chamber","throne dais"],"sceneAliases":["vowing loyalty before a ruler","receiving a formal knighthood","pledging service to a lord"],"environmentTags":["banners","court regalia"],"paletteTags":["courtly triple chamber","bowed harmony","ceremonial"]},
  "light-under-the-limestone":{"sceneFamily":"luminous cavern exploration","movement":"cautious steps into wonder","emotionalArc":"uncertainty into awe","narrativeFunctions":["exploring glowing caverns","discovering magical geology","subterranean wonder"],"settingAliases":["crystal-lined cave","glimmering stone cavern"],"sceneAliases":["gazing at shining stalactites","discovering glowing rock formations","stepping into a lit underground cavern"],"environmentTags":["crystals","limestone and glow"],"paletteTags":["ethereal chamber ambient","wide harp","luminous wind"]},
  "earth-over-the-cairn":{"sceneFamily":"burial lament","movement":"slow ceremonial gestures","emotionalArc":"grief into finality","narrativeFunctions":["burying the dead","laying a body to rest","final farewell"],"settingAliases":["fresh grave","stone burial marker"],"sceneAliases":["heaping stones over a burial place","covering a coffin with earth","placing a body in its grave"],"environmentTags":["soil","stones and shroud"],"paletteTags":["descending bowed lament","sparse harp","funeral chamber"]},
  "hooves-over-the-downs":{"sceneFamily":"mounted travel","movement":"rolling brisk canter","emotionalArc":"freedom into purpose","narrativeFunctions":["riding across country","journey by horse","mounted departure"],"settingAliases":["grassy bridle path","open riding country"],"sceneAliases":["cantering across a country road","riding a horse across the fields","galloping through open grassland"],"environmentTags":["horse tack","rolling country"],"paletteTags":["compound riding rhythm","brisk recorder","mounted folk"]},
  "wax-and-the-signet":{"sceneFamily":"diplomatic message","movement":"small discreet gestures","emotionalArc":"suspicion into resolve","narrativeFunctions":["secret correspondence","sealing a message","court dispatch"],"settingAliases":["scribe's table","royal chancery"],"sceneAliases":["stamping a folded message with a seal","sending discreet written orders","sealing a parchment missive"],"environmentTags":["signets","wax and parchment"],"paletteTags":["asymmetric chamber","diplomatic suspense","quiet plucks"]},
  "threads-on-the-loom":{"sceneFamily":"textile craft","movement":"loping repeated handwork","emotionalArc":"focus into contentment","narrativeFunctions":["weaving cloth","routine skilled labour","working threads"],"settingAliases":["weaving studio","textile workshop"],"sceneAliases":["working yarn on a weaving frame","drawing threads through a shuttle","weaving patterned fabric"],"environmentTags":["wool and loom","woven thread"],"paletteTags":["loping craft folk","alternating plucks","gentle jingle"]},
  "the-watchers-hour":{"sceneFamily":"night watch","movement":"slow purposeful pacing","emotionalArc":"quiet into alert watchfulness","narrativeFunctions":["standing guard","night duty","watchful patrol"],"settingAliases":["castle wall walkway","midnight guard tower"],"sceneAliases":["watching the walls after dark","walking the battlements on duty","standing sentry at night's edge"],"environmentTags":["night sky","stone parapet"],"paletteTags":["nocturnal chamber ambient","low bowed octaves","watchful"]},
  "kiln-of-red-clay":{"sceneFamily":"pottery craft","movement":"rotating controlled work","emotionalArc":"concentration into creation","narrativeFunctions":["shaping a pot","artisan work","handling wet clay"],"settingAliases":["pottery studio","clay workshop"],"sceneAliases":["centering clay on a spinning wheel","forming an earthenware jug","making a ceramic vessel"],"environmentTags":["wet clay","potter's wheel"],"paletteTags":["asymmetric craft folk","interlocking plucks","soft jingle"]},
  "pennants-over-the-lists":{"sceneFamily":"tournament spectacle","movement":"lively cheering and processions","emotionalArc":"anticipation into festive triumph","narrativeFunctions":["watching a tournament","cheering knights","joust spectators"],"settingAliases":["jousting arena","tournament grandstand"],"sceneAliases":["cheering from the tournament stands","watching jousting contestants","herald announcing the lists"],"environmentTags":["herald and banners","spectator stands"],"paletteTags":["brisk compound dance","court festival","nimble winds"]},
  "lanterns-on-the-mere":{"sceneFamily":"quiet fishing","movement":"almost still, gentle rocking","emotionalArc":"calm into patient anticipation","narrativeFunctions":["fishing alone","waiting for a catch","quiet waterfront respite"],"settingAliases":["lakeside fishing spot","quiet fishing shore"],"sceneAliases":["waiting by a fishing float","baiting a fishing hook","lowering nets at the lake"],"environmentTags":["line and reeds","still water"],"paletteTags":["tranquil waterside chamber","spaced harp","hollow wind"]},
  "hall-of-judgment":{"sceneFamily":"judicial hearing","movement":"still formal posture","emotionalArc":"suspense into solemn determination","narrativeFunctions":["testimony","judgment","answering accusations"],"settingAliases":["magistrate's hall","judicial chamber"],"sceneAliases":["answering a judge's questions","hearing a witness testify","awaiting a judicial verdict"],"environmentTags":["court benches","official documents"],"paletteTags":["judicial chamber drama","restrained woodwind","low bowed"]},
  "rune-in-the-ash":{"sceneFamily":"magical ritual","movement":"deliberate ritual gestures","emotionalArc":"mystery into manifestation","narrativeFunctions":["casting enchantment","inscribing sigils","performing a magical ritual"],"settingAliases":["spellcasting chamber","enchanted circle"],"sceneAliases":["drawing a magical sigil","chanting over a ritual symbol","inscribing an enchanted circle"],"environmentTags":["ash and symbols","magical glow"],"paletteTags":["arcane chamber","minor circling harmony","hollow wind"]},
  "bread-before-sunrise":{"sceneFamily":"baking bread","movement":"repeated domestic gestures","emotionalArc":"warm focus into comfort","narrativeFunctions":["preparing bread","domestic chores","working dough"],"settingAliases":["bread oven room","baker's table"],"sceneAliases":["folding dough on a floured board","baking fresh loaves","preparing morning bread"],"environmentTags":["flour and oven","warm bakehouse"],"paletteTags":["domestic artisan folk","hushed strings","soft jingle"]},
  "salt-at-the-quay":{"sceneFamily":"merchant cargo","movement":"steady brisk lifting","emotionalArc":"effort into bustling progress","narrativeFunctions":["loading cargo","dockside labour","merchant arrival"],"settingAliases":["merchant wharf","port cargo shed"],"sceneAliases":["carrying goods from a ship","hauling crates to the wharf","stacking cargo near a dock"],"environmentTags":["cargo and rope","harbour"],"paletteTags":["duple dockside folk","nimble recorder","restrained drum"]},
  "the-bridal-garland":{"sceneFamily":"marriage ceremony","movement":"slow ceremonial movement","emotionalArc":"tender anticipation into blessing","narrativeFunctions":["saying wedding vows","marriage blessing","exchanging wedding rings"],"settingAliases":["wedding altar","marriage ceremony hall"],"sceneAliases":["giving rings in a wedding ceremony","receiving a marriage blessing","speaking the marriage vows"],"environmentTags":["flowers and rings","gathered families"],"paletteTags":["romantic ceremonial chamber","broad triple","tender wind"]},
  "the-locked-stair":{"sceneFamily":"prison escape","movement":"quiet urgent movement","emotionalArc":"dread into cautious escape","narrativeFunctions":["escaping a cell","avoiding a jailer","breaking confinement"],"settingAliases":["dungeon stair","prison passage"],"sceneAliases":["leaving a locked cell","creeping through a prison passage","escaping a gaoler's custody"],"environmentTags":["iron bars","stone stairs"],"paletteTags":["asymmetric suspense folk","muted accents","dark pedals"]},
  "above-the-cloudline":{"sceneFamily":"fantastical flight","movement":"rolling aerial movement","emotionalArc":"awe into exhilaration","narrativeFunctions":["riding a flying creature","seeing the sky from above","magical aerial travel"],"settingAliases":["high cloudscape","sky above the mountains"],"sceneAliases":["flying astride a winged creature","rising over the cloud bank","riding above the mountains"],"environmentTags":["wings and clouds","open sky"],"paletteTags":["aerial chamber adventure","ascending woodwind","rippling harp"]}
};

export const ACOUSTIC_TRACKS = entries.map(({slug, ...rawDetails}) => {
  const extras = legacyDetails[slug] || {};
  const unique = values => [...new Set(values)];
  const details = {
    ...rawDetails, ...extras,
    scenes:unique([...rawDetails.scenes,...(extras.sceneAliases || [])]),
    settings:unique([...rawDetails.settings,...(extras.settingAliases || [])]),
    styleTags:unique([...rawDetails.styleTags,...(extras.paletteTags || [])]),
    arrangement:rawDetails.arrangement || rawDetails.texture,
    metadataVersion:2,
    sceneFamily:[rawDetails.sceneFamily || extras.sceneFamily || rawDetails.scenes[0]].flat(),
    movement:rawDetails.movement || extras.movement || rawDetails.texture,
    emotionalArc:[rawDetails.emotionalArc || extras.emotionalArc || rawDetails.moods.join(', ')].flat().join(' → '),
    narrativeFunctions:rawDetails.narrativeFunctions || extras.narrativeFunctions || rawDetails.scenes,
    environmentTags:rawDetails.environmentTags || extras.environmentTags || rawDetails.settings,
    beatUnit: rawDetails.beatUnit || 'quarter note'
  };
  const sampleCredits = details.sampleCredits ?? [details.sampleCredit ?? guitarCredit];
  return {
    genre:'medieval-inspired acoustic folk', era:'medieval-inspired',
    instruments:['nylon-string guitar'], timbre:['finger-plucked','natural decay','acoustic','no vocals','no percussion'],
    ...details,
    descriptiveTags:unique([...details.styleTags,...details.sceneFamily,...details.narrativeFunctions,...details.environmentTags,
      ...details.moods,...details.scenes,...details.settings,...(details.instruments || ['nylon-string guitar']),
      ...(details.timbre || ['finger-plucked','natural decay','acoustic','no vocals','no percussion']),
      details.genre || 'medieval-inspired acoustic folk',details.mode,details.meter]),
    slug, id: 'bwm-' + pack + '-' + slug + '-v1',
    url: new URL('../../public/audio/' + pack + '/' + slug + '-v1.ogg', import.meta.url).href,
    artist: 'BooksWithMusic', source: 'acoustic', pack, loop: true, instrumental: true,
    sampleCredit: sampleCredits[0], sampleCredits,
    // Preserve legacy tag values for stable matching; add the actual palette for new cues.
    tags:[details.moods[0], ...new Set(['medieval','historical','acoustic','folk','instrumental',
      ...details.moods.slice(1),...details.scenes,...details.settings,...details.styleTags,
      ...(details.genre ? [details.genre,...(details.instruments || []),...(details.timbre || [])] : [])
    ])]
  };
});

const words = value => String(value ?? '').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const matches = (text, terms) => terms.filter(term => text.includes(' ' + words(term) + ' ')).length;

// High-specificity cues may opt in to current-scene evidence. A brief recalled
// event is not the same as a present scene; preserve subsequent affirmative
// clauses so a memory does not suppress a new event elsewhere on the page.
function currentSceneText(text) {
  const retrospective = /\b(?:remember(?:ed|s|ing)? (?:how|that|when|the time)|recalled|recollected|(?:years?|months?|weeks?|days?|hours?) ago|back then|used to)\b/i;
  const hypothetical = /\b(?:imagined (?:how|that|what)|wondered what it would be like|might someday|hoped someday|dreamed of|if they ever)\b/i;
  return text.split(/[.!?;]+|\b(?:but|yet|however)\b/gi)
    .filter(clause => !retrospective.test(clause) && !hypothetical.test(clause)).join(' ; ');
}

export function rankAcousticTracks(tracks, context = {}, bookProfile = {}) {
  const mood = words(context.toMood || context.primaryMood || context.mood);
  const energy = Number(context.energy ?? 1);
  const intensity = Number(context.moodIntensity ?? context.intensity ?? energy);
  const cueTerms = narrativeIndex([context.scene, context.setting, context.chapterTitle,
    ...(context.keywords || []), ...(context.musicTags || []), ...(context.environmentTags || [])].join(' ; '));
  const sceneText = String(context.sceneText || '');
  const pageTerms = narrativeIndex(sceneText);
  const currentPageTerms = narrativeIndex(currentSceneText(sceneText));
  const titleTerms = narrativeIndex(String(context.chapterTitle || ''));
  const matchedTerms = terms => [...new Set(terms)].filter(term =>
    cueTerms.count(term, {limit:1}) || pageTerms.count(term, {limit:1})).length;
  const style = ' ' + words([...(bookProfile.bookVibeKeywords || []), ...(context.styleTags || [])].join(' ')) + ' ';
  return tracks.map(track => {
    const evidence = track.currentSceneOnly ? currentPageTerms : pageTerms;
    // With rendered text, an opt-in cue must be supported by the current page,
    // not by chapter-level keywords or a heading about an earlier event.
    const pageRequired = track.currentSceneOnly && !!sceneText.trim();
    // Distinctive scene phrases carry more weight than a generic mood hit.
    const phraseCount = (track.scenePhrases || []).filter(phrase =>
      evidence.count(phrase, {limit:1}) || (!pageRequired && titleTerms.count(phrase, {limit:1}))).length;
    const sceneTerms = [...new Set([...track.scenes,...track.settings])];
    const pageSceneTerms = sceneTerms.filter(term => evidence.count(term, {limit:1}));
    const sceneMatches = sceneTerms.filter(term =>
      pageSceneTerms.includes(term) || (!pageRequired && cueTerms.count(term, {limit:1}))).length;
    // Each signal requires independent groups, such as a venue, instrument, and performance.
    const supportedScene = track.sceneSignals?.some(groups =>
      groups.every(terms => terms.some(term => evidence.count(term, {limit:1}))));
    const repeatedSetting = track.repeatedSettings?.some(term => evidence.count(term, {limit:2}) === 2);
    const sceneEvidence = supportedScene ? 42 : repeatedSetting ? 34 : 0;
    const scores = {
      mood: mood === track.moods[0] ? 22 : track.moods.includes(mood) ? 12 : 0,
      scene: Math.min(21, 7 * sceneMatches),
      scenePhrase: phraseCount ? Math.min(48, 27 + 7 * phraseCount) : 0,
      sceneEvidence,
      specificity: track.scenePhrases?.length && !phraseCount && !sceneEvidence && sceneMatches < 2 ? -10 : 0,
      style: Math.min(12, 3 * matches(style, track.tags)),
      energy: -4 * Math.abs(track.energy - (Number.isFinite(energy) ? energy : 1)),
      intensity: -1.5 * Math.abs(track.intensity - (Number.isFinite(intensity) ? intensity : 1)),
      tempo: context.tempo === track.tempo ? 4 : 0,
      time: track.timeOfDay.includes(words(context.timeOfDay)) ? 2 : 0,
      avoid: -9 * matchedTerms(track.avoid)
    };
    return {track,scores,score:Object.values(scores).reduce((a,b)=>a+b,0), onPageScene:pageSceneTerms.length > 0};
  }).sort((a,b)=>b.score-a.score || a.track.id.localeCompare(b.track.id, 'en'));
}


function chooseRankedAcousticTrack(ranked, recent) {
  const best = ranked[0];
  if (!best || !recent.size) return best?.track ?? null;
  const close = ranked.filter(candidate =>
    candidate.score >= best.score - 6 &&
    candidate.scores.avoid >= best.scores.avoid &&
    candidate.scores.scenePhrase >= best.scores.scenePhrase &&
    candidate.scores.sceneEvidence >= best.scores.sceneEvidence &&
    Math.abs(candidate.track.energy - best.track.energy) <= 1 &&
    Math.abs(candidate.track.tension - best.track.tension) <= 1
  );
  return close.sort((a,b) =>
    (recent.get(a.track.id) ?? -1) - (recent.get(b.track.id) ?? -1) ||
    b.score - a.score || a.track.id.localeCompare(b.track.id,'en')
  )[0].track;
}

/** Recency breaks close matches while preserving distinctive scene evidence and exclusions. */
export function chooseAcousticTrack(tracks, context = {}, profile = {}, recent = new Map()) {
  return chooseRankedAcousticTrack(rankAcousticTracks(tracks, context, profile), recent);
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
 * needs the same better fit on two successive pages with scene evidence or a
 * clear mood signal. Action can cut in immediately. Recent chapter
 * assignments break ties at the opening only.
 */
export function planAcousticCues(tracks, sections, chapter = {}, profile = {}, recent = new Map()) {
  if (!sections.length) {
    const fallback = chooseAcousticTrack(tracks, chapter, profile, recent);
    return fallback ? [fallback] : [];
  }
  const actionTracks = tracks.filter(track => track.tension >= 4 && track.moods.includes('tense'));
  const actionFallback = actionTracks.filter(track => track.scenes.includes('battle'))
    .sort((a,b) => b.tension - a.tension || a.id.localeCompare(b.id, 'en'))[0];
  let current = null;
  let pending = null;
  return sections.map((page, i) => {
    if (!i && page.acousticOpeningCueId) {
      const openingCue = tracks.find(track => track.id === page.acousticOpeningCueId);
      if (openingCue) return current = openingCue;
    }
    const text = page.sceneText || '';
    if (actionTracks.length && getLiveConflict(text)) {
      const contested = rankAcousticTracks(actionTracks, {
        ...page, toMood:'tense', energy:4, moodIntensity:4
      }, profile);
      const leading = contested[0];
      const action = leading.scores.scenePhrase || leading.scores.sceneEvidence ? leading.track : actionFallback;
      if (action) {
        pending = null;
        return current = action;
      }
    }
    // An “epic” hit can come from titles or military vocabulary alone.
    const localMood = page.lead > 0 && page.pageMood !== 'epic' ? page.pageMood : '';
    const context = {...page, ...(i === 0 && chapter.chapterTitle ? {chapterTitle:chapter.chapterTitle} : {}),
      primaryMood:localMood, mood:localMood,
      ...(localMood ? {} : {energy:2, moodIntensity:2, tempo:null})};
    const ranked = rankAcousticTracks(tracks, context, profile);
    const ominous = localMood === 'dark' || localMood === 'mysterious';
    const lead = ranked[0];
    const suspense = ominous && page.lead >= 2 && lead && !lead.scores.scenePhrase && !lead.scores.sceneEvidence
      ? ranked.filter(({track}) => track.moods.includes('dark') || track.moods.includes('tense')) : [];
    const candidates = suspense.length ? suspense : ranked;
    if (!i) return current = chooseRankedAcousticTrack(candidates, recent);
    const best = candidates[0];
    const activeScore = ranked.find(candidate => candidate.track === current)?.score ?? -Infinity;
    const sceneSupportsChange = best?.onPageScene || best?.scores.sceneEvidence || best?.scores.scenePhrase;
    const moodSupportsChange = best?.scores.mood > 0 && page.signal >= 5 && page.lead >= 3;
    if (!best || best.track === current || best.score - activeScore < 7 ||
        (!sceneSupportsChange && !moodSupportsChange)) {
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
