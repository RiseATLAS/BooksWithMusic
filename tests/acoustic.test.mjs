import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { ACOUSTIC_TRACKS, rankAcousticTracks } from '../js/core/acoustic-catalog.js';

test('Distinct versioned cues with acoustic credits, assets, and matching metadata', async () => {
  assert.ok(ACOUSTIC_TRACKS.length >= 30);
  assert.deepEqual(ACOUSTIC_TRACKS.slice(0, 5).map(t => t.bpm), [60,84,54,75,90]);
  assert.equal(new Set(ACOUSTIC_TRACKS.map(t => t.id)).size, ACOUSTIC_TRACKS.length);
  for (const cue of ACOUSTIC_TRACKS) {
    assert.equal(cue.loop, true);
    assert.equal(cue.instrumental, true);
    assert.equal(cue.sampleCredit.license, 'CC0-1.0');
    assert.deepEqual(cue.sampleCredit, cue.sampleCredits[0]);
    assert.ok(cue.sampleCredits.every(credit => credit.license === 'CC0-1.0' && credit.url.startsWith('https://')));
    for (const field of ['moods','scenes','settings','timeOfDay','styleTags','avoid','instruments','timbre']) assert.ok(cue[field].length);
    const ogg = await readFile(new URL(cue.url));
    assert.equal(ogg.subarray(0,4).toString(), 'OggS');
    assert.ok(ogg.includes(Buffer.from('OpusHead')));
  }
});

test('scene phrases make all additional cues discoverable without relying on a book ID', () => {
  for (const cue of ACOUSTIC_TRACKS.slice(5)) {
    assert.ok(cue.scenePhrases.every(phrase => phrase.includes(' ')));
    for (const phrase of cue.scenePhrases) {
      const [match] = rankAcousticTracks(ACOUSTIC_TRACKS, {sceneText:phrase});
      assert.equal(match.track.id, cue.id, phrase);
      assert.ok(match.scores.scenePhrase > 0, phrase);
    }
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

test('legacy guitar credit unchanged and new orchestration retains truthful metadata', () => {
  for (const cue of ACOUSTIC_TRACKS.slice(0,25)) {
    assert.deepEqual(cue.instruments,['nylon-string guitar']);
    assert.equal(cue.genre,'medieval-inspired acoustic folk');
    assert.equal(cue.sampleCredit.name,'FreePats Spanish classical guitar');
    assert.ok(cue.timbre.includes('no percussion'));
  }
  const bySlug = slug => ACOUSTIC_TRACKS.find(t => t.slug === slug);
  const dance = bySlug('ribbons-at-the-fair');
  assert.ok(dance.instruments.includes('darbuka'));
  assert.ok(dance.tags.includes('darbuka'));
  assert.ok(!dance.timbre.includes('no percussion'));
  assert.equal(dance.sampleCredits.length,3);
  assert.ok(dance.sampleCredits.some(c => c.name === 'FreePats world percussion'));
  assert.deepEqual(bySlug('dew-on-the-orchard-wall').instruments,['concert harp']);
  assert.equal(bySlug('ferry-of-the-reed-banks').beatUnit,'dotted quarter');
  assert.equal(bySlug('ferry-of-the-reed-banks').meter,'6/8');
  assert.ok(bySlug('vigil-of-the-lanterns').sampleCredit.name.includes('cello'));
  assert.ok(bySlug('whispers-behind-the-tapestry').sampleCredit.name.includes('ocarina'));
});

test('new medieval scene cues handle specific matching without intruding on quiet pages', () => {
  const cases = [
    ['The villagers kept vigil over their fallen friends. A bell tolled in the churchyard.', 'vigil-of-the-lanterns'],
    ['She walked through the orchard. Dew on the grass glistened in the morning sunlight.', 'dew-on-the-orchard-wall'],
    ['They boarded the ferry. The ferryman took the pole as the boat slipped downstream.', 'ferry-of-the-reed-banks'],
    ['The dancers formed a circle and danced around the maypole on the village green.', 'ribbons-at-the-fair'],
    ['She whispered behind the tapestry and overheard the courtiers as the secret council met.', 'whispers-behind-the-tapestry'],
    ['She closed the book and continued reading quietly by the library hearth.', 'candlelit-scriptorium']
  ];
  for (const [sceneText,slug] of cases) {
    assert.equal(rankAcousticTracks(ACOUSTIC_TRACKS,{sceneText})[0].track.slug,slug,sceneText);
  }
});
