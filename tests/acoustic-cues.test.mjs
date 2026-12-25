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
