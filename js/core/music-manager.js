import { MoodProcessor } from './mood-processor.js';
import { ACOUSTIC_TRACKS, rankAcousticTracks } from './acoustic-catalog.js';

export class MusicManager {
  constructor() {
    this.moodProcessor = new MoodProcessor();
    this.bookAnalysis = null;
    this.chapterTracks = [];
    this.chapterListeners = [];
    this.analysisRequest = 0;
  }

  setVerboseLogging(verbose) {
    this.moodProcessor.setVerboseLogging(verbose);
  }

  async initialize(bookId, chapters) {
    const request = ++this.analysisRequest;
    this.setVerboseLogging(window.settingsManager.getSettings().verboseLogging);
    const analysis = await this.moodProcessor.analyzeBook({ id: bookId, chapters });
    if (request !== this.analysisRequest) return;
    this.bookAnalysis = analysis;
    const profile = this.getBookProfile();
    this.chapterTracks = this.bookAnalysis.chapterAnalyses.map(analysis =>
      rankAcousticTracks(ACOUSTIC_TRACKS, analysis, profile).map(({ track }) => track)
    );
  }

  onChapterMusicChanged(callback) {
    this.chapterListeners.push(callback);
  }

  onChapterChange(chapterIndex, currentPageInChapter, chapterShiftPoints) {
    const tracks = this.chapterTracks[chapterIndex];
    if (!tracks) return;
    for (const callback of this.chapterListeners) {
      callback({ chapterIndex, currentPageInChapter, chapterShiftPoints, tracks });
    }
  }

  getChapterAnalysis(chapterIndex) {
    return this.bookAnalysis?.chapterAnalyses[chapterIndex];
  }

  getBookProfile() {
    return this.bookAnalysis?.bookProfile;
  }
}
