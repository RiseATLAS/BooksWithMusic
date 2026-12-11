
import test from 'node:test';
import assert from 'node:assert/strict';
import { MoodProcessor } from '../js/core/mood-processor.js';
import { narrativeIndex, stripNarrativeMarkup } from '../js/core/narrative-text.js';
import { ACOUSTIC_TRACKS, chooseAcousticTrack, rankAcousticTracks } from '../js/core/acoustic-catalog.js';

const m = new MoodProcessor();
m.setVerboseLogging(false);
const chapters = text => m.analyzeChapter({id:'test',title:'Chapter',content:text});

test('whole words, useful variants, and phrases respect token boundaries', () => {
  const terms = narrativeIndex("warm war wars warrior warm-hearted restful restless rest rested resting; narrow bridges; secret doors.");
  assert.equal(terms.count('war'), 2);
  assert.equal(terms.count('rest'), 3);
  assert.equal(terms.count('narrow bridge'), 1);
  assert.equal(terms.count('secret door'), 1);
  assert.equal(terms.count('heart'), 0);
  assert.equal(narrativeIndex('krig varmegården').count('war'), 0);
});

test('negation applies within a clause without hiding a later affirmative signal', () => {
  const no = narrativeIndex('There was no danger, no panic, and no threat. He was not only calm but gentle. Suddenly, danger.');
  assert.equal(no.count('danger'), 1);
  assert.equal(no.count('panic'), 0);
  assert.equal(no.count('threat'), 0);
  assert.equal(no.count('calm'), 1);
  assert.equal(no.count('gentle'), 1);
  assert.equal(narrativeIndex('She never saw a secret door, but a hidden door stood open.').count('secret door'), 0);
});

test('attributes and HTML are not narrative; inline formatting preserves word identity', () => {
  const html = '<p class="war">Warm bread. Qui<em>et</em> reading.</p><p>Nothing&nbsp;moved.</p><style>death death</style>';
  assert.equal(stripNarrativeMarkup(html), 'Warm bread. Quiet reading. Nothing moved.');
  const a = chapters(html);
  assert.equal(a.primaryMood, 'peaceful');
  assert.equal(a.sceneScore, 0);
  assert.equal(chapters('Warm bread, warm wool, warm light.').primaryMood,'peaceful');
  assert.equal(chapters('There was no danger, no panic, no threat.').primaryMood,'peaceful');
});

test('exact layout pages keep short scenes in place and can return to the opening mood', () => {
  const pages = [
    'The quiet, calm, soft library offered rest by the hearth. '.repeat(70),
    'Fear, terror, death in the crypt.',
    'Quiet rest, gentle light by the hearth.'
  ];
  const a = m.analyzeRenderedPages(pages,'dark',5);
  assert.deepEqual(a.sections.map(p=>p.mood), ['peaceful','dark','peaceful']);
  assert.deepEqual(a.shiftPoints.map(p=>[p.page,p.fromMood,p.toMood]),
    [[2,'peaceful','dark'],[3,'dark','peaceful']]);
  assert.equal(a.sections[1].sceneText, pages[1]);
  assert.ok(a.shiftPoints[0].environmentTags.includes('crypt'));
  assert.equal(a.shiftPoints[0].tempo, 'slow');
  assert.equal(a.sections[2].sceneStartPage,3);
  assert.deepEqual(a.sections.map(p=>chooseAcousticTrack(ACOUSTIC_TRACKS, {...p,primaryMood:p.mood}).slug),
    ['candlelit-scriptorium','under-the-abbey','candlelit-scriptorium']);
});

test('single weak signals do not change soundtrack, and zero shift budget is respected', () => {
  const a=m.analyzeRenderedPages(['Quiet and gentle at rest.','A distant cry.','Another calm and quiet day.']);
  assert.equal(a.totalShifts,0);
  const b=m.analyzeRenderedPages(['Quiet gentle rest.','Panic, danger, threat, alarm and crisis.'],'peaceful',0);
  assert.equal(b.totalShifts,0);
});

test('recency can only change a near tie and cannot override a clear scene fit', () => {
  const peaceful=ACOUSTIC_TRACKS[0];
  const similar={...peaceful,id:'warm-variant',intensity:2};
  const mismatched=ACOUSTIC_TRACKS.at(-1);
  const context={primaryMood:'peaceful',energy:1,sceneText:'Reading quietly by the library hearth.'};
  assert.equal(rankAcousticTracks([peaceful,similar,mismatched],context)[0].track.id,peaceful.id);
  assert.equal(chooseAcousticTrack([peaceful,similar,mismatched],context,{},new Map([[peaceful.id,20]])).id,similar.id);
  assert.equal(chooseAcousticTrack([peaceful,mismatched],context,{},new Map([[peaceful.id,20]])).id,peaceful.id);
});


test('book style ignores markup and counts multiple visible setting words', () => {
  const noTheme = m._getSampleContent({chapters:[{content:'<p class="viking norse odin">Warm bread.</p>'}]});
  assert.equal(noTheme,'warm bread.');
  assert.equal(m._detectContextualThemesWithScores(noTheme).some(t=>t.theme==='viking'),false);
  const visible = m._detectContextualThemesWithScores('Viking crew under a Nordic banner rode their longship.');
  assert.ok(visible.find(t=>t.theme==='viking')?.score>=3);
});
