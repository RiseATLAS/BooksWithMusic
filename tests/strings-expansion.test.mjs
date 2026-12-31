import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {ACOUSTIC_TRACKS,planAcousticCues,rankAcousticTracks} from '../js/core/acoustic-catalog.js';
import {MoodProcessor} from '../js/core/mood-processor.js';
const tracks=ACOUSTIC_TRACKS.slice(105,155);
const processor=new MoodProcessor();
const plan=pages=>planAcousticCues(ACOUSTIC_TRACKS,processor.analyzeRenderedPages(pages,'peaceful',19).sections);
const quiet='She read quietly in the library by the hearth.';
const contrast='The potter centered wet clay, spun the wheel and formed an earthenware jug.';
const allowed=new Set(['nylon-string guitar','concert harp','bowed cello section','darbuka','tambourine']);
test('50 additional entirely wind-free cues have unique developed scores and detailed context',async()=>{
  assert.equal(tracks.length,50);
  const scores=JSON.parse(await readFile(new URL('../public/audio/medieval-acoustic/strings-expansion-20261231-scores.json',import.meta.url),'utf8'));
  assert.equal(scores.length,50);
  assert.equal(new Set(scores.map(x=>JSON.stringify(x.melody))).size,50);
  for(const cue of tracks){
    assert.equal(cue.fluteFree,true);
    assert.equal(cue.metadataVersion,2);
    assert.ok(cue.instruments.length && cue.instruments.every(i=>allowed.has(i)));
    assert.ok(!cue.sampleCredits.some(x=>/recorder|ocarina|flute/i.test(x.name)));
    assert.equal(cue.currentSceneOnly,true);
    assert.ok(cue.duration>=55 && cue.duration<=76);
    for(const key of ['sceneFamily','narrativeFunctions','environmentTags','descriptiveTags','moods','scenes','settings','styleTags','instruments','timbre','sampleCredits','avoid','scenePhrases','sceneSignals','matchExamples','nonMatchExamples'])
      assert.ok(Array.isArray(cue[key]) && cue[key].length,cue.slug+' '+key);
    for(const key of ['movement','emotionalArc','arrangement','beatUnit','genre','texture','mode','leadInstrument','arrangementPattern'])
      assert.ok(typeof cue[key]==='string' && cue[key].trim(),cue.slug+' '+key);
    const score=scores.find(s=>s.slug===cue.slug);
    assert.equal(score.bars.length,score.melody.length);
    assert.ok(score.bars.length>=12 && new Set(score.melody.map(x=>JSON.stringify(x))).size>=8,cue.slug);
  }
});
test('combined catalog keeps each new scene precise through matching, transitions and negative controls',()=>{
  const errors=[];
  for(const cue of tracks){
    for(const s of cue.scenePhrases){
      const best=rankAcousticTracks(ACOUSTIC_TRACKS,{sceneText:s})[0]?.track;
      if(best?.id!==cue.id)errors.push(cue.slug+' PHRASE '+JSON.stringify(s)+' => '+best?.slug);
    }
    for(const s of cue.matchExamples){
      const best=plan([s])[0];
      if(best?.id!==cue.id)errors.push(cue.slug+' LIVE '+JSON.stringify(s)+' => '+best?.slug);
    }
    const p=cue.matchExamples[0],path=plan([quiet,p,p,contrast,contrast]);
    if(!path.slice(1,3).includes(cue) || path.at(-1)===cue) errors.push(cue.slug+' TRANSITION '+path.map(x=>x.slug).join(', '));
    for(const s of cue.nonMatchExamples){
      const path=plan([quiet,s,s,quiet]);
      if(path.includes(cue))errors.push(cue.slug+' NEG '+JSON.stringify(s)+' '+path.map(x=>x.slug).join(', '));
    }
  }
  assert.deepEqual(errors,[]);
});
