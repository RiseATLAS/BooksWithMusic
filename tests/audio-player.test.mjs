
import test from 'node:test';
import assert from 'node:assert/strict';
import { AudioPlayer } from '../js/core/audio-player.js';

class AudioContextStub {
  currentTime = 0;
  state = 'running';
  sources = [];
  createGain() { return {connect(){},gain:{value:0,linearRampToValueAtTime(){},cancelScheduledValues(){},setValueAtTime(v){this.value=v;}}}; }
  createBufferSource() {
    const source = { loop:false, connect(){}, start(){this.started=true;}, stop(){this.stopped=true;} };
    this.sources.push(source);
    return source;
  }
  async suspend() { this.state = 'suspended'; }
  async resume() { this.state = 'running'; }
}

function make() {
  globalThis.window = { AudioContext: AudioContextStub };
  const player = new AudioPlayer();
  player.crossfadeDuration = 0;
  player._loadTrack = async track => ({id:track.id});
  return player;
}
const cue = id => ({id,url:'/audio/'+id,loop:true});

test('built-in cues loop through crossfades, external tracks still end normally', async () => {
  const player=make();
  await player.playTrack(cue('a'));
  const a=player.currentSource;
  assert.equal(a.loop,true);
  await player.playTrack(cue('a'));
  assert.equal(player.currentSource,a);
  await player.playTrack(cue('b'));
  assert.equal(a.stopped,true);
  assert.equal(player.currentSource.loop,true);
  await player.playTrack({id:'other',url:'/other'});
  assert.equal(player.currentSource.loop,false);
});

test('pause cancels an in-flight scene change and does not restart playback', async () => {
  const player=make();
  await player.playTrack(cue('a'));
  const a=player.currentSource;
  let finish;
  player._loadTrack = () => new Promise(ok=>{finish=ok;});
  const play=player.playTrack(cue('b'));
  player.pause();
  finish({});
  assert.equal(await play,false);
  assert.equal(player.currentSource,a);
  assert.equal(player.state.playing,false);
  assert.equal(player.audioContext.state,'suspended');
});

test('overlapping crossfades keep the latest target', async () => {
  const player = make();
  await player.playTrack(cue('a'));
  const intermediate=player.playTrack(cue('b'));
  await Promise.resolve();
  const b=player.nextSource;
  const latest=player.playTrack(cue('c'));
  assert.equal(await intermediate,false);
  assert.equal(await latest,true);
  assert.equal(b.stopped,true);
  assert.equal(player.state.currentTrack.id,'c');
  assert.equal(player.currentSource.loop,true);
});

