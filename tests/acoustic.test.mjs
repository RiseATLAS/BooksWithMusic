import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ACOUSTIC_TRACKS, rankAcousticTracks } from '../js/core/acoustic-catalog.js';

test('five distinct versioned cues, acoustic credits, assets, and matching metadata', async () => {
  assert.deepEqual(ACOUSTIC_TRACKS.map(t => t.bpm), [60,84,54,75,90]);
  assert.equal(new Set(ACOUSTIC_TRACKS.map(t => t.id)).size, 5);
  for (const cue of ACOUSTIC_TRACKS) {
    assert.equal(cue.loop, true);
    assert.equal(cue.instrumental, true);
    assert.equal(cue.sampleCredit.license, 'CC0-1.0');
    for (const field of ['moods','scenes','settings','timeOfDay','styleTags','avoid','instruments','timbre']) assert.ok(cue[field].length);
    const ogg = await readFile(new URL(cue.url));
    assert.equal(ogg.subarray(0,4).toString(), 'OggS');
    assert.ok(ogg.includes(Buffer.from('OpusHead')));
  }
});

test('distinct scenes select distinct cues', () => {
  const cases = [
    [{primaryMood:'peaceful', setting:'library', scene:'study'}, 'candlelit-scriptorium'],
    [{primaryMood:'joyful', setting:'village', scene:'festival'}, 'market-at-first-light'],
    [{primaryMood:'mysterious', setting:'catacomb', scene:'ritual'}, 'under-the-abbey'],
    [{primaryMood:'peaceful', setting:'moor', scene:'journey', energy:3}, 'across-the-moor'],
    [{primaryMood:'peaceful', toMood:'tense', setting:'fortress', scene:'pursuit', energy:4}, 'the-keep-at-dusk']
  ];
  for (const [context, slug] of cases) assert.equal(rankAcousticTracks(ACOUSTIC_TRACKS, context)[0].track.slug, slug);
});

test('word boundaries and avoidance tags do not mistake a surreal nightmare for a fair', () => {
  const ranked = rankAcousticTracks(ACOUSTIC_TRACKS, { keywords:['unfair', 'horror'] });
  assert.equal(ranked.find(t => t.track.slug === 'market-at-first-light').scores.scene, 0);
  assert.equal(ranked.find(t => t.track.slug === 'across-the-moor').scores.avoid, -9);
});
