import test from 'node:test';
import assert from 'node:assert/strict';
import { ACOUSTIC_TRACKS, planAcousticCues, rankAcousticTracks } from '../js/core/acoustic-catalog.js';
import { MoodProcessor } from '../js/core/mood-processor.js';

const originalBaseline = 55;
const expanded = ACOUSTIC_TRACKS.slice(originalBaseline, originalBaseline + 50);
const quiet = 'She read quietly in the library by the hearth.';
const contrast = 'The potter centered wet clay, spun the wheel and formed an earthenware jug.';
const processor = new MoodProcessor();
const pagePlan = pages => planAcousticCues(ACOUSTIC_TRACKS,
  processor.analyzeRenderedPages(pages, 'peaceful', 19).sections);
test('105 existing and newly expanded cues retain rich, usable metadata', () => {
  assert.equal(expanded.length, 50);
  assert.ok(ACOUSTIC_TRACKS.length >= 105);
  for (const cue of ACOUSTIC_TRACKS.slice(0,105)) {
    assert.equal(cue.metadataVersion, 2, cue.slug);
    for (const field of ['sceneFamily','narrativeFunctions','environmentTags','descriptiveTags',
      'moods','scenes','settings','styleTags','instruments','timbre','sampleCredits','avoid']) {
      assert.ok(Array.isArray(cue[field]) && cue[field].length, cue.slug + ' ' + field);
    }
    for (const field of ['movement','emotionalArc','arrangement','beatUnit','mode','genre','texture']) {
      assert.ok(typeof cue[field] === 'string' && cue[field].trim().length, cue.slug + ' ' + field);
    }
    assert.ok(cue.descriptiveTags.includes(cue.mode));
    assert.ok(cue.descriptiveTags.includes(cue.instruments[0]));
  }
  for (const cue of expanded) {
    assert.ok(cue.duration >= 55 && cue.duration <= 76, cue.slug);
    assert.equal(cue.currentSceneOnly,true);
    assert.ok(cue.sceneSignals.length && cue.scenePhrases.length >= 3);
    assert.ok(cue.matchExamples.length >= 2);
    assert.ok(cue.nonMatchExamples.length >= 2);
  }
});

test('expanded live scenes and historical/hypothetical negative controls through real page analysis', () => {
  for (const cue of expanded) {
    for (const live of cue.matchExamples) {
      assert.equal(pagePlan([live])[0]?.id,cue.id,cue.slug + ': ' + live);
    }
    const live = cue.matchExamples[0];
    const path = pagePlan([quiet,live,live,contrast,contrast]);
    assert.ok(path.slice(1,3).includes(cue),cue.slug + ' onset: ' + path.map(x=>x.slug).join(', '));
    assert.notEqual(path.at(-1).id,cue.id,cue.slug + ' release');
    for (const negative of cue.nonMatchExamples) {
      const path = pagePlan([quiet,negative,negative,quiet]);
      assert.ok(!path.includes(cue),cue.slug + ': ' + negative);
    }
  }
});

test('legacy enrichments participate in context matching without replacing original tags', () => {
  const examples = [
    ['writing by candlelight','candlelit-scriptorium'],
    ['ferry pier','ferry-of-the-reed-banks'],
    ['woodland animal trail','footprints-in-the-bracken'],
    ['bread oven room','bread-before-sunrise']
  ];
  for (const [setting,slug] of examples) {
    const cue = ACOUSTIC_TRACKS.find(t=>t.slug===slug);
    assert.ok(cue.scenes.includes(setting) || cue.settings.includes(setting) ||
      cue.settings.includes(setting.replace('’',"'")),slug);
    const match = rankAcousticTracks(ACOUSTIC_TRACKS,{sceneText:setting}).find(x=>x.track===cue);
    assert.ok(match.scores.scene>0,slug);
  }
});

test('a 32-page mixed-scene chapter follows sustained changing narrative rather than fixed page intervals', () => {
  // Invented examples, not an extract from any published novel.
  const families = [
    'by-the-clay-cups','a-lesson-at-the-table','two-chairs-by-the-door','hearth-kept-warm'
  ];
  const blocks = families.map(slug => ACOUSTIC_TRACKS.find(cue=>cue.slug===slug));
  const pages = blocks.flatMap(cue => Array.from({length:8},(_,i)=>cue.matchExamples[i%2]));
  const path = pagePlan(pages);
  assert.equal(path.length,32);
  for (let i=0;i<blocks.length;i++) {
    assert.ok(path.slice(i*8+1,(i+1)*8).includes(blocks[i]),blocks[i].slug);
  }
  const changes = path.filter((cue,i)=>i && cue !== path[i-1]).length;
  assert.ok(changes >= 3 && changes <= 6, 'track changes=' + changes);
});

test('independent ordinary-wording audit finds stable drill, recovery and council matches', () => {
  const pairs = [
    ['the-practice-yard',
      'At the practice yard, the master ordered the recruits to repeat the drill.',
      'The recruits took another turn at the wooden posts while their instructor corrected their stance.'],
    ['water-before-dawn',
      'He sat beside the wounded and counted those who had not returned.',
      "At his friend's bedside she washed the blood away and waited."],
    ['the-empty-seat-of-power',
      'At the council table he whispered that one of them had betrayed the prince.',
      'The advisers bargained behind closed doors over which house would inherit the seal.']
  ];
  const path = [quiet,quiet,...pairs.flatMap(([,a,b])=>[a,b])];
  const selected = pagePlan([...path,contrast,contrast]);
  for (let i=0;i<pairs.length;i++) {
    const [slug,a,b] = pairs[i];
    assert.deepEqual(pagePlan([a,b]).map(t=>t.slug),[slug,slug]);
    assert.equal(selected[3+i*2].slug,slug);
    const recalled = pagePlan([quiet,
      'She remembered how '+a.charAt(0).toLowerCase()+a.slice(1)+' She returned to her book.',
      'She imagined how '+b.charAt(0).toLowerCase()+b.slice(1)+' She turned the page quietly.',quiet]);
    assert.ok(!recalled.some(cue=>cue.slug===slug),slug+' recalled');
  }
  assert.equal(selected.at(-1).slug,'kiln-of-red-clay');
});
