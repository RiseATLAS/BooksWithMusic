import { AudioPlayer } from '../core/audio-player.js';
import { planAcousticCues } from '../core/acoustic-catalog.js';

export class MusicPanelUI {
  constructor(musicManager, reader, settings) {
    this.musicManager = musicManager;
    this.reader = reader;
    this.settings = settings;
    this.audioPlayer = new AudioPlayer();
    this.playlist = [];
    this.acousticCues = [];
    this.playlistChapterIndex = null;
    this.currentTrackIndex = 0;
    this.wantsPlayback = false;
    this.hasUsedPlayback = false;
  }

  initialize() {
    const playButton = document.getElementById('play-pause');
    const volume = document.getElementById('volume-slider');
    playButton.addEventListener('click', () => this.togglePlayPause());
    document.getElementById('next-track').addEventListener('click', () => this.skipTrack(1));
    document.getElementById('prev-track').addEventListener('click', () => this.skipTrack(-1));
    volume.addEventListener('input', () => {
      this.audioPlayer.setVolume(Number(volume.value) / 100);
      document.getElementById('volume-value').textContent = volume.value + '%';
    });
    this.audioPlayer.setVolume(Number(volume.value) / 100);
    this.audioPlayer.setMediaSessionHandlers({
      play: () => this.playTrack(this.currentTrackIndex),
      pause: () => this.pause(),
      prevTrack: () => this.skipTrack(-1),
      nextTrack: () => this.skipTrack(1),
    });

    document.getElementById('music-toggle').addEventListener('click', () => this.togglePanel('music-panel'));
    document.getElementById('music-settings-toggle').addEventListener('click', () => this.togglePanel('music-settings-panel'));
    document.getElementById('playlist-tracks').addEventListener('click', event => {
      const track = event.target.closest('button[data-track-index]');
      if (track) this.playTrack(Number(track.dataset.trackIndex));
    });

    for (const [id, name] of [
      ['music-enabled-panel', 'musicEnabled'],
      ['auto-play-panel', 'autoPlay'],
      ['page-based-music-switch', 'pageBasedMusicSwitch'],
      ['show-track-info', 'showTrackInfo'],
    ]) {
      document.getElementById(id).addEventListener('change', event => {
        this.settings.settings[name] = event.target.checked;
        this.settings.saveSettings();
        this.applySettings();
      });
    }
    const crossfade = document.getElementById('crossfade-duration-panel');
    crossfade.addEventListener('input', () => {
      this.settings.settings.crossfadeDuration = Number(crossfade.value);
      this.audioPlayer.setCrossfadeDuration(Number(crossfade.value));
      document.getElementById('crossfade-value-panel').textContent = crossfade.value + 's';
    });
    crossfade.addEventListener('change', () => this.settings.saveSettings());
    document.getElementById('book-vibe-form').addEventListener('submit', event => {
      event.preventDefault();
      this.settings.settings.bookVibeKeywords = document.getElementById('book-vibe-keywords').value.trim();
      this.settings.saveSettings();
      this.reader.refreshSoundtrack();
    });

    this.musicManager.onChapterMusicChanged(detail => this.loadChapterCues(detail));
    window.addEventListener('reader:pageChanged', event => this.handlePageChange(event.detail));
    document.addEventListener('click', event => {
      const settings = this.settings.getSettings();
      if (settings.autoPlay && settings.musicEnabled && !this.hasUsedPlayback && this.playlist.length &&
          !event.target.closest('button, a, input, select, label')) {
        this.playTrack(this.currentTrackIndex);
      }
    });
    this.applySettings();
  }

  applySettings() {
    const settings = this.settings.getSettings();
    document.getElementById('music-enabled-panel').checked = settings.musicEnabled;
    document.getElementById('auto-play-panel').checked = settings.autoPlay;
    document.getElementById('page-based-music-switch').checked = settings.pageBasedMusicSwitch;
    document.getElementById('show-track-info').checked = settings.showTrackInfo;
    document.getElementById('book-vibe-keywords').value = settings.bookVibeKeywords;
    document.getElementById('crossfade-duration-panel').value = settings.crossfadeDuration;
    document.getElementById('crossfade-value-panel').textContent = settings.crossfadeDuration + 's';
    this.audioPlayer.setCrossfadeDuration(settings.crossfadeDuration);
    if (!settings.musicEnabled) this.pause();
    this.renderPlaylist();
    this.updateNextShiftDisplay(this.reader.currentPageInChapter);
  }

  togglePanel(id) {
    const panel = document.getElementById(id);
    const opening = !panel.classList.contains('show');
    for (const panelId of ['music-panel', 'music-settings-panel', 'settings-panel']) {
      document.getElementById(panelId)?.classList.toggle('show', opening && panelId === id);
    }
  }

  loadChapterCues({ chapterIndex, currentPageInChapter, chapterShiftPoints, tracks }) {
    if (chapterIndex !== this.reader.currentChapterIndex) return;
    this.playlist = tracks;
    this.playlistChapterIndex = chapterIndex;
    this.acousticCues = planAcousticCues(tracks, chapterShiftPoints?.sections || [],
      this.musicManager.getChapterAnalysis(chapterIndex), this.musicManager.getBookProfile());
    const track = this.acousticCues[currentPageInChapter - 1] || this.acousticCues[0];
    this.currentTrackIndex = Math.max(0, tracks.indexOf(track));
    this.updateNextShiftDisplay(currentPageInChapter);
    if (this.wantsPlayback) this.playTrack(this.currentTrackIndex);
    else this.renderPlaylist();
  }

  handlePageChange({ chapterIndex, newPage, oldPage }) {
    if (this.playlistChapterIndex !== chapterIndex) return;
    this.updateNextShiftDisplay(newPage);
    const cue = this.acousticCues[newPage - 1];
    if (!this.settings.getSettings().pageBasedMusicSwitch || !cue || cue === this.acousticCues[oldPage - 1]) return;
    this.currentTrackIndex = this.playlist.indexOf(cue);
    if (this.wantsPlayback) this.playTrack(this.currentTrackIndex);
    else this.renderPlaylist();
  }

  isCurrentlyPlaying() {
    return this.audioPlayer.isPlaying();
  }

  togglePlayPause() {
    if (this.wantsPlayback) this.pause();
    else this.playTrack(this.currentTrackIndex);
  }

  pause() {
    this.wantsPlayback = false;
    this.audioPlayer.pause();
    this.renderPlaylist();
  }

  skipTrack(direction) {
    const count = this.playlist.length;
    if (count) this.playTrack((this.currentTrackIndex + direction + count) % count);
  }

  async playTrack(index) {
    const track = this.playlist[index];
    if (!track || !this.settings.getSettings().musicEnabled) return;
    this.currentTrackIndex = index;
    this.wantsPlayback = true;
    this.hasUsedPlayback = true;
    this.renderPlaylist();
    try {
      await this.audioPlayer.playTrack(track);
    } catch {
      this.wantsPlayback = false;
      this.audioPlayer.pause();
      document.getElementById('playback-source-status').textContent = 'Could not load this cue. Try another track.';
      return this.renderPlaylist({ keepStatus: true });
    }
    this.renderPlaylist();
  }

  updateNextShiftDisplay(page) {
    const settings = this.settings.getSettings();
    const info = document.getElementById('next-shift-info');
    const index = this.acousticCues.findIndex((cue, index, cues) =>
      index >= page && cue && cues[index - 1] && cue !== cues[index - 1]);
    const show = settings.musicEnabled && settings.pageBasedMusicSwitch && index !== -1;
    info.classList.toggle('hidden', !show);
    if (show) {
      const remaining = index + 1 - page;
      info.textContent = 'Next cue in ' + remaining + (remaining === 1 ? ' page' : ' pages');
    }
  }

  renderPlaylist({ keepStatus = false } = {}) {
    const enabled = this.settings.getSettings().musicEnabled;
    const playlist = document.getElementById('playlist-tracks');
    const status = document.getElementById('playback-source-status');
    const playButton = document.getElementById('play-pause');
    const playing = this.isCurrentlyPlaying();
    const track = this.playlist[this.currentTrackIndex];
    if (!keepStatus) {
      status.textContent = !enabled ? 'Soundtrack off'
        : (playing ? 'Playing · ' + track?.title : 'Built-in soundtrack');
    }
    playButton.textContent = this.wantsPlayback ? '⏸' : '▶';
    playButton.title = this.wantsPlayback ? 'Pause' : 'Play';
    playButton.setAttribute('aria-label', playButton.title);
    for (const id of ['play-pause', 'next-track', 'prev-track']) {
      document.getElementById(id).disabled = !enabled || !track;
    }

    const items = this.playlist.map((cue, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.trackIndex = index;
      button.className = 'playlist-item playlist-track' + (index === this.currentTrackIndex ? ' active' : '');
      button.setAttribute('aria-current', String(index === this.currentTrackIndex));
      button.disabled = !enabled;
      const title = document.createElement('span');
      title.className = 'track-title';
      title.textContent = cue.title;
      button.append(title);
      if (this.settings.getSettings().showTrackInfo) {
        const info = document.createElement('small');
        info.className = 'track-categories';
        info.textContent = [cue.bpm + ' BPM', cue.meter, cue.mode, cue.scenes.join(', ')].join(' · ');
        button.append(info);
      }
      return button;
    });
    playlist.replaceChildren(...items);
  }
}
