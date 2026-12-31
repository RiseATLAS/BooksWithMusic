import test from 'node:test';
import assert from 'node:assert/strict';
import {ACOUSTIC_TRACKS, planAcousticCues} from '../js/core/acoustic-catalog.js';
import {MoodProcessor} from '../js/core/mood-processor.js';

const calm = 'She sat by the hearth, quiet and at rest. The warm light softened the still library.';
const travel = 'They followed the road on horseback. Their journey across the moor led into the hills.';
const camp = 'The quiet company shared a gentle supper by the hearth before settling to rest.';
const fight = 'One assailant lunged through the doorway. She parried, then slashed at his sleeve.';
const shorthand = {candle:'candlelit-scriptorium', road:'across-the-moor', keep:'the-keep-at-dusk'};
function plan(pages, maxShifts = 5) {
  const sections = new MoodProcessor().analyzeRenderedPages(pages, 'peaceful', maxShifts).sections;
  return planAcousticCues(ACOUSTIC_TRACKS, sections).map(cue => cue.slug);
}

test('one loaded page does not interrupt a quiet conversation', () => {
  const bunks = 'The berth was narrow. They worried over the cramped space, then put their packs down.';
  assert.deepEqual(plan([calm,bunks,calm]), Array(3).fill(shorthand.candle));
});

test('stays calm for talk about weapons or hypothetical fights', () => {
  const training = 'The army champion brought a sword. They talked about war, heroes and the next tournament, then put it away.';
  const talk = 'They said they might be attacked. They did not parry or stab anyone.';
  assert.deepEqual(plan([calm,training,training,talk,calm]), Array(5).fill(shorthand.candle));
});

test('an active encounter replaces the camp cue even without a mood boundary or shift budget', () => {
  assert.deepEqual(plan([camp,camp,fight,calm,calm], 0),
    [shorthand.candle,shorthand.candle,shorthand.keep,shorthand.keep,shorthand.candle]);
});

test('a sustained change of setting can change the cue without changing mood', () => {
  const section = (sceneText) => ({pageMood:'peaceful',lead:3,sceneText,energy:2,moodIntensity:2,tempo:'slow'});
  const cues = planAcousticCues(ACOUSTIC_TRACKS, [calm,travel,travel,calm,calm].map(section));
  assert.deepEqual(cues.map(cue => cue.slug),
    [shorthand.candle,shorthand.candle,shorthand.road,shorthand.road,shorthand.candle]);
});

test('fallback honors the chapter when rendered pages are not available', () => {
  const [cue] = planAcousticCues(ACOUSTIC_TRACKS, [], {primaryMood:'mysterious', scene:'investigation', energy:1});
  assert.equal(cue.slug, 'under-the-abbey');
});

test('the quiet prologue gets a sparse cue even when the mood scan reads joyful', () => {
  const chapter = {chapterTitle:'Prologue - A Silence of Three Parts', primaryMood:'joyful'};
  const page = {
    pageMood:'joyful', lead:3, energy:3, tempo:'upbeat',
    sceneText:'At night the Waystone Inn was still. No music or laughter disturbed the silence.',
  };
  const [cue] = planAcousticCues(ACOUSTIC_TRACKS, [page], chapter);
  assert.equal(cue.slug, 'a-hearth-gone-cold');
});

const joyfulPage = sceneText => ({
  sceneText, pageMood:'joyful', lead:3, energy:3, moodIntensity:2, tempo:'upbeat'
});
const bookProfile = {bookVibeKeywords:['dark','atmospheric']};

test('Eolian arrival and performance receive different cues even with a joyful mood', () => {
  const arrival = joyfulPage('They reached the Eolian before dark. Outside the Eolian, friends laughed in the street.');
  const waiting = joyfulPage('Inside the Eolian, the audience faced an empty stage and waited for the first song.');
  const recital = joyfulPage('At the Eolian, the audience broke into applause as she stopped playing her lute.');
  const encore = joyfulPage('The singer took the stage and sang. The audience cheered when the last note faded.');
  const cues = planAcousticCues(ACOUSTIC_TRACKS, [arrival,waiting,recital,encore], {}, bookProfile);
  assert.deepEqual(cues.map(cue => cue.slug), [
    'before-the-first-chord', 'before-the-first-chord', 'before-the-first-chord', 'the-second-voice'
  ]);
  assert.equal(planAcousticCues(ACOUSTIC_TRACKS, [recital], {}, bookProfile)[0].slug, 'the-second-voice');
});

test('a single mention of the Eolian leaves an unrelated village festival on its own cue', () => {
  const village = joyfulPage('At the village festival they laughed and danced. A merchant mentioned the Eolian.');
  assert.equal(planAcousticCues(ACOUSTIC_TRACKS, [village], {}, bookProfile)[0].slug, 'market-at-first-light');
});

test('paired scene evidence distinguishes the inn, University admissions, Archives and workshop', () => {
  const cases = [
    ['Silence lay over the empty inn. He listened by the hearth.', 'a-hearth-gone-cold'],
    ['Chronicler spoke again. Kvothe set his papers on the table.', 'a-room-above-the-inn'],
    ['They laughed in the common room as the friends ate supper.', 'across-the-common-room'],
    ['They followed the road toward the University as the morning warmed.', 'road-to-the-university'],
    ['At the University the masters considered her tuition after the examination.', 'a-place-at-the-table'],
    ['He searched the shelves of the Archives for a particular book.', 'lamps-in-the-stacks'],
    ['At the workbench Kilvin picked up his tools and inspected the glass.', 'brass-and-binding']
  ];
  for (const [sceneText, expected] of cases) {
    const [cue] = planAcousticCues(ACOUSTIC_TRACKS, [joyfulPage(sceneText)], {}, bookProfile);
    assert.equal(cue.slug, expected, sceneText);
  }
});

test('live conflict uses a setting-specific cue when the page supports it', () => {
  const scene = 'The assailant lunged in the Tarbean alley. She parried and fled.';
  assert.deepEqual(plan([camp,scene,calm,calm], 0),
    [shorthand.candle,'a-heel-on-the-cobblestones','a-heel-on-the-cobblestones',shorthand.candle]);
});

test('the Alar lesson holds through incidental smiles and can still give way to a festival', () => {
  const pages = [
    joyfulPage('Abenthy taught a lesson in sympathy. He held up a pebble.'),
    joyfulPage('She smiled and explained that Alar came from belief. Then she dropped the stone.'),
    {...joyfulPage('She smiled while waiting for his answer.'), signal:2, lead:2},
    {...joyfulPage('He smiled again and continued.'), signal:2, lead:2},
    joyfulPage('At the village festival they danced in the market square.'),
    joyfulPage('The festival filled the market square with dancing and music.')
  ];
  assert.deepEqual(planAcousticCues(ACOUSTIC_TRACKS, pages, {}, bookProfile).map(cue => cue.slug), [
    'lessons-on-the-road', 'lessons-on-the-road', 'lessons-on-the-road', 'lessons-on-the-road',
    'lessons-on-the-road', 'market-at-first-light'
  ]);
});

test('a strong mood shift can still change cues without an explicit setting', () => {
  const tracks = ACOUSTIC_TRACKS.filter(cue => [shorthand.candle,'under-the-abbey'].includes(cue.slug));
  const quietPage = {sceneText:calm, pageMood:'peaceful', lead:3, energy:1, moodIntensity:1, tempo:'slow'};
  const frightenedPage = {
    sceneText:'Terror turned to panic. She fought for breath.',
    pageMood:'dark', signal:8, lead:4, energy:1, moodIntensity:3, tempo:'slow'
  };
  const cues = planAcousticCues(tracks, [quietPage,frightenedPage,frightenedPage]);
  assert.deepEqual(cues.map(cue => cue.slug), [shorthand.candle,shorthand.candle,'under-the-abbey']);
});

test('travel, a Masters hearing, and an intimate moment use their scene cues', () => {
  const cases = [
    ['He left Imre and walked west to the University. The road crossed a river. He could see the Archives and thought about its books.', 'road-to-the-university'],
    ['She stood in the Masters’ Hall. The Chancellor read the charges and called for a vote.', 'a-place-at-the-table'],
    ['He lay awake beside Denna. Her gentle breath and their closeness kept him from sleeping.', 'on-the-far-bank']
  ];
  for (const [text, expected] of cases) {
    const [cue] = planAcousticCues(ACOUSTIC_TRACKS, [joyfulPage(text)], {}, bookProfile);
    assert.equal(cue.slug, expected, text);
  }
});

test('a passing reference to the Chandrian leaves travel on its own cue', () => {
  const texts = [
    'Leaving Imre, he made his way to the University. As he walked he thought of a story about the Chandrian and the books in the Archives.',
    'Farther on he crossed the bridge. He hoped the University would have a record of the Chandrian.',
    'He walked up to the University and saw the windows of the Archives.'
  ];
  const pages = texts.map(sceneText => ({
    sceneText, pageMood:'mysterious', lead:3, signal:5, energy:2, moodIntensity:2, tempo:'slow'
  }));
  const cues = planAcousticCues(ACOUSTIC_TRACKS, pages, {}, bookProfile);
  assert.deepEqual(cues.map(cue => cue.slug), Array(3).fill('road-to-the-university'));

  const lore = {...pages[0], sceneText:'Around the fire, a storyteller told the children a legend about the Chandrian.'};
  assert.equal(planAcousticCues(ACOUSTIC_TRACKS, [lore], {}, bookProfile)[0].slug, 'a-verse-half-remembered');
});

test('recent chapter assignments break opening ties without causing page-turn changes', () => {
  const opening = ACOUSTIC_TRACKS[0];
  const alternate = {...opening, id:'quiet-alternate', intensity:opening.intensity + 1};
  const tracks = [opening, alternate];
  const sections = Array(3).fill({
    sceneText:calm, pageMood:'peaceful', lead:2, energy:1, moodIntensity:1, tempo:'slow'
  });
  assert.deepEqual(planAcousticCues(tracks, sections), [opening,opening,opening]);
  assert.deepEqual(planAcousticCues(tracks, sections, {}, {}, new Map([[opening.id,0]])),
    [alternate,alternate,alternate]);
  const withOpeningCue = id => [{...sections[0], acousticOpeningCueId:id}, ...sections.slice(1)];
  assert.deepEqual(planAcousticCues(tracks, withOpeningCue(alternate.id)), [alternate,alternate,alternate]);
  assert.equal(planAcousticCues(tracks, withOpeningCue('unknown-cue'))[0], opening);
  const harsher = {...alternate, id:'high-tension-alternate', tension:opening.tension + 3};
  assert.equal(planAcousticCues([opening,harsher], sections, {}, {}, new Map([[opening.id,0]]))[0], opening);

  const recital = joyfulPage('The audience broke into applause when the singer stopped playing his lute.');
  const performance = ACOUSTIC_TRACKS.find(cue => cue.slug === 'the-second-voice');
  const [chosen] = planAcousticCues(ACOUSTIC_TRACKS, [recital], {}, bookProfile, new Map([[performance.id,0]]));
  assert.equal(chosen, performance);
});

test('ferry cue understands an active paraphrase without turning breakfast memories into travel', () => {
  const library = 'She read quietly in the library beside the hearth.';
  const memory1 = 'At breakfast she remembered how they boarded the ferry years ago. She buttered her bread and changed the subject.';
  const memory2 = 'He remembered that they boarded the ferry only after sunset. At breakfast he poured another cup of tea.';
  const active = 'The ferryman pushed off from the pier. Reeds brushed the hull as the current carried them to the far shore.';
  const laterActive = 'At breakfast he remembered how they once boarded the ferry. Later the ferryman pushed off from the pier and the boat carried them toward the shore.';
  const page = (sceneText, pageMood='peaceful') => ({
    sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2
  });
  const slugs = (pages,chapter={}) => planAcousticCues(ACOUSTIC_TRACKS,pages,chapter).map(t=>t.slug);
  assert.deepEqual(slugs([page(memory1)]),['candlelit-scriptorium']);
  assert.deepEqual(slugs([page(library),page(memory1),page(memory2),page(library),page(library)]),
    Array(5).fill('candlelit-scriptorium'));
  assert.deepEqual(slugs([page(active,'adventure')]),['ferry-of-the-reed-banks']);
  assert.deepEqual(slugs([page(laterActive,'adventure')]),['ferry-of-the-reed-banks']);
  // The first page may still be quiet when the heading or global tags mention the ferry.
  assert.deepEqual(slugs([{...page(memory1),keywords:['ferry crossing','river ferry','river travel']}],{chapterTitle:'Boarded the Ferry'}),
    ['candlelit-scriptorium']);
  assert.deepEqual(slugs([page(library),page(active,'adventure'),page(active,'adventure')]),
    ['candlelit-scriptorium','candlelit-scriptorium','ferry-of-the-reed-banks']);
});

test('five December 27 cues match live paraphrases, not memories or hypothetical scenes', () => {
  const cases = [
    ['arches-of-the-procession','The acolytes followed the priests through the cloister. The monks filed past the altar with incense.',
      'monks filed into the chapel','peaceful'],
    ['snow-at-the-high-pass','The mountain slope was covered in frost. They clambered upward through the snowdrift.',
      'crossed the snowbound pass','adventure'],
    ['anvil-and-ember','The smithy glowed. He pounded the iron with a hammer while his apprentice pumped the bellows.',
      'hammer struck the anvil','joyful'],
    ['squall-over-the-cog','A gale battered the mast and the deck rolled beneath their boots.',
      'waves crashed over the deck','tense'],
    ['astrolabe-of-the-stars','At the observatory she measured the planets with her quadrant and traced the moon on parchment.',
      'charted the constellations','magical']
  ];
  const p = (sceneText,pageMood='peaceful') => ({sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2});
  const quiet = p('She read quietly in the library by the hearth.');
  const cuePlan = pages => planAcousticCues(ACOUSTIC_TRACKS,pages).map(t=>t.slug);
  for (const [slug, scene, phrase, mood] of cases) {
    const live = p(scene,mood);
    const memory = p('She remembered how '+phrase+' years ago. She returned to her book.');
    const imagined = p('She imagined how '+phrase+'. She turned the page quietly.');
    assert.equal(cuePlan([live])[0],slug,scene);
    assert.deepEqual(cuePlan([quiet,live,live,quiet,quiet]),
      ['candlelit-scriptorium','candlelit-scriptorium',slug,slug,'candlelit-scriptorium']);
    assert.deepEqual(cuePlan([quiet,memory,memory,imagined,imagined,quiet]),
      Array(6).fill('candlelit-scriptorium'));
    // A real scene immediately following reminiscence must still be eligible.
    assert.equal(cuePlan([p(memory.sceneText+' '+scene,mood)])[0],slug);
  }
});

test('December 28 cues distinguish active craft, tracking, harvest, oath and cavern discovery from memories', () => {
  const cases = [
    ['bowl-of-bitter-herbs','The apothecary crushed dried leaves with a pestle, then mixed the herbs into an infusion.',
      'ground herbs in the mortar','peaceful'],
    ['footprints-in-the-bracken','The hunter examined the hoofprints where the stag had passed and followed the marks into the bracken.',
      'followed the deer tracks','adventure'],
    ['the-golden-sheaves','They cut barley with a sickle and stacked the sheaves beside the wagon.',
      'bound the golden sheaves','joyful'],
    ['the-sworn-banner','Before the queen the knight knelt and vowed his allegiance to her house.',
      'swore fealty before the throne','peaceful'],
    ['light-under-the-limestone','They descended into the cavern where crystals shimmered with a blue glow.',
      'entered the luminous grotto','magical']
  ];
  const p = (sceneText,pageMood='peaceful') => ({sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2});
  const quiet = p('She read quietly in the library by the hearth.');
  const plan = pages => planAcousticCues(ACOUSTIC_TRACKS,pages).map(t=>t.slug);
  for (const [slug, scene, phrase, mood] of cases) {
    const live = p(scene,mood);
    const memory = p('She remembered how '+phrase+' years ago. She returned to her book.');
    const imagined = p('She imagined how '+phrase+'. She turned the page quietly.');
    assert.equal(plan([live])[0],slug,scene);
    assert.deepEqual(plan([quiet,live,live,quiet,quiet]),
      ['candlelit-scriptorium','candlelit-scriptorium',slug,slug,'candlelit-scriptorium']);
    assert.deepEqual(plan([quiet,memory,memory,imagined,imagined,quiet]),
      Array(6).fill('candlelit-scriptorium'));
    assert.equal(plan([p(memory.sceneText+' '+scene,mood)])[0],slug);
  }
});

test('December 29 cues distinguish active burial, riding, dispatch, weaving and night watch from recalled scenes', () => {
  const cases = [
    ['earth-over-the-cairn','The mourners lowered the coffin into the grave. Then they shoveled earth over the lid.',
      'laid him in the grave','sad'],
    ['hooves-over-the-downs','She gripped the reins of her mare and cantered along the grassy road.',
      'rode across the open downs','adventure'],
    ['wax-and-the-signet','He melted wax over the folded missive and stamped it with the royal seal.',
      'sealed the royal dispatch','mysterious'],
    ['threads-on-the-loom','At the loom she drew the wool through the warp and passed the shuttle again.',
      'worked the shuttle through the warp','joyful'],
    ['the-watchers-hour','The sentry patrolled the battlements beneath a black midnight sky.',
      'paced the rampart at midnight','tense']
  ];
  const p = (sceneText,pageMood='peaceful') => ({sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2});
  const quiet = p('She read quietly in the library by the hearth.');
  const plan = pages => planAcousticCues(ACOUSTIC_TRACKS,pages).map(t=>t.slug);
  for (const [slug, scene, phrase, mood] of cases) {
    const live = p(scene,mood);
    const memory = p('She remembered how '+phrase+' years ago. She returned to her book.');
    const imagined = p('She imagined how '+phrase+'. She turned the page quietly.');
    assert.equal(plan([live])[0],slug,scene);
    assert.deepEqual(plan([quiet,live,live,quiet,quiet]),
      ['candlelit-scriptorium','candlelit-scriptorium',slug,slug,'candlelit-scriptorium']);
    assert.deepEqual(plan([quiet,memory,memory,imagined,imagined,quiet]),
      Array(6).fill('candlelit-scriptorium'));
    assert.equal(plan([p(memory.sceneText+' '+scene,mood)])[0],slug);
  }
});

test('December 30 cues recognize pottery, tournament crowds, fishing, judgment and ritual without recollection shifts', () => {
  const cases = [
    ['kiln-of-red-clay','The potter centered a lump of wet clay. She spun the wheel and raised the walls of a jug.',
      'shaped the clay on the wheel','peaceful'],
    ['pennants-over-the-lists','At the tournament the spectators applauded as the herald announced the next contestant.',
      'crowd cheered at the joust','joyful'],
    ['lanterns-on-the-mere','He baited the hook for trout and lowered the line into the dark water.',
      'cast the fishing line','peaceful'],
    ['hall-of-judgment','The witness testified before the magistrate, who questioned the accused.',
      'the magistrate pronounced sentence','tense'],
    ['rune-in-the-ash','She inscribed a sigil inside the ritual circle. Magic sparked across the ash.',
      'traced a glowing rune in the circle','magical']
  ];
  const p = (sceneText,pageMood='peaceful') => ({sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2});
  const quiet = p('She read quietly in the library by the hearth.');
  const plan = pages => planAcousticCues(ACOUSTIC_TRACKS,pages).map(t=>t.slug);
  for (const [slug, scene, phrase, mood] of cases) {
    const live = p(scene,mood);
    const memory = p('She remembered how '+phrase+' years ago. She returned to her book.');
    const imagined = p('She imagined how '+phrase+'. She turned the page quietly.');
    assert.equal(plan([live])[0],slug,scene);
    assert.deepEqual(plan([quiet,live,live,quiet,quiet]),
      ['candlelit-scriptorium','candlelit-scriptorium',slug,slug,'candlelit-scriptorium']);
    assert.deepEqual(plan([quiet,memory,memory,imagined,imagined,quiet]),
      Array(6).fill('candlelit-scriptorium'));
    assert.equal(plan([p(memory.sceneText+' '+scene,mood)])[0],slug);
  }
});

test('December 31 cues recognize live baking, dock work, wedding, escape and fantastical flight without recollection shifts', () => {
  const cases = [
    ['bread-before-sunrise','The baker dusted the table with flour and folded the dough into a smooth ball.',
      'kneaded the bread dough','peaceful'],
    ['salt-at-the-quay','The porters hauled crates from the hold and stacked them beside the wharf.',
      'unloaded the merchant cargo','joyful'],
    ['the-bridal-garland','The bride placed a ring on his hand. The priest blessed their marriage before the gathered families.',
      'exchanged their wedding vows','romantic'],
    ['the-locked-stair','The prisoner unlocked the cell with a stolen key, then crept past the gaoler.',
      'slipped out of the prison cell','tense'],
    ['above-the-cloudline','The griffin banked on its broad wings. She held tight to its saddle as they climbed into the air.',
      'soared above the clouds','magical']
  ];
  const p = (sceneText,pageMood='peaceful') => ({sceneText,pageMood,lead:4,signal:7,energy:2,moodIntensity:2});
  const quiet = p('She read quietly in the library by the hearth.');
  const plan = pages => planAcousticCues(ACOUSTIC_TRACKS,pages).map(t=>t.slug);
  for (const [slug, scene, phrase, mood] of cases) {
    const live = p(scene,mood);
    const memory = p('She remembered how '+phrase+' years ago. She returned to her book.');
    const imagined = p('She imagined how '+phrase+'. She turned the page quietly.');
    assert.equal(plan([live])[0],slug,scene);
    assert.deepEqual(plan([quiet,live,live,quiet,quiet]),
      ['candlelit-scriptorium','candlelit-scriptorium',slug,slug,'candlelit-scriptorium']);
    assert.deepEqual(plan([quiet,memory,memory,imagined,imagined,quiet]),
      Array(6).fill('candlelit-scriptorium'));
    assert.equal(plan([p(memory.sceneText+' '+scene,mood)])[0],slug);
  }
});
