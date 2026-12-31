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

];

export const ACOUSTIC_TRACKS = entries.map(({slug, ...details}) => {
  const sampleCredits = details.sampleCredits ?? [details.sampleCredit ?? guitarCredit];
  return {
    genre:'medieval-inspired acoustic folk', era:'medieval-inspired',
    instruments:['nylon-string guitar'], timbre:['finger-plucked','natural decay','acoustic','no vocals','no percussion'],
    ...details, slug, id: 'bwm-' + pack + '-' + slug + '-v1',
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
