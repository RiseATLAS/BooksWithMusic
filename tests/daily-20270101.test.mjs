import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {ACOUSTIC_TRACKS,planAcousticCues,rankAcousticTracks} from '../js/core/acoustic-catalog.js';
import {MoodProcessor} from '../js/core/mood-processor.js';
const cues=ACOUSTIC_TRACKS.slice(155,160);
const processor=new MoodProcessor();
const plan=pages=>planAcousticCues(ACOUSTIC_TRACKS,processor.analyzeRenderedPages(pages,'peaceful',19).sections);
const quiet='She read quietly in the library by the hearth.';
const contrast='The potter centered wet clay, spun the wheel and formed an earthenware jug.';
test('January 1 five original scores have full wind-free metadata',async()=>{
 assert.equal(cues.length,5);
 const scores=JSON.parse(await readFile(new URL('../public/audio/medieval-acoustic/daily-20270101-scores.json',import.meta.url),'utf8'));
 assert.equal(new Set(scores.map(s=>JSON.stringify(s.motifs))).size,5);
 for(const cue of cues){
  assert.equal(cue.fluteFree,true);
  assert.equal(cue.metadataVersion,2);
  assert.ok(cue.duration>=55&&cue.duration<=76);
  for(const k of ['sceneFamily','narrativeFunctions','environmentTags','descriptiveTags','moods','scenes','settings','styleTags','instruments','timbre','sampleCredits','avoid','scenePhrases','sceneSignals','matchExamples','nonMatchExamples']) assert.ok(Array.isArray(cue[k])&&cue[k].length,cue.slug+' '+k);
  for(const k of ['movement','emotionalArc','arrangement','beatUnit','genre','texture','leadInstrument','arrangementPattern']) assert.ok(cue[k]?.length,cue.slug+' '+k);
  const score=scores.find(s=>s.slug===cue.slug);
  assert.equal(score.roots.length,score.motifs.length);
  assert.ok(new Set(score.motifs.map(x=>JSON.stringify(x))).size>=12);
  assert.ok(!cue.instruments.some(i=>/flute|recorder|ocarina|wind/i.test(i)));
 }
});
test('January 1 live paraphrases, quiet recollections, positive scene transitions',()=>{
 const errors=[];
 for(const cue of cues){
  for(const s of cue.matchExamples){const best=plan([s])[0];if(best.id!==cue.id) errors.push(cue.slug+' live: '+best.slug+' '+s);}
  const live=cue.matchExamples[0],path=plan([quiet,live,live,contrast,contrast]);
  if(!path.slice(1,3).includes(cue)||path.at(-1)===cue) errors.push(cue.slug+' transition: '+path.map(x=>x.slug));
  for(const s of cue.nonMatchExamples){const path=plan([quiet,s,s,quiet]);if(path.includes(cue))errors.push(cue.slug+' negative: '+s);}
 }
 assert.deepEqual(errors,[]);
});
