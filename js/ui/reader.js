import { stripNarrativeMarkup } from '../core/narrative-text.js';
import { ACOUSTIC_TRACKS, planAcousticCues } from '../core/acoustic-catalog.js';
import { EPUBParser } from '../core/epub-parser.js';
import { MusicManager } from '../core/music-manager.js';
import { SpotifyMusicManager } from '../core/spotify-music-manager.js';
import { MoodProcessor } from '../core/mood-processor.js';
import { saveBookProgress } from '../storage/firestore-storage.js';
import { auth } from '../config/firebase-config.js';

/**
 * ReaderUI - EPUB Reader with Layout Engine-Based Pagination
 * 
 * Uses TextLayoutEngine for deterministic, overflow-proof pagination with
 * block/line-based position tracking for robust restoration across settings changes.
 */
export class ReaderUI {
  constructor(db) {
    this.db = db;
    this.parser = new EPUBParser();
    this.moodProcessor = new MoodProcessor();
    
    // Initialize the appropriate music manager based on source
    const musicSource = localStorage.getItem('music_source') || 'freesound';
    if (musicSource === 'spotify') {
      this.musicManager = new SpotifyMusicManager();
      console.log('🎵 Using Spotify Music Manager');
    } else {
      this.musicManager = new MusicManager(db);
      console.log('🎵 Using Freesound Music Manager');
    }
    
    this.currentBook = null;
    this.currentChapterIndex = 0;
    this.chapters = [];
    this.currentPage = 1;
    this.currentPageInChapter = 1;
    this.totalPages = 0;
    this.pagesPerChapter = {}; // Object, not array
    
    // New page-based system
    this.chapterPages = {}; // { chapterIndex: [page1HTML, page2HTML, ...] }
    this.chapterPageData = {}; // { chapterIndex: [pageData objects for position tracking] }
    this.layoutEngine = null; // Will be initialized when needed
    this.charsPerPage = this.getPageDensityFromSettings(); // Get from settings or default
    this._isFlipping = false; // Prevent multiple simultaneous flips
    this._isInitializing = false; // Flag to prevent re-pagination during initialization
    
    this._isTurningPage = false;
    this._pageGapPx = 48;
    this._musicInitPromise = null;
    this.acousticChapterVisit = null;
    this.acousticChapterHistory = [];
    this._layoutChangedHandler = null;
    this._chapterLayoutToken = 0;

    this._scrollUpdateTimer = null;
    this._progressSaveTimer = null;
    this._viewportResizeTimer = null;
    this._lastViewportSnapshot = null;
    this._layoutSafetyPaddingPx = 0;
    this._overflowReflowAttempts = 0;
    this._layoutRelaxAttempts = 0;
    this._underfillReflowAttempts = 0;
    this._autoAdjustingLayout = false;
    this._isRepaginating = false;
    this._lastLayoutUsageLogKey = '';

    this._viewportEl = null;
    this._boundViewportScrollHandler = null;
    
    // Fullscreen position tracking
    this._positionBeforeFullscreen = null; // { chapterIndex, pageInChapter, textBlock }
    this._pageInFullscreen = null; // Track the page we land on after entering fullscreen
  }

  /**
   * Get page density (chars per page) from settings
   */
  getPageDensityFromSettings() {
    try {
      const settings = JSON.parse(localStorage.getItem('booksWithMusic-settings') || '{}');
      if (settings && settings.pageDensity) {
        // pageDensity is now stored directly as characters per page
        return settings.pageDensity;
      }
      // Default: 5000 chars per page
      return 5000;
    } catch {
      return 1500;
    }
  }

  _isLayoutDebugEnabled() {
    try {
      // Set localStorage.reader_layout_debug = "0" to silence layout logs.
      return localStorage.getItem('reader_layout_debug') !== '0';
    } catch {
      return true;
    }
  }

  _logLayout(message, payload) {
    if (!this._isLayoutDebugEnabled()) return;
    if (payload !== undefined) {
      if (payload && typeof payload === 'object') {
        console.log(`📐 ${message}\n${this._formatLayoutTable(payload)}`);
      } else {
        console.log(`📐 ${message}: ${String(payload)}`);
      }
    } else {
      console.log(`📐 ${message}`);
    }
  }

  _formatLayoutTable(payload) {
    const entries = Object.entries(payload)
      .filter(([key]) => key !== '__proto__')
      .sort(([a], [b]) => a.localeCompare(b));

    if (entries.length === 0) return '(no data)';

    const normalized = entries.map(([key, value]) => {
      let renderedValue;
      if (typeof value === 'number') {
        renderedValue = Number.isInteger(value)
          ? String(value)
          : value.toFixed(2).replace(/\.?0+$/, '');
      } else if (typeof value === 'boolean') {
        renderedValue = value ? 'yes' : 'no';
      } else if (value === null || value === undefined) {
        renderedValue = '-';
      } else if (typeof value === 'object') {
        try {
          renderedValue = JSON.stringify(value);
        } catch {
          renderedValue = String(value);
        }
      } else {
        renderedValue = String(value);
      }
      return [key, renderedValue];
    });

    const keyWidth = normalized.reduce((max, [key]) => Math.max(max, key.length), 0);
    const valueWidth = normalized.reduce((max, [, value]) => Math.max(max, value.length), 0);
    const border = `+-${'-'.repeat(keyWidth)}-+-${'-'.repeat(valueWidth)}-+`;

    const rows = normalized.map(([key, value]) => {
      return `| ${key.padEnd(keyWidth)} | ${value.padStart(valueWidth)} |`;
    });

    return [border, ...rows, border].join('\n');
  }

  _getPageUsageMetrics(chapterTextEl, linesEl = chapterTextEl?.querySelector('.page-lines')) {
    if (!chapterTextEl) return null;

    const visualViewportHeight = window.visualViewport?.height || window.innerHeight || 0;
    const chapterRect = chapterTextEl.getBoundingClientRect();
    const chapterOverflowPx = Math.ceil(chapterTextEl.scrollHeight - chapterTextEl.clientHeight);
    const linesOverflowPx = linesEl
      ? Math.ceil(linesEl.scrollHeight - linesEl.clientHeight)
      : 0;
    const clippedBottomPx = visualViewportHeight > 0
      ? Math.ceil(Math.max(0, chapterRect.bottom - visualViewportHeight))
      : 0;
    const overflowPx = Math.max(0, chapterOverflowPx, linesOverflowPx, clippedBottomPx);

    const availableHeightPx = Math.max(0, chapterTextEl.clientHeight);
    const contentUsedHeightPx = linesEl
      ? this._getPageLinesContentHeightPx(linesEl)
      : Math.max(0, chapterTextEl.scrollHeight);
    const usedHeightPx = Math.max(
      0,
      contentUsedHeightPx
    );
    const unusedHeightPx = Math.max(0, availableHeightPx - usedHeightPx);
    const usagePercent = availableHeightPx > 0
      ? (usedHeightPx / availableHeightPx) * 100
      : 0;

    return {
      availableHeightPx,
      usedHeightPx,
      unusedHeightPx,
      usagePercent,
      chapterOverflowPx,
      linesOverflowPx,
      clippedBottomPx,
      overflowPx,
      colliding: overflowPx > 1
    };
  }

  _getPageLinesContentHeightPx(linesEl) {
    if (!linesEl) return 0;
    const children = Array.from(linesEl.children || []);
    if (children.length === 0) {
      return Math.max(0, linesEl.scrollHeight || 0);
    }

    let contentBottomPx = 0;
    for (const child of children) {
      if (!(child instanceof HTMLElement)) continue;
      const childBottom = child.offsetTop + child.offsetHeight;
      if (childBottom > contentBottomPx) {
        contentBottomPx = childBottom;
      }
    }

    if (contentBottomPx > 0) {
      return Math.ceil(contentBottomPx);
    }
    return Math.max(0, linesEl.scrollHeight || 0);
  }

  _logPageUsage(tag, metrics, extra = {}) {
    if (!this._isLayoutDebugEnabled() || !metrics) return;
    if (tag === 'render') return;
    const signature = [
      tag,
      this.currentChapterIndex,
      this.currentPageInChapter,
      Math.round(metrics.availableHeightPx),
      Math.round(metrics.usedHeightPx),
      metrics.overflowPx,
      Math.round(this._layoutSafetyPaddingPx)
    ].join('|');
    if (signature === this._lastLayoutUsageLogKey) {
      return;
    }
    this._lastLayoutUsageLogKey = signature;

    this._logLayout(
      `Usage [${tag}] chapter=${this.currentChapterIndex + 1} page=${this.currentPageInChapter} ` +
      `fill=${metrics.usagePercent.toFixed(1)}% collision=${metrics.colliding ? 'yes' : 'no'}`,
      {
        availableHeightPx: Math.round(metrics.availableHeightPx),
        usedHeightPx: Math.round(metrics.usedHeightPx),
        unusedHeightPx: Math.round(metrics.unusedHeightPx),
        chapterOverflowPx: metrics.chapterOverflowPx,
        linesOverflowPx: metrics.linesOverflowPx,
        clippedBottomPx: metrics.clippedBottomPx,
        safetyPaddingPx: Math.round(this._layoutSafetyPaddingPx),
        ...extra
      }
    );
  }

  /**
   * Get the first visible text on the current page - our anchor point for position restoration
   * Returns the first ~50 characters of text that the user sees at the top of the page
   */
  getFirstVisibleText() {
    const pageData = this.chapterPageData?.[this.currentChapterIndex];
    if (!pageData || pageData.length === 0) {
      return '';
    }
    
    const pageIndex = this.currentPageInChapter - 1;
    if (pageIndex < 0 || pageIndex >= pageData.length) {
      return '';
    }
    
    const currentPage = pageData[pageIndex];
    if (!currentPage || !currentPage.lines) {
      return '';
    }
    
    // Find the first text line on the page
    for (const line of currentPage.lines) {
      if (line && line.type === 'text' && line.text && line.text.trim()) {
        // Return first ~50 chars (enough to uniquely identify position)
        const text = line.text.trim().substring(0, 50);
        return text;
      }
    }
    
    return '';
  }

  /**
   * Get the text content index - which block of text we're at in the chapter
   * Returns the full first line of text for reliable matching
   */
  getFirstVisibleTextBlock() {
    const pageData = this.chapterPageData?.[this.currentChapterIndex];
    if (!pageData || pageData.length === 0) {
      return { text: '', blockIndex: 0 };
    }
    
    const pageIndex = this.currentPageInChapter - 1;
    if (pageIndex < 0 || pageIndex >= pageData.length) {
      return { text: '', blockIndex: 0 };
    }
    
    // Count how many text blocks come before this page
    let blockIndex = 0;
    for (let i = 0; i < pageIndex; i++) {
      const page = pageData[i];
      if (page && page.lines) {
        for (const line of page.lines) {
          if (line && line.type === 'text' && line.text && line.text.trim()) {
            blockIndex++;
          }
        }
      }
    }
    
    // Get the first text block on current page
    const currentPage = pageData[pageIndex];
    let firstText = '';
    if (currentPage && currentPage.lines) {
      for (const line of currentPage.lines) {
        if (line && line.type === 'text' && line.text && line.text.trim()) {
          firstText = line.text.trim();
          break;
        }
      }
    }
    
    return { text: firstText, blockIndex };
  }

  /**
   * Find which page contains the given text
   * @param {boolean} mustBeFirst - If true, text must be the first text on the page (for exiting fullscreen)
   *                                 If false, text can appear anywhere on page (for entering fullscreen)
   */
  findPageByTextBlock(chapterIndex, targetText, targetBlockIndex, mustBeFirst = false, preferredPage = null) {
    if (!targetText || targetText.trim().length === 0) {
      return 1;
    }
    
    const pageData = this.chapterPageData?.[chapterIndex];
    if (!pageData || pageData.length === 0) {
      return 1;
    }
    
    const searchLower = targetText.toLowerCase().trim();
    const searchPrefix = searchLower.substring(0, Math.min(40, searchLower.length));
    
    const candidates = [];

    // Search through all pages
    for (let pageIndex = 0; pageIndex < pageData.length; pageIndex++) {
      const page = pageData[pageIndex];
      if (!page || !page.lines) continue;
      
      if (mustBeFirst) {
        // Must be the FIRST text on the page - only check first text line
        for (const line of page.lines) {
          if (line && line.type === 'text' && line.text && line.text.trim()) {
            const lineText = line.text.trim().toLowerCase();
            const linePrefix = lineText.substring(0, Math.min(40, lineText.length));
            
            // Check if this first text matches our search
            if (linePrefix === searchPrefix || 
                lineText.startsWith(searchPrefix) ||
                searchLower.startsWith(linePrefix)) {
              return pageIndex + 1;
            }
            break; // Only check first text line
          }
        }
      } else {
        // Can appear ANYWHERE on the page - check all lines
        for (const line of page.lines) {
          if (line && line.type === 'text' && line.text) {
            const lineText = line.text.trim().toLowerCase();
            const linePrefix = lineText.substring(0, Math.min(40, lineText.length));
            
            // Match if the line starts with our search text, or vice versa
            if (linePrefix === searchPrefix || 
                lineText.startsWith(searchPrefix) ||
                searchLower.startsWith(linePrefix)) {
              candidates.push(pageIndex + 1);
              break;
            }
          }
        }
      }
    }

    if (!mustBeFirst && candidates.length > 0) {
      if (Number.isFinite(preferredPage) && preferredPage > 0) {
        return candidates.reduce((best, current) => {
          return Math.abs(current - preferredPage) < Math.abs(best - preferredPage)
            ? current
            : best;
        }, candidates[0]);
      }
      return candidates[0];
    }
    
    // If not found, return page 1
    return 1;
  }

  /**
   * Get the first words on current page for position restoration
   */
  getFirstWordsOnPage() {
    const pageData = this.chapterPageData?.[this.currentChapterIndex];
    if (!pageData || pageData.length === 0) {
      return null;
    }
    
    const pageIndex = this.currentPageInChapter - 1;
    if (pageIndex < 0 || pageIndex >= pageData.length) {
      return null;
    }
    
    const page = pageData[pageIndex];
    if (!page || !page.lines) {
      return null;
    }
    
    // Find first text line and extract first 10 words
    for (const line of page.lines) {
      if (line && line.type === 'text' && line.text) {
        const words = line.text.trim().split(/\s+/).slice(0, 10).join(' ');
        return words;
      }
    }
    
    return null;
  }

  /**
   * Find page that contains the given words, searching near expected page
   */
  findPageByFirstWords(chapterIndex, targetWords, expectedPage = null) {
    if (!targetWords) return expectedPage || 1;
    
    const pageData = this.chapterPageData?.[chapterIndex];
    if (!pageData || pageData.length === 0) {
      return expectedPage || 1;
    }
    
    const targetLower = targetWords.toLowerCase();
    
    // Define search range around expected page (±5 pages for safety)
    const searchRadius = 5;
    let startPage = expectedPage ? Math.max(0, expectedPage - 1 - searchRadius) : 0;
    let endPage = expectedPage ? Math.min(pageData.length, expectedPage - 1 + searchRadius + 1) : pageData.length;
    
    // Search for the page containing our target text
    for (let pageIndex = startPage; pageIndex < endPage; pageIndex++) {
      const page = pageData[pageIndex];
      if (!page || !page.lines) continue;
      
      // Check all text lines on this page
      for (const line of page.lines) {
        if (line && line.type === 'text' && line.text) {
          const lineText = line.text.trim().toLowerCase();
          
          // Check if this line contains our target text (flexible matching)
          if (lineText.includes(targetLower.substring(0, 30)) || 
              targetLower.includes(lineText.substring(0, 30)) ||
              lineText.startsWith(targetLower) || 
              targetLower.startsWith(lineText.substring(0, 20))) {
            // Found the text on this page
            return pageIndex + 1;
          }
        }
      }
    }
    
    // Fallback to expected page or page 1
    return expectedPage || 1;
  }
  
  /**
   * Helper to check if a line is the first text line on a page
   */
  isFirstTextLineOnPage(page, targetLine) {
    if (!page || !page.lines) return false;
    
    for (const line of page.lines) {
      if (line && line.type === 'text' && line.text && line.text.trim()) {
        return line === targetLine;
      }
    }
    return false;
  }

  async openBook(bookId) {
    try {
      this.showLoading('Loading book...');
      
      const book = await this.db.getBook(bookId);
      if (!book) {
        throw new Error('Book not found in database');
      }

      // Parse EPUB
      const parsed = await this.parser.parse(book.data);
      
      // Check if book has been analyzed
      let analysis = await this.db.getAnalysis(bookId);
      if (!analysis) {
        const bookForAnalysis = { id: bookId, title: book.title, chapters: parsed.chapters };
        analysis = await this.aiProcessor.analyzeBook(bookForAnalysis);
        await this.db.saveAnalysis(bookId, analysis);
      }
      
      // Store book data in sessionStorage for reader page
      const bookDataForSession = {
        id: book.id,
        title: book.title,
        author: book.author,
        currentChapter: book.currentChapter || 0,
        currentPageInChapter: book.currentPageInChapter || 1,
        chapters: parsed.chapters,
        images: book.images // Store images for reader
      };
      
      sessionStorage.setItem('currentBook', JSON.stringify(bookDataForSession));

      this.hideLoading();
      
      // Navigate to reader page
      window.location.href = '/reader.html';
      
    } catch (error) {
      console.error(' Error opening book:', error);
      this.hideLoading();
      this.showToast('Error opening book: ' + error.message, 'error');
      throw error; // Re-throw so main.js can handle it
    }
  }

  async initializeReader() {
    const bookId = sessionStorage.getItem('currentBookId');
    
    if (!bookId) {
      alert('No book selected. Redirecting to library...');
      window.location.href = './index.html';
      return;
    }

    try {
      // Set initialization flag
      this._isInitializing = true;
      
      // Load book data from IndexedDB
      const book = await this.db.getBook(bookId);
      
      if (!book) {
        throw new Error('Book not found in database');
      }
      
      // Validate book data
      if (!book.chapters || book.chapters.length === 0) {
        throw new Error('No chapters found in book data');
      }
      
      this.currentBook = { id: book.id, title: book.title, author: book.author };
      this.chapters = book.chapters;

      // Prefer the most recently saved progress from IndexedDB or Firestore
      let persistedProgress = null;
      try {
        persistedProgress = await this.db.getBook(book.id);
        if (persistedProgress) {
          const nestedProgress = (persistedProgress.progress && typeof persistedProgress.progress === 'object')
            ? persistedProgress.progress
            : null;
          const resumeChapter = Number.isFinite(Number(persistedProgress.currentChapter))
            ? Number(persistedProgress.currentChapter)
            : Number.isFinite(Number(nestedProgress?.currentChapter))
              ? Number(nestedProgress.currentChapter)
              : 0;
          const resumePage = Number.isFinite(Number(persistedProgress.currentPageInChapter))
            ? Number(persistedProgress.currentPageInChapter)
            : Number.isFinite(Number(nestedProgress?.currentPageInChapter))
              ? Number(nestedProgress.currentPageInChapter)
              : 1;
          const resumeProgress = Number.isFinite(Number(nestedProgress?.progress))
            ? Number(nestedProgress.progress)
            : Number.isFinite(Number(persistedProgress.progress))
              ? Number(persistedProgress.progress)
              : 0;

          console.log(
            `📖 Resuming "${book.title}" at chapter ${Math.max(0, Math.floor(resumeChapter)) + 1}, ` +
            `page ${Math.max(1, Math.floor(resumePage))} (${resumeProgress.toFixed(1)}%)`
          );
        }
      } catch (error) {
        console.error('❌ Failed to load progress from IndexedDB:', error);
      }

      const persistedNestedProgress = (persistedProgress?.progress && typeof persistedProgress.progress === 'object')
        ? persistedProgress.progress
        : null;
      const bookNestedProgress = (book?.progress && typeof book.progress === 'object')
        ? book.progress
        : null;

      this.currentChapterIndex =
        (Number.isFinite(Number(persistedProgress?.currentChapter))
          ? Number(persistedProgress.currentChapter)
          : Number.isFinite(Number(persistedNestedProgress?.currentChapter))
            ? Number(persistedNestedProgress.currentChapter)
            : Number.isFinite(Number(book?.currentChapter))
              ? Number(book.currentChapter)
              : Number.isFinite(Number(bookNestedProgress?.currentChapter))
                ? Number(bookNestedProgress.currentChapter)
                : 0);
      
      // Use saved page number (will be corrected after pagination if block position exists)
      this.currentPageInChapter =
        (Number.isFinite(Number(persistedProgress?.currentPageInChapter))
          ? Number(persistedProgress.currentPageInChapter)
          : Number.isFinite(Number(persistedNestedProgress?.currentPageInChapter))
            ? Number(persistedNestedProgress.currentPageInChapter)
            : Number.isFinite(Number(book?.currentPageInChapter))
              ? Number(book.currentPageInChapter)
              : Number.isFinite(Number(bookNestedProgress?.currentPageInChapter))
                ? Number(bookNestedProgress.currentPageInChapter)
                : 1);

      this.currentChapterIndex = Math.max(
        0,
        Math.min(this.chapters.length - 1, Math.floor(this.currentChapterIndex))
      );
      this.currentPageInChapter = Math.max(1, Math.floor(this.currentPageInChapter));

      this.pagesPerChapter = {};
      this.currentPage = 1;
      this.totalPages = 0;
      
      // Clear any cached pages to force re-split with current settings
      this.chapterPages = {};

      // Update document title with book name
      document.title = `${book.title} - BooksWithMusic`;
      
      this.renderChapterList();
      
      // Setup event listeners BEFORE loading chapter to catch settings events
      this.setupEventListeners();
      
      // Load the chapter (this will paginate it and restore position)
      await this.loadChapter(this.currentChapterIndex, { pageInChapter: this.currentPageInChapter, preservePage: true });

      // Clear initialization flag - now settings changes will trigger re-pagination
      this._isInitializing = false;

      // Initialize music in the background
      this._musicInitPromise = this.musicManager
        .initialize(book.id, this.chapters)
        .then(async () => {
          await this._analyzeChapterSections(this.currentChapterIndex);
          // After music is initialized, trigger music for the current chapter
          if (this.musicManager && this.currentChapterIndex >= 0) {
            this.musicManager.onChapterChange(
              this.currentChapterIndex,
              this.currentPageInChapter,
              this.currentChapterShiftPoints
            );
          }
        })
        .catch((e) => console.warn('Music init failed:', e));
      
    } catch (error) {
      console.error(' Reader init failed:', error);
      alert('Failed to load book: ' + error.message);
      window.location.href = '/';
    }
  }

  renderChapterList() {
    const chapterList = document.getElementById('chapter-list');
    if (!chapterList || !this.chapters) return;

    chapterList.innerHTML = this.chapters.map((chapter, index) => {
      const analysis = this.musicManager?.getChapterAnalysis(index);
      const moodEmoji = this.getMoodEmoji(analysis?.primaryMood);
      const moodLabel = analysis?.primaryMood ? `${moodEmoji} ${analysis.primaryMood}` : '';
      
      return `
        <div class="chapter-item ${index === this.currentChapterIndex ? 'active' : ''}" 
             data-chapter="${index}">
          <span class="chapter-number">${index + 1}</span>
          <div class="chapter-info">
            <span class="chapter-title">${this.escapeHtml(chapter.title || `Chapter ${index + 1}`)}</span>
            ${moodLabel ? `<span class="chapter-mood">${moodLabel}</span>` : ''}
          </div>
        </div>
      `;
    }).join('');

    // Add click listeners
    chapterList.querySelectorAll('.chapter-item').forEach(item => {
      item.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const chapterIndex = parseInt(e.currentTarget.dataset.chapter);
        if (!isNaN(chapterIndex)) {
          await this.loadChapter(chapterIndex);
        }
      });
    });
  }

  getMoodEmoji(mood) {
    const emojiMap = {
      dark: '🌑',
      mysterious: '🔍',
      romantic: '❤️',
      sad: '😢',
      epic: '⚔️',
      peaceful: '☮️',
      tense: '⚡',
      joyful: '😊',
      adventure: '🏝️',
      magical: '✨'
    };
    return emojiMap[mood] || '🎵';
  }

  setupEventListeners() {
    // Navigation buttons
    const prevBtn = document.getElementById('prev-chapter');
    const nextBtn = document.getElementById('next-chapter');

    prevBtn?.addEventListener('click', async (e) => {
      e.preventDefault();
      await this.goToPreviousPage();
    });

    nextBtn?.addEventListener('click', async (e) => {
      e.preventDefault();
      await this.goToNextPage();
    });

    // Toggle chapters sidebar
    const toggleChaptersBtn = document.getElementById('toggle-chapters');
    toggleChaptersBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const sidebar = document.getElementById('chapter-nav');
      if (sidebar) {
        // Toggle hidden class for desktop, show class for mobile
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('show');
      }
    });

    // Close chapters sidebar when clicking outside (mobile)
    document.addEventListener('click', (e) => {
      const sidebar = document.getElementById('chapter-nav');
      const toggleBtn = document.getElementById('toggle-chapters');
      
      if (sidebar && sidebar.classList.contains('show')) {
        // Check if click is outside sidebar and not on the toggle button
        if (!sidebar.contains(e.target) && !toggleBtn?.contains(e.target)) {
          sidebar.classList.remove('show');
          sidebar.classList.add('hidden');
        }
      }
    });

    // Fullscreen toggle
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    
    // Hide fullscreen button on iOS (not supported)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS && fullscreenBtn) {
      fullscreenBtn.style.display = 'none';
    }
    
    fullscreenBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleFullscreen();
    });

    // Listen for fullscreen changes
    const handleFullscreenChange = async () => {
      const controls = document.querySelector('.reader-controls');
      const pageIndicator = document.querySelector('.page-indicator');
      
      const isFullscreen = document.fullscreenElement || 
                          document.webkitFullscreenElement || 
                          document.mozFullScreenElement || 
                          document.msFullscreenElement;
      
      const isMobile = window.innerWidth <= 768;
      
      if (isFullscreen) {
        // ENTERING fullscreen - save current position
        this._positionBeforeFullscreen = {
          chapterIndex: this.currentChapterIndex,
          pageInChapter: this.currentPageInChapter,
          textBlock: this.getFirstVisibleTextBlock()
        };
        this._pageInFullscreen = null; // Will be set after re-pagination
        
        // Hide page indicator in fullscreen on all devices
        if (pageIndicator) {
          pageIndicator.style.display = 'none';
        }
        
        if (isMobile) {
          // On mobile, leave the toggle class alone
        } else {
          // On desktop fullscreen - add hover listeners to show/hide controls
          if (controls) {
            controls.classList.remove('mobile-controls-hidden');
            controls.classList.add('desktop-fullscreen-mode');
          }
        }
      } else {
        // Outside fullscreen, controls should always be visible.
        if (controls) {
          controls.classList.remove('mobile-controls-hidden');
        }
        if (pageIndicator) {
          pageIndicator.classList.remove('mobile-controls-hidden');
        }

        // EXITING fullscreen - restore page indicator
        if (pageIndicator) {
          pageIndicator.style.display = '';
        }
        
        // Exited fullscreen - remove desktop fullscreen class
        if (controls) {
          controls.classList.remove('desktop-fullscreen-mode');
        }
      }
      
      // Re-paginate when fullscreen changes
      setTimeout(async () => {
        if (this.currentChapterIndex >= 0 && this.chapters.length > 0 && !this._isInitializing) {
          // Check if we're exiting fullscreen
          const isExitingFullscreen = !isFullscreen && this._positionBeforeFullscreen;
          
          // Check if user has navigated WITHIN fullscreen (compare against fullscreen page, not pre-fullscreen)
          const hasSameChapter = this._positionBeforeFullscreen?.chapterIndex === this.currentChapterIndex;
          const hasNavigatedInFullscreen = isExitingFullscreen && this._pageInFullscreen !== null && 
                                           (this.currentChapterIndex !== this._positionBeforeFullscreen.chapterIndex || 
                                            this.currentPageInChapter !== this._pageInFullscreen);
          
          // Save the current visible text block
          const currentTextBlock = this.getFirstVisibleTextBlock();
          const oldPage = this.currentPageInChapter;
          const oldTotalPages = this.pagesPerChapter[this.currentChapterIndex];
          
          // Clear caches
          if (this.layoutEngine) {
            this.layoutEngine.clearCache();
          }
          
          delete this.chapterPages[this.currentChapterIndex];
          delete this.chapterPageData[this.currentChapterIndex];
          
          this._renderEmptyPageStructure();
          
          // Re-paginate with new dimensions
          this.chapterPages[this.currentChapterIndex] = this.splitChapterIntoPages(
            this.chapters[this.currentChapterIndex].content,
            this.chapters[this.currentChapterIndex].title
          );
          
          const totalPagesInChapter = this.chapterPages[this.currentChapterIndex].length;
          this.pagesPerChapter[this.currentChapterIndex] = totalPagesInChapter;
          
          // Determine which position to restore to
          let restoredPage;
          let textBlockToFind;
          let mustBeFirst = false; // Flag for whether text must be first on page
          
          if (isExitingFullscreen && !hasNavigatedInFullscreen) {
            // Exiting fullscreen AND user hasn't navigated in fullscreen - restore to original position
            textBlockToFind = this._positionBeforeFullscreen.textBlock;
            mustBeFirst = true; // Going back to normal view - restore exact page that starts with this text
          } else if (isExitingFullscreen) {
            // Exiting fullscreen BUT user HAS navigated in fullscreen - keep their current position
            textBlockToFind = currentTextBlock;
            mustBeFirst = false; // Text can appear anywhere since they navigated
          } else {
            // ENTERING fullscreen - find page containing current text
            textBlockToFind = currentTextBlock;
            mustBeFirst = false; // Text can appear anywhere on the page
          }
          
          // Find which page contains our text block
          restoredPage = this.findPageByTextBlock(
            this.currentChapterIndex, 
            textBlockToFind.text,
            textBlockToFind.blockIndex,
            mustBeFirst
          );
          
          this.currentPageInChapter = restoredPage;
          
          // IMPORTANT: Save the page we landed on when entering fullscreen
          if (!isExitingFullscreen && this._positionBeforeFullscreen) {
            this._pageInFullscreen = restoredPage;
          };
          
          // Clear saved position when exiting fullscreen
          if (isExitingFullscreen) {
            this._positionBeforeFullscreen = null;
            this._pageInFullscreen = null;
          }
          
          this.renderCurrentPage();
          this.currentPage = this.calculateCurrentPageNumber();
          this.totalPages = this.calculateTotalPages();
          this.updatePageIndicator();
          this._analyzeChapterSections(this.currentChapterIndex)
            .then(() => this._refreshAcousticAfterLayoutChange())
            .catch(error => console.warn('Music layout refresh failed:', error));
        }
      }, 200); // Longer delay for fullscreen transition to complete
    };
    
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    // Keyboard navigation (combined handler)
    document.addEventListener('keydown', (e) => {
      // Ignore if user is typing in an input field
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      // Fullscreen shortcuts
      if (e.key === 'F11' || e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        this.toggleFullscreen();
        return;
      }

      // Music play/pause shortcut
      if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        const playPauseBtn = document.getElementById('play-pause');
        if (playPauseBtn) {
          playPauseBtn.click();
        }
        return;
      }

      // Navigation shortcuts
      switch(e.key) {
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          this.goToPreviousPage();
          break;
        case 'ArrowRight':
        case 'PageDown':
        case ' ': // Spacebar
          e.preventDefault();
          this.goToNextPage();
          break;
        case 'Home':
          e.preventDefault();
          this.loadChapter(0, { pageInChapter: 1 });
          break;
        case 'End':
          e.preventDefault();
          this.loadChapter(this.chapters.length - 1, { pageInChapter: 1 });
          break;
      }
    });

    // Touch/swipe navigation for mobile
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    let touchStartTime = 0;
    let ignoreTapFullscreen = false;
    let allowSwipeNavigation = false;
    let tapStartedInText = false;

    document.addEventListener('touchstart', (e) => {
      const touchTarget = e.target;
      ignoreTapFullscreen = Boolean(touchTarget?.closest('input[type="range"]'));
      allowSwipeNavigation = Boolean(touchTarget?.closest('.chapter-text'));
      tapStartedInText = Boolean(touchTarget?.closest('.chapter-text'));
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
      touchStartTime = Date.now();
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].clientX;
      touchEndY = e.changedTouches[0].clientY;
      const touchDuration = Date.now() - touchStartTime;
      this.handleTouch(touchDuration, ignoreTapFullscreen, allowSwipeNavigation, tapStartedInText);
      ignoreTapFullscreen = false;
      allowSwipeNavigation = false;
      tapStartedInText = false;
    }, { passive: true });

    this.handleTouch = (duration, ignoreFullscreenTap = false, allowSwipe = true, startedInText = false) => {
      const swipeThreshold = 50; // minimum distance for swipe
      const tapThreshold = 10; // maximum movement for tap
      const tapTimeThreshold = 300; // maximum time for tap (ms)
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;
      const totalMovement = Math.sqrt(diffX * diffX + diffY * diffY);

      // Check if it's a tap (minimal movement, quick duration)
      if (totalMovement < tapThreshold && duration < tapTimeThreshold) {
        // On mobile, tap in text area toggles fullscreen or hides controls
        if (window.innerWidth <= 768) {
          if (ignoreFullscreenTap) {
            return;
          }
          // Check if tap target is the text area specifically
          const isTextArea = startedInText || this.isTapInChapterText(touchEndX, touchEndY);

          // Only act if tapping on the text area
          if (isTextArea) {
            // Check if iOS
            const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                          (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
            
            if (isIOS) {
              // iOS: Only toggle controls visibility (no fullscreen support)
              this.toggleControlsVisibility();
            } else {
              // Android: Enter/exit fullscreen.
              // Only toggle controls manually while already in fullscreen.
              if (!document.fullscreenElement) {
                // Enter fullscreen
                document.documentElement.requestFullscreen().catch(err => {
                  console.warn('Could not enter fullscreen:', err);
                });
              } else {
                // Exit fullscreen
                document.exitFullscreen().catch(err => {
                  console.warn('Could not exit fullscreen:', err);
                });
                this.toggleControlsVisibility();
              }
            }
            return;
          }
        }
      }

      if (!allowSwipe) {
        return;
      }

      // Check for swipe (horizontal movement dominant)
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
        if (diffX > 0) {
          // Swiped left - go to next page
          this.goToNextPage();
        } else {
          // Swiped right - go to previous page
          this.goToPreviousPage();
        }
      }
    };

    // Listen for page density changes from settings
    window.addEventListener('pageDensityChanged', async (e) => {
      // Page density is now stored directly as chars per page
      const newDensity = e.detail.charsPerPage || e.detail.linesPerPage; // Support both for backward compatibility
      
      // Skip if density hasn't actually changed (e.g., during initial settings load)
      if (newDensity === this.charsPerPage) {
        return;
      }
      
      // Update internal setting
      this.charsPerPage = newDensity;

      await this._repaginateCurrentChapterPreservePosition({ clearLayoutCache: false });
    });

    // Event delegation for clickable page indicators (book page and progress)
    document.addEventListener('click', (e) => {
      // Handle book page count click
      const bookPageDisplay = e.target.closest('.book-page-display');
      if (bookPageDisplay) {
        e.preventDefault();
        e.stopPropagation();
        const currentPage = parseInt(bookPageDisplay.dataset.current, 10);
        const totalPages = parseInt(bookPageDisplay.dataset.total, 10);
        if (!Number.isFinite(currentPage) || !Number.isFinite(totalPages) || totalPages < 1) {
          return;
        }
        const newPage = prompt(`Jump to page (1-${totalPages}):`, currentPage);
        if (newPage !== null && newPage !== '') {
          const pageNum = parseInt(newPage, 10);
          if (Number.isFinite(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
            this.jumpToBookPage(pageNum);
          } else {
            this.showToast(`Please enter a page number between 1 and ${totalPages}`);
          }
        }
        return;
      }
      
      // Handle progress percentage click
      const progressDisplay = e.target.closest('.progress-display');
      if (progressDisplay) {
        e.preventDefault();
        e.stopPropagation();
        const currentProgress = progressDisplay.dataset.progress;
        const newProgress = prompt('Jump to progress % (0-100):', currentProgress);
        if (newProgress !== null && newProgress !== '') {
          this.jumpToBookProgress(newProgress);
        }
        return;
      }
    });

    // Listen for page indicator display preference changes from settings
    window.addEventListener('settings:pageNumbersChanged', () => {
      this.updatePageIndicator();
    });

    window.addEventListener('settings:pageIndicatorChanged', () => {
      this.updatePageIndicator();
    });

    // Listen for layout changes (font size, line height, etc.) that affect pagination
    window.addEventListener('reader:layoutChanged', async (e) => {
      const { reason, settings } = e.detail;
      
      // Skip during initial reader setup to avoid double pagination
      if (this._isInitializing) {
        return;
      }
      
      // Apply text centering offset for text width changes
      if (reason === 'textWidth') {
        this._applyTextCenteringOffset();
      }
      
      // Settings that affect pagination
      const paginationAffectingChanges = ['fontSize', 'lineHeight', 'fontFamily', 'textAlign', 'pageWidth', 'textWidth', 'pageDensity', 'calibration'];
      
      if (paginationAffectingChanges.includes(reason)) {
        // Clear layout engine cache when font settings change
        await this._repaginateCurrentChapterPreservePosition({
          clearLayoutCache: ['fontSize', 'fontFamily'].includes(reason)
        });
      }
    });

    const handleViewportResize = () => {
      this._handleViewportResize();
    };

    window.addEventListener('resize', handleViewportResize, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleViewportResize, { passive: true });
    }
    this._lastViewportSnapshot = this._getViewportSnapshot();
  }

  _getViewportSnapshot() {
    const viewport = document.querySelector('.page-viewport');
    return {
      width: Math.round(viewport?.clientWidth || window.innerWidth || 0),
      height: Math.round(viewport?.clientHeight || window.innerHeight || 0)
    };
  }

  _handleViewportResize() {
    if (this._isInitializing || this.currentChapterIndex < 0 || !this.chapters?.length) {
      return;
    }

    const next = this._getViewportSnapshot();
    const prev = this._lastViewportSnapshot;
    this._lastViewportSnapshot = next;

    if (!prev) {
      return;
    }

    const deltaW = Math.abs(next.width - prev.width);
    const deltaH = Math.abs(next.height - prev.height);
    const isMobileViewport = window.innerWidth <= 768;
    // Mobile browser chrome (address bar/toolbars) can shift viewport by a few px.
    // Keep threshold low so pagination tracks those changes and avoids clipped text.
    const threshold = isMobileViewport ? 4 : 20;

    if (deltaW < threshold && deltaH < threshold) {
      return;
    }

    // Recompute from fresh dimensions; overflow guard can re-apply if needed.
    this._layoutSafetyPaddingPx = 0;
    this._overflowReflowAttempts = 0;
    this._layoutRelaxAttempts = 0;

    window.clearTimeout(this._viewportResizeTimer);
    this._viewportResizeTimer = window.setTimeout(() => {
      this._repaginateCurrentChapterPreservePosition({ clearLayoutCache: false })
        .catch((error) => console.warn('Viewport reflow failed:', error));
    }, isMobileViewport ? 90 : 160);
  }

  async _repaginateCurrentChapterPreservePosition({ clearLayoutCache = false, anchorMustBeFirst = true } = {}) {
    if (this._isInitializing || this.currentChapterIndex < 0 || !this.chapters?.length) {
      return;
    }
    if (this._isRepaginating) {
      return;
    }

    this._isRepaginating = true;
    try {
      if (clearLayoutCache && this.layoutEngine) {
        this.layoutEngine.clearCache();
      }

      const textBlock = this.getFirstVisibleTextBlock();
      const originalPageInChapter = this.currentPageInChapter;

      // Invalidate all chapter pages because viewport/font changes affect every chapter.
      this.chapterPages = {};
      this.chapterPageData = {};

      await this.loadChapter(this.currentChapterIndex, {
        pageInChapter: this.currentPageInChapter,
        preservePage: true,
        skipMusicRefresh: true
      });

      const newPage = this.findPageByTextBlock(
        this.currentChapterIndex,
        textBlock.text,
        textBlock.blockIndex,
        anchorMustBeFirst,
        originalPageInChapter
      );

      if (newPage !== this.currentPageInChapter) {
        this.currentPageInChapter = newPage;
        this.renderCurrentPage();
        this.currentPage = this.calculateCurrentPageNumber();
        this.totalPages = this.calculateTotalPages();
        this.updatePageIndicator();
      }
      this._refreshAcousticAfterLayoutChange();
    } finally {
      this._isRepaginating = false;
    }
  }

  _scheduleMobileOverflowGuard() {
    if (this._autoAdjustingLayout) return;
    if (window.innerWidth > 768) {
      this._overflowReflowAttempts = 0;
      this._underfillReflowAttempts = 0;
      return;
    }

    window.requestAnimationFrame(() => {
      const chapterTextEl = document.querySelector('.chapter-text');
      if (!chapterTextEl) return;

      const linesEl = chapterTextEl.querySelector('.page-lines');
      const metrics = this._getPageUsageMetrics(chapterTextEl, linesEl);
      if (!metrics) return;
      this._logPageUsage('mobile-check', metrics, {
        overflowReflowAttempts: this._overflowReflowAttempts,
        relaxAttempts: this._layoutRelaxAttempts,
        underfillReflowAttempts: this._underfillReflowAttempts
      });

      const sparePx = Math.floor(metrics.unusedHeightPx);
      const lineHeightPx = this._getLineHeightPx(chapterTextEl);
      const overflowPx = metrics.overflowPx;

      if (overflowPx <= 1) {
        this._overflowReflowAttempts = 0;
        // If we now have clear spare room, relax emergency safety padding so pages
        // don't look under-filled on mobile.
        const currentSafety = Number(this._layoutSafetyPaddingPx) || 0;
        const relaxThreshold = Math.max(10, lineHeightPx * 0.9);
        if (
          currentSafety > 0 &&
          sparePx > relaxThreshold &&
          this._layoutRelaxAttempts < 2
        ) {
          this._layoutRelaxAttempts += 1;
          const relaxBy = Math.max(4, lineHeightPx * 0.5);
          this._layoutSafetyPaddingPx = Math.max(0, currentSafety - relaxBy);
          this._logLayout('Relaxing safety padding', {
            fromPx: Math.round(currentSafety),
            toPx: Math.round(this._layoutSafetyPaddingPx),
            sparePx: Math.round(sparePx)
          });
          this._autoAdjustingLayout = true;
          this._repaginateCurrentChapterPreservePosition({ clearLayoutCache: false })
            .catch((error) => console.warn('Safety relaxation reflow failed:', error))
            .finally(() => {
              this._autoAdjustingLayout = false;
            });
        } else if (sparePx <= relaxThreshold) {
          // Page is near full; reset relax attempts for future adjustments.
          this._layoutRelaxAttempts = 0;
          this._underfillReflowAttempts = 0;
        } else {
          const chapterPages = this.chapterPages?.[this.currentChapterIndex] || [];
          const hasMorePagesInChapter = chapterPages.length > 0 && this.currentPageInChapter < chapterPages.length;
          const underfillThresholdPx = Math.max(
            Math.ceil(lineHeightPx * 1.2),
            Math.round(lineHeightPx + 4)
          );

          if (
            currentSafety <= 0 &&
            hasMorePagesInChapter &&
            sparePx >= underfillThresholdPx &&
            this._underfillReflowAttempts < 1
          ) {
            this._underfillReflowAttempts += 1;
            this._logLayout('Repaginating to reclaim unused space', {
              page: this.currentPageInChapter,
              chapter: this.currentChapterIndex + 1,
              sparePx: Math.round(sparePx),
              thresholdPx: Math.round(underfillThresholdPx)
            });
            this._autoAdjustingLayout = true;
            this._repaginateCurrentChapterPreservePosition({ clearLayoutCache: true })
              .catch((error) => console.warn('Underfill recovery reflow failed:', error))
              .finally(() => {
                this._autoAdjustingLayout = false;
              });
          }
        }
        return;
      }

      if (this._overflowReflowAttempts >= 3) {
        return;
      }

      this._underfillReflowAttempts = 0;
      this._layoutRelaxAttempts = 0;
      this._overflowReflowAttempts += 1;
      const currentSafety = Number(this._layoutSafetyPaddingPx) || 0;
      const nextSafety = Math.min(72, Math.max(currentSafety, overflowPx + 4));

      if (nextSafety <= currentSafety) {
        return;
      }

      this._layoutSafetyPaddingPx = nextSafety;
      this._logLayout('Increasing safety padding', {
        fromPx: Math.round(currentSafety),
        toPx: Math.round(nextSafety),
        overflowPx: Math.round(overflowPx)
      });
      this._autoAdjustingLayout = true;

      this._repaginateCurrentChapterPreservePosition({ clearLayoutCache: false })
        .catch((error) => console.warn('Overflow recovery reflow failed:', error))
        .finally(() => {
          this._autoAdjustingLayout = false;
        });
    });
  }

  /**
   * Split chapter content into pages using deterministic line-based layout
   * GUARANTEED NO OVERFLOW - lines are pre-measured to fit exactly
   */
  splitChapterIntoPages(chapterContent, chapterTitle) {
    try {
      // Initialize layout engine if not already done
      if (!this.layoutEngine) {
        if (typeof TextLayoutEngine === 'undefined') {
          console.error('TextLayoutEngine not loaded!');
          return ['<div class="page-lines"><p>Error: Text layout engine not available</p></div>'];
        }
        this.layoutEngine = new TextLayoutEngine();
      }
      
      // Get layout dimensions from DOM (page structure must exist)
      const dimensions = this._getLayoutDimensions();
      const { textWidth, maxLinesPerPage, fontSize, lineHeight } = dimensions;
      
      // Get font family from settings
      const settings = window.settingsManager?.settings || {};
      const fontFamily = settings.fontFamily || 'Georgia, "Times New Roman", serif';
      
      // Validate
      if (maxLinesPerPage < 5) {
        console.error('❌ Not enough space for content');
        return ['<div class="page-lines"><p>Error: Screen too small for proper text layout</p></div>'];
      }
      
      // Parse HTML content into structured blocks
      const contentBlocks = this._parseContentToBlocks(chapterContent, chapterTitle);
      
      // Layout blocks into pages using the engine
      const pageData = this.layoutEngine.layoutIntoPages(
        contentBlocks,
        textWidth,
        maxLinesPerPage,
        fontSize,
        fontFamily,
        lineHeight
      );
      
      // Convert page data to HTML
      const pages = pageData.map((page, index) => {
        const html = this.layoutEngine.pageToHTML(page);
        return html;
      });
      
      // Store page data for position tracking
      this.chapterPageData = this.chapterPageData || {};
      this.chapterPageData[this.currentChapterIndex] = pageData;
      
      return pages.length > 0 ? pages : ['<div class="page-lines"><p>Empty chapter</p></div>'];
      
    } catch (error) {
      console.error('❌ Error in splitChapterIntoPages:', error);
      console.error('Stack:', error.stack);
      return ['<div class="page-lines"><p>Error loading chapter. Please try again.</p></div>'];
    }
  }

  /**
   * Parse HTML content into structured content blocks
   */
  _parseContentToBlocks(chapterContent, chapterTitle) {
    const blocks = [];
    const seenTexts = new Set(); // Track text we've already added to avoid duplicates
    
    // Parse HTML to extract elements
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = chapterContent;
    
    // Get all content elements
    const elements = Array.from(tempDiv.querySelectorAll('p, h1, h2, h3, h4, h5, h6, div, section, article, blockquote, pre'));
    
    for (const element of elements) {
      // Determine block type
      const tagName = element.tagName.toLowerCase();
      const type = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName) ? tagName : 'p';
      
      // Skip container elements that have nested paragraphs or other block elements
      const hasNestedBlocks = element.querySelector('p, h1, h2, h3, h4, h5, h6, div, section, article');
      if (hasNestedBlocks) {
        continue; // This is a container, not actual content
      }
      
      // Skip elements that don't have direct text content
      const hasDirectText = element.textContent && element.textContent.trim().length > 0;
      if (!hasDirectText) {
        continue;
      }
      
      // Handle <br> tags by splitting into multiple blocks
      const BREAK_MARKER = '<<<BR_BREAK>>>';
      const htmlWithMarkers = element.innerHTML
        .replace(/<br\s*\/?>/gi, BREAK_MARKER);
      
      const temp = document.createElement('div');
      temp.innerHTML = htmlWithMarkers;
      
      const textWithMarkers = temp.textContent || '';
      const segments = textWithMarkers.split(BREAK_MARKER);
      
      // Add each segment as a separate block
      for (const segment of segments) {
        let text = segment
          .replace(/\s+/g, ' ')
          .trim();
        
        if (!text) continue;
        
        // Skip duplicate headings (case-insensitive)
        if (type !== 'p') {
          const textKey = `${type}:${text.toLowerCase()}`;
          if (seenTexts.has(textKey)) {
            continue; // Skip duplicate heading
          }
          seenTexts.add(textKey);
        }
        
        blocks.push({
          type: type,
          text: text,
          htmlTag: tagName === 'div' ? 'p' : tagName
        });
      }
    }
    
    return blocks;
  }

  /**
   * Render empty page structure to ensure DOM exists before pagination
   */
  _renderEmptyPageStructure() {
    const contentEl = document.getElementById('reader-content');
    if (!contentEl) return;
    
    contentEl.innerHTML = `
      <div class="page-container">
        <div class="page-viewport">
          <div class="chapter-text">
            <p>Loading...</p>
          </div>
        </div>
      </div>
    `;
    
    // Force layout reflow so dimensions are available
    void contentEl.offsetHeight;
  }

  /**
   * Calculate and apply text centering offset based on text width percentage
   * Formula: Apply half the percentage reduction as the centering offset
   * - Mobile: No offset (always left-aligned regardless of text width)
   * - Desktop 100% width = 0% offset (left-aligned)
   * - Desktop 70% width = 15% offset (30% reduction → 15% offset)
   * - Desktop 50% width = 25% offset (50% reduction → 25% offset)
   * - Desktop 30% width = 35% offset (70% reduction → 35% offset)
   * 
   * Ensures text never extends beyond viewport boundaries
   * MUST account for CSS padding on .chapter-text
   */
  _applyTextCenteringOffset() {
    const settings = window.settingsManager?.settings || {};
    const textWidthPercent = settings.textWidth || 100;
    
    // No centering on mobile - always left-aligned
    const isMobile = window.settingsManager?.isMobile || false;
    if (isMobile) {
      document.documentElement.style.setProperty('--text-center-offset', '0px');
      return;
    }
    
    // No offset needed at 100% width on desktop
    if (textWidthPercent >= 100) {
      document.documentElement.style.setProperty('--text-center-offset', '0px');
      return;
    }
    
    // Calculate the percentage reduction
    const widthReduction = 100 - textWidthPercent;
    
    // Apply half of the reduction as offset percentage
    const offsetPercent = widthReduction / 2;
    
    // Get viewport width to convert percentage to pixels
    const pageViewport = document.querySelector('.page-viewport');
    if (pageViewport) {
      const viewportWidth = pageViewport.clientWidth;
      const offsetPx = (offsetPercent / 100) * viewportWidth;
      
      // Ensure text + offset doesn't exceed viewport width
      const maxSafeOffset = ((100 - textWidthPercent) / 100) * viewportWidth;
      const safeOffset = Math.min(offsetPx, maxSafeOffset);
      
      // Apply to CSS custom property
      document.documentElement.style.setProperty('--text-center-offset', `${safeOffset}px`);
    } else {
      // Fallback: use percentage-based offset
      document.documentElement.style.setProperty('--text-center-offset', `${offsetPercent}%`);
    }
  }

  /**
   * Get text layout dimensions from the page structure
   * Must be called after page structure exists in DOM
   * Uses computed dimensions from the rendered chapter box to stay in sync
   * with responsive CSS (desktop/mobile/fullscreen/safe-area insets).
   */
  _getLayoutDimensions() {
    const pageViewport = document.querySelector('.page-viewport');
    
    if (!pageViewport) {
      console.error('❌ .page-viewport not found in DOM');
      return {
        textWidth: 800,  // Fallback
        pageHeight: 765,
        maxLinesPerPage: 24,
        fontSize: 18,
        lineHeight: 28.8
      };
    }
    
    // Get settings
    const settings = window.settingsManager?.settings || {};
    const fontSize = settings.fontSize || 18;
    const lineHeightMultiplier = settings.lineHeight || 1.6;
    const lineHeight = fontSize * lineHeightMultiplier;
    const textWidthPercent = (settings.textWidth || 100) / 100;
    
    // Detect mobile (used for text-width centering behavior)
    const isMobile = window.settingsManager?.isMobile || false;
    const chapterText = pageViewport.querySelector('.chapter-text');
    const measureEl = chapterText || pageViewport;
    const measureStyles = window.getComputedStyle(measureEl);
    const viewportStyles = window.getComputedStyle(pageViewport);

    const paddingLeft = parseFloat(measureStyles.paddingLeft) || 0;
    const paddingRight = parseFloat(measureStyles.paddingRight) || 0;
    const paddingTop = parseFloat(measureStyles.paddingTop) || 0;
    const paddingBottom = parseFloat(measureStyles.paddingBottom) || 0;
    const computedLineHeight = parseFloat(measureStyles.lineHeight);
    const effectiveLineHeight = Number.isFinite(computedLineHeight) && computedLineHeight > 0
      ? computedLineHeight
      : lineHeight;

    // Width/height available for actual text lines inside the measured element.
    let availableWidth = (measureEl.clientWidth || 0) - paddingLeft - paddingRight;
    let availableHeight = (measureEl.clientHeight || 0) - paddingTop - paddingBottom;

    // Fallbacks for early render states where absolute-positioned chapter box
    // may briefly report zero dimensions.
    if (availableWidth <= 0) {
      availableWidth = pageViewport.clientWidth - paddingLeft - paddingRight;
    }

    if (availableHeight <= 0) {
      const viewportPadTop = parseFloat(viewportStyles.paddingTop) || 0;
      const viewportPadBottom = parseFloat(viewportStyles.paddingBottom) || 0;
      availableHeight = pageViewport.clientHeight - viewportPadTop - viewportPadBottom - paddingTop - paddingBottom;
    }

    if (isMobile) {
      // Clamp to what is truly visible in the dynamic viewport to avoid
      // text extending below rounded corners / browser chrome.
      const viewportHeight = window.visualViewport?.height || window.innerHeight || 0;
      const rect = measureEl.getBoundingClientRect();
      if (viewportHeight > 0 && rect.height > 0) {
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(viewportHeight, rect.bottom);
        const visibleBorderBoxHeight = Math.max(0, visibleBottom - visibleTop);
        const visibleContentHeight = Math.max(0, visibleBorderBoxHeight - paddingTop - paddingBottom);
        if (visibleContentHeight > 0) {
          availableHeight = Math.min(availableHeight, visibleContentHeight);
        }
      }
    }

    availableWidth = Math.max(200, availableWidth);
    // Mobile should use the full available vertical space by default.
    // Any real collision risk is handled by dynamic safety padding + overflow guard.
    const baseSafetyPx = isMobile
      ? 0
      : Math.max(1, effectiveLineHeight * 0.08);
    const dynamicSafetyPx = Math.max(0, Math.min(72, Number(this._layoutSafetyPaddingPx) || 0));
    availableHeight = Math.max(effectiveLineHeight * 5, availableHeight - baseSafetyPx - dynamicSafetyPx);

    // Apply text width setting to the actual available content width.
    let textWidth = availableWidth * textWidthPercent;
    
    // Calculate centering offset (only on desktop, never on mobile)
    let horizontalOffset = 0;
    if (!isMobile && textWidthPercent < 1) {
      // Apply half of the reduction as offset
      const widthReduction = 1 - textWidthPercent;
      horizontalOffset = (widthReduction / 2) * availableWidth;
    }
    
    // Ensure text doesn't exceed available space
    textWidth = Math.min(textWidth, availableWidth - horizontalOffset);
    
    // Ensure minimum readable width
    textWidth = Math.max(200, textWidth);
    
    const linePackingBiasPx = 0;
    const adjustedAvailableHeight = availableHeight + linePackingBiasPx;

    // Calculate max lines per page
    const maxLinesPerPage = Math.floor(adjustedAvailableHeight / effectiveLineHeight);
    const dimensions = {
      textWidth, 
      pageHeight: measureEl.clientHeight || pageViewport.clientHeight, 
      maxLinesPerPage: Math.max(5, maxLinesPerPage), 
      fontSize, 
      lineHeight: effectiveLineHeight
    };

    return dimensions;
  }

  async loadChapter(index, { pageInChapter = 1, preservePage = false, skipMusicRefresh = false } = {}) {
    try {
      if (index < 0 || index >= this.chapters.length) {
        console.error(' Invalid chapter index:', index, '(total chapters:', this.chapters.length, ')');
        return;
      }

      this.currentChapterIndex = index;
      const chapter = this.chapters[index];
      
      if (!chapter) {
        throw new Error(`Chapter ${index} not found in chapters array`);
      }
      
      const layoutToken = ++this._chapterLayoutToken;
      
      // Store chapter shift points for music management
      this.currentChapterShiftPoints = null;

      // Apply page width settings - always use 100% of available space
      const { pageGap } = this._getPageMetrics();
      document.documentElement.style.setProperty('--page-width', '100%');
      document.documentElement.style.setProperty('--page-gap', `${pageGap}px`);
      
      // Apply text centering offset based on text width
      this._applyTextCenteringOffset();

      // First, render an empty page structure to ensure DOM elements exist
      if (!this.chapterPages[index]) {
        this._renderEmptyPageStructure();
      }

      // Check if we already have pages for this chapter
      if (!this.chapterPages[index]) {
        this.chapterPages[index] = this.splitChapterIntoPages(
          chapter.content,
          chapter.title
        );
      }
      
      // Update pages count
      const totalPagesInChapter = this.chapterPages[index].length;
      this.pagesPerChapter[index] = totalPagesInChapter;
      
      // Set page number (clamp to valid range)
      this.currentPageInChapter = preservePage 
        ? Math.min(Math.max(1, pageInChapter), totalPagesInChapter)
        : 1;
      
      // Render current page
      this.renderCurrentPage();

      // Update UI
      document.title = `${this.currentBook.title} - BooksWithMusic`;
      
      // Update progress indicators
      const currentChapterEl = document.getElementById('current-chapter');
      const totalChaptersEl = document.getElementById('total-chapters');
      if (currentChapterEl) currentChapterEl.textContent = index + 1;
      if (totalChaptersEl) totalChaptersEl.textContent = this.chapters.length;

      // Update chapter list
      document.querySelectorAll('.chapter-item').forEach((item, i) => {
        item.classList.toggle('active', i === index);
      });

      // Update navigation buttons
      this._updateNavButtons();

      // Save progress
      await this.saveProgress();
      
      // Analyze chapter sections for intelligent music switching
      await this._analyzeChapterSections(index);

      // Update music for new chapter (only if music manager is ready)
      if (!skipMusicRefresh && this.musicManager && this._musicInitPromise) {
        await this._musicInitPromise;
        this.musicManager.onChapterChange(
          this.currentChapterIndex, 
          this.currentPageInChapter,
          this.currentChapterShiftPoints
        );
      }

      // Update page numbers
      this.currentPage = this.calculateCurrentPageNumber();
      this.totalPages = this.calculateTotalPages();
      this.updatePageIndicator();
    } catch (error) {
      console.error(` Error loading chapter ${index}:`, error);
      console.error('Stack trace:', error.stack);
      this.showToast(`Failed to load chapter: ${error.message}`, 'error');
    }
  }

  /**
   * Render only the current page (not the whole chapter)
   */
  renderCurrentPage() {
    try {
      const contentEl = document.getElementById('reader-content');
      if (!contentEl) {
        console.warn(' #reader-content not found');
        return;
      }
      
      const pages = this.chapterPages[this.currentChapterIndex];
      if (!pages || pages.length === 0) {
        console.warn('No pages found for chapter:', this.currentChapterIndex);
        return;
      }
      
      const pageIndex = this.currentPageInChapter - 1;
      const pageContent = pages[pageIndex] || pages[0];
      
      // Safety check - if pageContent is empty/undefined, show error page
      if (!pageContent || pageContent.trim().length === 0) {
        console.error('Page content is empty!');
        contentEl.innerHTML = `
          <div class="page-container">
            <div class="page-viewport">
              <div class="chapter-text" style="color: red; padding: 50px;">
                <h2>Error: Empty Page Content</h2>
                <p>Chapter ${this.currentChapterIndex + 1}, Page ${this.currentPageInChapter}</p>
              </div>
            </div>
          </div>
        `;
        return;
      }
      
      // Render page
      contentEl.innerHTML = `
        <div class="page-container">
          <div class="page-viewport">
            <div class="chapter-text" data-page="${this.currentPageInChapter}" data-chapter="${this.currentChapterIndex}">
              ${pageContent}
            </div>
          </div>
        </div>
      `;
      
      // Debug: Log page content sample to verify line breaks
      this._logPageContentSample(pageContent);
      
      // Handle internal EPUB links
      contentEl.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          
          // If it's an anchor link (internal page navigation)
          if (href && href.startsWith('#')) {
            // Allow it to work naturally
            return;
          }
          
          // If it's a chapter reference or internal epub link
          if (href && !href.startsWith('http')) {
            e.preventDefault();
            // Try to find matching chapter
            const chapterIndex = this.findChapterByHref(href);
            if (chapterIndex !== -1) {
              this.loadChapter(chapterIndex);
            }
            return;
          }
          
          // Prevent external links from navigating away
          if (href && (href.startsWith('http') || href.startsWith('//'))) {
            e.preventDefault();
          }
        });
      });

      // Update progress indicator
      this.updatePageIndicator();
      this._lastViewportSnapshot = this._getViewportSnapshot();
      this._scheduleMobileOverflowGuard();
    } catch (error) {
      console.error(' Error rendering page:', error);
      console.error('Context:', {
        chapterIndex: this.currentChapterIndex,
        pageInChapter: this.currentPageInChapter,
        totalChapters: this.chapters?.length
      });
      console.error('Stack trace:', error.stack);
      
      // Show error in UI
      const contentEl = document.getElementById('reader-content');
      if (contentEl) {
        contentEl.innerHTML = `
          <div class="page-container">
            <div class="page-viewport">
              <div class="chapter-text" style="color: red; padding: 50px;">
                <h2>Error Rendering Page</h2>
                <p>${this.escapeHtml(error.message)}</p>
                <button onclick="location.reload()">Reload Page</button>
              </div>
            </div>
          </div>
        `;
      }
    }
  }
  
  /**
   * Debug: Log sample of page content to verify line breaks
   */
  _logPageContentSample(pageContent) {
    // Extract first 500 characters
    const sample = pageContent.substring(0, 500);
    
    // Show line breaks visually
    const visualized = sample
      .replace(/<br>/gi, '↵<br>')  // Show <br> tags
      .replace(/\n/g, '⏎')          // Show newlines
      .replace(/\r/g, '⌐');         // Show carriage returns

  }

  async _analyzeChapterSections(chapterIndex) {
    const chapter = this.chapters[chapterIndex];
    if (!chapter) return;
    
    const layoutPages = this.chapterPageData?.[chapterIndex] || [];
    const pageTexts = (this.chapterPages[chapterIndex] || []).map((html, index) => {
      const lines = layoutPages[index]?.lines;
      return Array.isArray(lines)
        ? lines.filter(line => line?.type === 'text').map(line => line.text || '').join(' ')
        : stripNarrativeMarkup(html);
    });
    const totalPages = pageTexts.length;
    const settings = JSON.parse(localStorage.getItem('booksWithMusic-settings') || '{}');
    
    // Get chapter mood from music manager
    const chapterAnalysis = this.musicManager?.getChapterAnalysis(chapterIndex);
    const chapterMood = chapterAnalysis?.primaryMood || 'peaceful';

    // Keep shift density aligned with music settings (same intent as Spotify track count),
    // instead of a fixed max of 5 shifts for every chapter.
    const songsPerChapter = Math.max(1, Math.min(20, Math.floor(Number(settings.songsPerChapter) || 5)));
    const minSongsPerPages = Math.max(1, Math.min(10, Math.floor(Number(settings.minSongsPerPages) || 1)));
    const minTracksForPages = Math.ceil(totalPages / minSongsPerPages);
    const desiredTrackCount = Math.min(20, Math.max(songsPerChapter, minTracksForPages));
    const maxShifts = Math.max(0, desiredTrackCount - 1);
    
    this.currentChapterShiftPoints = this.moodProcessor.analyzeRenderedPages(pageTexts, chapterMood, maxShifts);
    const [openingPage] = this.currentChapterShiftPoints.sections;
    if (chapterIndex === this.currentChapterIndex && openingPage && chapterAnalysis &&
        this.musicManager.getMusicSource?.() === 'acoustic') {
      // Reflow uses the same recent-chapter snapshot as the initial plan.
      const isNewVisit = this.acousticChapterVisit?.chapterIndex !== chapterIndex;
      const previousChapters = this.acousticChapterHistory.filter(entry => entry.chapterIndex !== chapterIndex);
      const recent = isNewVisit
        ? new Map(previousChapters.map(({trackId}, index) => [trackId, index]))
        : this.acousticChapterVisit.recent;
      const [cue] = planAcousticCues(ACOUSTIC_TRACKS, [openingPage], chapterAnalysis,
        this.musicManager.getBookProfile(), recent);
      openingPage.acousticOpeningCueId = cue.id;
      if (isNewVisit) {
        this.acousticChapterVisit = {chapterIndex, recent};
        this.acousticChapterHistory = [...previousChapters, {chapterIndex, trackId:cue.id}].slice(-4);
      }
    }
  }

  _refreshAcousticAfterLayoutChange() {
    const manager = this.musicManager;
    if (manager?.getMusicSource?.() !== 'acoustic' || !manager.getChapterAnalysis(this.currentChapterIndex)) return;
    manager.onChapterChange(this.currentChapterIndex, this.currentPageInChapter, this.currentChapterShiftPoints);
  }

  _updateNavButtons() {
    const prevBtn = document.getElementById('prev-chapter');
    const nextBtn = document.getElementById('next-chapter');
    if (!prevBtn && !nextBtn) return;

    const pagesInChapter = this.pagesPerChapter[this.currentChapterIndex] || 1;
    const isAtStart = this.currentChapterIndex === 0 && this.currentPageInChapter <= 1;
    const isAtEnd =
      this.currentChapterIndex === this.chapters.length - 1 &&
      this.currentPageInChapter >= pagesInChapter;

    if (prevBtn) prevBtn.disabled = isAtStart;
    if (nextBtn) nextBtn.disabled = isAtEnd;
  }

  findChapterByHref(href) {
    // Remove any leading path and get just the filename
    const filename = href.split('/').pop().split('#')[0];
    
    // Try to match against chapter content or find by index
    for (let i = 0; i < this.chapters.length; i++) {
      const chapter = this.chapters[i];
      // Simple matching - could be enhanced based on epub structure
      if (chapter.href && chapter.href.includes(filename)) {
        return i;
      }
      // Match by chapter number in the link
      const match = filename.match(/chapter[-_]?(\d+)/i);
      if (match && parseInt(match[1]) === i + 1) {
        return i;
      }
    }
    return -1;
  }

  getCurrentPageWidth() {
    // Get page width from settings, or use default
    try {
      const settings = JSON.parse(localStorage.getItem('booksWithMusic-settings') || '{}');
      return settings.pageWidth || 800; // Default to 800 if not set
    } catch {
      return 800;
    }
  }

  _getPageMetrics() {
    const desiredWidth = this.getCurrentPageWidth();
    // Clamp to available space so we don't clip the viewport (which causes skipped text)
    const readerContent = document.getElementById('reader-content');
    let maxWidth = 0;
    if (readerContent) {
      const cs = window.getComputedStyle(readerContent);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      maxWidth = Math.max(0, Math.floor(readerContent.clientWidth - padL - padR));
    }
    const pageWidth = maxWidth > 0 ? Math.min(desiredWidth, maxWidth) : desiredWidth;
    const pageHeight = Math.max(200, window.innerHeight - 200);
    const pageGap = this._pageGapPx;
    return { pageWidth, pageHeight, pageGap };
  }

  _getViewportPageStridePx(chapterTextEl) {
    const { pageHeight } = this._getPageMetrics();
    const viewport = chapterTextEl?.closest('.page-viewport') || document.querySelector('.page-viewport');
    const h = viewport ? viewport.clientHeight : 0;
    const base = h > 0 ? h : pageHeight;

    // Quantize stride to a whole number of lines so the bottom line isn't cut in half
    // when font-size/line-height changes.
    const lineHeightPx = this._getLineHeightPx(chapterTextEl);
    if (lineHeightPx > 4 && Number.isFinite(lineHeightPx)) {
      const lines = Math.max(1, Math.floor(base / lineHeightPx));
      return lines * lineHeightPx;
    }

    return base;
  }

  _getLineHeightPx(el) {
    if (!el) return 0;
    const cs = window.getComputedStyle(el);
    const fontSizePx = parseFloat(cs.fontSize) || 16;

    if (!cs.lineHeight || cs.lineHeight === 'normal') {
      return fontSizePx * 1.2;
    }

    const lh = parseFloat(cs.lineHeight);
    if (!Number.isFinite(lh)) return fontSizePx * 1.2;

    // Some browsers can return unitless line-height; treat small values as multiplier.
    if (lh > 0 && lh < 4) {
      return lh * fontSizePx;
    }

    return lh;
  }

  _notifyPageChange(oldPage, newPage) {
    // Check if page-based music switching is enabled in settings
    const settings = JSON.parse(localStorage.getItem('booksWithMusic-settings') || '{}');
    const pageBasedMusicSwitch = settings.pageBasedMusicSwitch !== false; // Default true
    
    if (!pageBasedMusicSwitch) {
      return; // User disabled this feature
    }
    
    // Check if this page is a shift point and normalize transition context.
    // This keeps first-shift logs consistent with chapter opening mood.
    const shiftInfo = this._getNormalizedShiftInfoForPage(newPage);
    
    // Emit page change event that music panel can listen to
    if (this.musicManager) {
      if (typeof this.musicManager.onPageChange === 'function') {
        Promise.resolve(
          this.musicManager.onPageChange(this.currentChapterIndex, newPage)
        ).catch((error) => {
          console.error('❌ Failed to sync music manager page context:', error);
        });
      }

      const event = new CustomEvent('reader:pageChanged', {
        detail: {
          chapterIndex: this.currentChapterIndex,
          oldPage,
          newPage,
          totalPagesInChapter: this.pagesPerChapter[this.currentChapterIndex] || 1,
          shiftInfo, // Information about mood shift at this page
          allShiftPoints: this.currentChapterShiftPoints?.shiftPoints || [],
          direction: newPage > oldPage ? 'forward' : 'backward'
        }
      });
      window.dispatchEvent(event);
    }
  }

  _getNormalizedShiftInfoForPage(pageInChapter) {
    const shiftPoints = Array.isArray(this.currentChapterShiftPoints?.shiftPoints)
      ? this.currentChapterShiftPoints.shiftPoints.slice()
      : [];
    if (shiftPoints.length === 0) {
      return null;
    }

    const sorted = shiftPoints.sort((a, b) => {
      const pageA = Number(a?.pageInChapter ?? a?.page ?? Number.MAX_SAFE_INTEGER);
      const pageB = Number(b?.pageInChapter ?? b?.page ?? Number.MAX_SAFE_INTEGER);
      return pageA - pageB;
    });

    const targetShift = sorted.find((shift) => {
      const shiftPage = Number(shift?.pageInChapter ?? shift?.page ?? NaN);
      return Number.isFinite(shiftPage) && shiftPage === pageInChapter;
    });
    if (!targetShift) {
      return null;
    }

    const chapterMappingMood = this.musicManager?.getMappingForChapter?.(this.currentChapterIndex)?.mood;
    const chapterAnalysisMood = this.musicManager?.getChapterAnalysis?.(this.currentChapterIndex)?.primaryMood;
    let previousMood = chapterMappingMood || chapterAnalysisMood || targetShift.fromMood || targetShift.mood || targetShift.toMood || 'peaceful';

    for (const shift of sorted) {
      const shiftPage = Number(shift?.pageInChapter ?? shift?.page ?? NaN);
      if (!Number.isFinite(shiftPage) || shiftPage >= pageInChapter) {
        break;
      }
      previousMood = shift?.toMood || shift?.mood || shift?.fromMood || previousMood;
    }

    const toMood = targetShift?.toMood || targetShift?.mood || previousMood;

    return {
      ...targetShift,
      page: Number(targetShift?.pageInChapter ?? targetShift?.page ?? pageInChapter),
      pageInChapter: Number(targetShift?.pageInChapter ?? targetShift?.page ?? pageInChapter),
      fromMood: previousMood,
      toMood,
      mood: toMood
    };
  }

  calculateCurrentPageNumber() {
    let pageNumber = 1;
    // Add pages from previous chapters
    for (let i = 0; i < this.currentChapterIndex; i++) {
      pageNumber += (this.pagesPerChapter[i] || 1);
    }
    // Add current page within chapter (subtract 1 because we start counting from 1)
    pageNumber += (this.currentPageInChapter - 1);
    return pageNumber;
  }

  calculateTotalPages() {
    let total = 0;
    for (let i = 0; i < this.chapters.length; i++) {
      total += (this.pagesPerChapter[i] || this.getEstimatedPagesForChapter(i));
    }
    return total;
  }

  /**
   * Get estimated page count from mood analysis or calculate from word count
   * This uses the same 300 words/page calculation as mood-processor.js
   */
  getEstimatedPagesForChapter(chapterIndex) {
    // Try to get from mood analysis first
    const analysis = this.musicManager?.getChapterAnalysis(chapterIndex);
    if (analysis?.estimatedPages) {
      return analysis.estimatedPages;
    }
    
    // Fallback: calculate from chapter content
    const chapter = this.chapters[chapterIndex];
    if (chapter?.content) {
      const wordCount = chapter.content.split(/\s+/).length;
      return Math.max(1, Math.ceil(wordCount / 300));
    }
    
    return 1; // Final fallback
  }

  calculateTotalBookPages() {
    return this.chapters.reduce((total, _chapter, index) => {
      return total + (this.pagesPerChapter[index] || this.getEstimatedPagesForChapter(index));
    }, 0);
  }

  /**
   * Calculate current page number in the entire book (cumulative across chapters)
   */
  calculateCurrentBookPage() {
    let currentBookPage = 0;
    // Add pages from all previous chapters
    for (let i = 0; i < this.currentChapterIndex; i++) {
      currentBookPage += (this.pagesPerChapter[i] || this.getEstimatedPagesForChapter(i));
    }
    // Add current page in current chapter
    currentBookPage += this.currentPageInChapter;
    return currentBookPage;
  }

  /**
   * Jump to a specific page in the book (absolute page number across all chapters)
   */
  jumpToBookPage(targetBookPage) {
    let cumulativePages = 0;
    let targetChapter = 0;
    let targetPageInChapter = 1;

    // Find which chapter and page within that chapter
    for (let i = 0; i < this.chapters.length; i++) {
      const chapterPageCount = this.pagesPerChapter[i] || this.getEstimatedPagesForChapter(i);
      if (cumulativePages + chapterPageCount >= targetBookPage) {
        targetChapter = i;
        targetPageInChapter = targetBookPage - cumulativePages;
        break;
      }
      cumulativePages += chapterPageCount;
    }

    // Navigate to that location
    if (targetChapter !== this.currentChapterIndex) {
      this.loadChapter(targetChapter, { pageInChapter: targetPageInChapter });
    } else {
      this.goToPage(targetPageInChapter);
    }
  }

  /**
   * Jump to a specific percentage in the book
   */
  jumpToBookProgress(percentString) {
    const percent = parseFloat(percentString);
    if (isNaN(percent) || percent < 0 || percent > 100) {
      this.showToast('Invalid progress value. Please enter 0-100.', 'error');
      return;
    }

    const totalPages = this.calculateTotalBookPages();
    const targetPage = Math.max(1, Math.ceil((percent / 100) * totalPages));
    this.jumpToBookPage(targetPage);
    this.showToast(`Jumped to ${percent}% (page ${targetPage}/${totalPages})`);
  }

  isTapInChapterText(x, y) {
    const tapTarget = document.elementFromPoint(x, y);
    const chapterText = tapTarget?.closest('.chapter-text');
    if (!chapterText) {
      return false;
    }
    const rect = chapterText.getBoundingClientRect();
    const styles = window.getComputedStyle(chapterText);
    const paddingTop = parseFloat(styles.paddingTop) || 0;
    const paddingRight = parseFloat(styles.paddingRight) || 0;
    const paddingBottom = parseFloat(styles.paddingBottom) || 0;
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;
    const innerRect = {
      left: rect.left + paddingLeft,
      right: rect.right - paddingRight,
      top: rect.top + paddingTop,
      bottom: rect.bottom - paddingBottom
    };
    return x >= innerRect.left && x <= innerRect.right && y >= innerRect.top && y <= innerRect.bottom;
  }

  updatePageIndicator() {
    const pageContainer = document.querySelector('.page-container');
    if (!pageContainer) return;
    
    let indicator = pageContainer.querySelector('.page-indicator');
    if (!indicator) {
      indicator = document.createElement('div');
      indicator.className = 'page-indicator';
      pageContainer.appendChild(indicator);
    }
    
    // Check if we're in fullscreen - if so, keep indicator hidden
    const isFullscreen = document.fullscreenElement || 
                        document.webkitFullscreenElement || 
                        document.mozFullScreenElement || 
                        document.msFullscreenElement;
    
    if (isFullscreen && indicator.style.display !== 'none') {
      indicator.style.display = 'none';
    }
    
    // Prefer live settings manager state; fallback to localStorage for safety.
    const settings = this._getPageIndicatorSettings();
    const showBookPageCount = settings.showBookPageCount ?? false;
    const showBookProgress = settings.showBookProgress ?? false;
    const showChapterPageCount = settings.showChapterPageCount ?? true;
    const showChapterCount = settings.showChapterCount ?? true;

    const lines = [];
    const totalChapters = this.chapters.length || 1;
    const chapterPages = this.pagesPerChapter[this.currentChapterIndex] || 1;

    // Book-level calculations now enabled
    const totalBookPages = this.calculateTotalBookPages();
    const currentBookPage = this.calculateCurrentBookPage();
    const progressPercent = totalBookPages > 0 ? (currentBookPage / totalBookPages) * 100 : 0;

    if (showBookPageCount) {
      lines.push(`<span class="book-page-display clickable-indicator" data-current="${currentBookPage}" data-total="${totalBookPages}" title="Click to jump to a specific page">Book Page: ${currentBookPage} / ${totalBookPages}</span>`);
    }

    if (showBookProgress) {
      // Make progress clickable/editable
      lines.push(`<span class="progress-display clickable-indicator" data-progress="${progressPercent.toFixed(1)}" title="Click to jump to a specific progress %">Progress: ${progressPercent.toFixed(1)}%</span>`);
    }

    if (showChapterPageCount) {
      lines.push(`Chapter Page: ${this.currentPageInChapter} / ${chapterPages}`);
    }

    if (showChapterCount) {
      lines.push(`Chapter: ${this.currentChapterIndex + 1} / ${totalChapters}`);
    }

    // If user disabled all page-counter rows, hide indicator entirely.
    if (lines.length === 0) {
      indicator.innerHTML = '';
      if (!isFullscreen) {
        indicator.style.display = 'none';
      }
      return;
    }

    indicator.innerHTML = lines.map((line) => `<span class="indicator-line">${line}</span>`).join('');
    indicator.style.display = isFullscreen ? 'none' : '';
  }

  _getPageIndicatorSettings() {
    try {
      if (window.settingsManager?.getSettings) {
        return window.settingsManager.getSettings() || {};
      }
      return JSON.parse(localStorage.getItem('booksWithMusic-settings') || '{}');
    } catch {
      return {};
    }
  }

  async saveProgress() {
    try {
      if (!this.currentBook) {
        console.error('❌ saveProgress: No currentBook available');
        return;
      }

      const progress = this.totalPages > 0 ? (this.currentPage / this.totalPages) * 100 : 0;
      
      const progressData = {
        currentChapter: this.currentChapterIndex,
        currentPageInChapter: this.currentPageInChapter,
        progress: progress
      };
      
      // Save to IndexedDB (always, for offline support and local caching)
      try {
        await this.db.updateBook(this.currentBook.id, progressData);
      } catch (dbError) {
        console.error('❌ Failed to save progress to IndexedDB:', dbError);
        console.error('   Book ID:', this.currentBook.id);
        console.error('   Progress data:', progressData);
      }
      
      // Save to Firestore if user is signed in (for cross-device sync)
      const userId = auth.currentUser?.uid;
      if (userId) {
        try {
          await saveBookProgress(userId, this.currentBook.id, progressData);
        } catch (firestoreError) {
          console.error('❌ Failed to save progress to Firestore:', firestoreError);
          console.error('   User ID:', userId);
          console.error('   Book ID:', this.currentBook.id);
        }
      }

    } catch (error) {
      console.error('❌ Critical error in saveProgress:', error);
      console.error('   Book:', this.currentBook);
      console.error('   Current chapter:', this.currentChapterIndex);
      console.error('   Current page:', this.currentPageInChapter);
      console.error('   Stack trace:', error.stack);
    }
  }

  async scrollPage(direction) {
    // Use page-based navigation instead of scroll
    if (direction === 'down') {
      await this.goToNextPage();
    } else {
      await this.goToPreviousPage();
    }
  }

  /**
   * Flip to a specific page within the current chapter with animation
   */
  async _flipToPage(targetPage, direction = 'next') {
    const pages = this.chapterPages[this.currentChapterIndex];
    if (!pages || targetPage < 1 || targetPage > pages.length) return;
    
    const oldPage = this.currentPageInChapter;
    
    const chapterText = document.querySelector('.chapter-text');
    if (!chapterText) {
      return;
    }
    
    // Get container
    const pageViewport = chapterText.parentElement;
    
    // Hide scrollbar during flip animation
    pageViewport.classList.add('flipping');
    
    // Create new page element that will flip in
    const newPageDiv = document.createElement('div');
    newPageDiv.className = 'chapter-text';
    newPageDiv.setAttribute('data-page', targetPage);
    newPageDiv.setAttribute('data-chapter', this.currentChapterIndex);
    
    // Set the new page content
    const pageIndex = targetPage - 1;
    const pageContent = pages[pageIndex] || pages[0];
    newPageDiv.innerHTML = pageContent;
    
    // CRITICAL: Add to DOM with pre-render class to let browser calculate text layout invisibly
    newPageDiv.classList.add('pre-render');
    pageViewport.appendChild(newPageDiv);
    
    // Force reflow to calculate all text layouts
    void newPageDiv.offsetHeight;
    
    // Remove pre-render class and add animation
    newPageDiv.classList.remove('pre-render');
    const animClass = direction === 'next' ? 'flipping-next' : 'flipping-prev';
    newPageDiv.classList.add(animClass);
    
    // Update page number immediately
    this.currentPageInChapter = targetPage;
    this.currentPage = this.calculateCurrentPageNumber();
    this.totalPages = this.calculateTotalPages();
    this.updatePageIndicator();
    this._updateNavButtons();
    
    // Notify music manager about page change
    this._notifyPageChange(oldPage, targetPage);
    
    // Save progress (debounced)
    window.clearTimeout(this._progressSaveTimer);
    this._progressSaveTimer = window.setTimeout(() => {
      this.saveProgress().catch((error) => {
        console.error('❌ Debounced progress save failed:', error);
      });
    }, 400);
    
    // Wait for animation to complete (700ms)
    await new Promise(resolve => setTimeout(resolve, 700));
    
    // Remove old page and animation class
    if (chapterText && chapterText.parentElement) {
      chapterText.remove();
    }
    newPageDiv.classList.remove(animClass);
    
    // Restore scrollbar
    pageViewport.classList.remove('flipping');
     // Clean up any duplicate chapter-text elements
    const allChapterTexts = pageViewport.querySelectorAll('.chapter-text');
    if (allChapterTexts.length > 1) {
      allChapterTexts.forEach((element, index) => {
        if (index < allChapterTexts.length - 1) {
          element.remove();
        }
      });
    }
  }

  async goToNextPage() {
    try {
      const currentPagesInChapter = this.pagesPerChapter[this.currentChapterIndex] || 1;
      
      // If at end of chapter, go to next chapter
      if (this.currentPageInChapter >= currentPagesInChapter) {
        await this.goToNextChapter();
        return;
      }
      
      // Pre-fetch next chapter's music when approaching end of current chapter
      // (last 3 pages of chapter)
      if (this.musicManager && 
          this.musicManager.preFetchNextChapter && 
          this.currentPageInChapter >= currentPagesInChapter - 3) {
        this.musicManager.preFetchNextChapter(this.currentChapterIndex);
      }
      
      await this._flipToPage(this.currentPageInChapter + 1, 'next');
    } catch (error) {
      console.error(' Error navigating to next page:', error);
      console.error('Stack trace:', error.stack);
      this.showToast('Failed to navigate to next page', 'error');
    }
  }

  async goToPreviousPage() {
    try {
      // If at start of chapter, go to previous chapter
      if (this.currentPageInChapter <= 1) {
        await this.goToPreviousChapter();
        return;
      }
      
      await this._flipToPage(this.currentPageInChapter - 1, 'prev');
    } catch (error) {
      console.error(' Error navigating to previous page:', error);
      console.error('Stack trace:', error.stack);
      this.showToast('Failed to navigate to previous page', 'error');
    }
  }

  async goToNextChapter() {
    try {
      if (this.currentChapterIndex >= this.chapters.length - 1) return;
      
      this.currentPageInChapter = 1;
      await this.loadChapter(this.currentChapterIndex + 1, { pageInChapter: 1, preservePage: false });
    } catch (error) {
      console.error(' Error navigating to next chapter:', error);
      console.error('Stack trace:', error.stack);
      this.showToast('Failed to load next chapter', 'error');
    }
  }

  async goToPreviousChapter() {
    try {
      if (this.currentChapterIndex <= 0) return;
      
      const prevChapterIndex = this.currentChapterIndex - 1;
      // Jump to the end of the previous chapter; page is clamped after pagination.
      await this.loadChapter(prevChapterIndex, { pageInChapter: Number.MAX_SAFE_INTEGER, preservePage: true });
    } catch (error) {
      console.error(' Error navigating to previous chapter:', error);
      console.error('Stack trace:', error.stack);
      this.showToast('Failed to load previous chapter', 'error');
    }
  }

  // UI Control Methods

  toggleFullscreen() {
    try {
      // Check if iOS (which doesn't support Fullscreen API)
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      
      if (isIOS) {
        // iOS doesn't support Fullscreen API - silently ignore
        // Users can add to home screen for fullscreen experience
        return;
      }
      
      if (!document.fullscreenElement) {
        // Enter fullscreen
        document.documentElement.requestFullscreen().catch(err => {
          console.warn('Could not enter fullscreen:', err);
          this.showToast('Fullscreen not supported', 'error');
        });
      } else {
        // Exit fullscreen
        document.exitFullscreen().catch(err => {
          console.warn('Could not exit fullscreen:', err);
        });
      }
    } catch (error) {
      console.error(' Error toggling fullscreen:', error);
      this.showToast('Fullscreen failed', 'error');
    }
  }

  toggleControlsVisibility() {
    // Toggle visibility of all reader controls (for mobile tap-to-hide)
    const controls = document.querySelector('.reader-controls');
    const pageIndicator = document.querySelector('.page-indicator');
    
    if (!controls) return;
    
    // Use CSS class to toggle visibility
    const isHidden = controls.classList.contains('mobile-controls-hidden');
    
    if (isHidden) {
      // Show controls
      controls.classList.remove('mobile-controls-hidden');
      if (pageIndicator) {
        pageIndicator.classList.remove('mobile-controls-hidden');
      }
    } else {
      // Hide controls
      controls.classList.add('mobile-controls-hidden');
      if (pageIndicator) {
        pageIndicator.classList.add('mobile-controls-hidden');
      }
    }
  }

  /**
   * Escape HTML entities to prevent XSS
   */
  escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Show toast notification
   */
  showToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container') || this.createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after duration
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }

  /**
   * Create toast container if it doesn't exist
   */
  createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  }
}
