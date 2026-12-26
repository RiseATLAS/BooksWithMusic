/** Stores books, analyses, and reading positions in IndexedDB for offline use. */
export class DatabaseManager {
  constructor() {
    this.db = null;
    this.DB_NAME = 'BooksWithMusicDB';
    this.DB_VERSION = 2;
  }

  async initialize() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        if (!db.objectStoreNames.contains('books')) {
          const booksStore = db.createObjectStore('books', { keyPath: 'id' });
          booksStore.createIndex('by-date', 'addedDate');
        }

        if (!db.objectStoreNames.contains('tracks')) {
          const tracksStore = db.createObjectStore('tracks', { keyPath: 'id' });
          tracksStore.createIndex('by-source', 'source');
        }

        if (!db.objectStoreNames.contains('mappings')) {
          const mappingsStore = db.createObjectStore('mappings', { keyPath: 'chapterId' });
          mappingsStore.createIndex('by-book', 'bookId');
        }

        if (!db.objectStoreNames.contains('analyses')) {
          const analysesStore = db.createObjectStore('analyses', { keyPath: 'bookId' });
          analysesStore.createIndex('by-date', 'analyzedAt');
        }

        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings');
        }
      };
    });
  }

  async addBook(book) {
    return this._performTransaction('books', 'readwrite', (store) => store.put(book));
  }

  async saveBook(book) {
    book.id = book.id || Date.now();
    await this._performTransaction('books', 'readwrite', store => {
      const request = store.get(book.id);
      request.onsuccess = () => {
        const latest = request.result;
        if (latest?.positionUpdatedAt > (book.positionUpdatedAt || 0)) {
          const { currentChapter, currentPageInChapter, readingAnchor, positionUpdatedAt, progress } = latest;
          store.put({ ...book, currentChapter, currentPageInChapter, readingAnchor, positionUpdatedAt, progress });
        } else {
          store.put(book);
        }
      };
    });
    return book.id;
  }

  async getBook(id) {
    return this._applyPendingPosition(await this._performTransaction('books', 'readonly', store => store.get(id)));
  }

  async getAllBooks() {
    const books = await this._performTransaction('books', 'readonly', store => store.getAll());
    return books.map(book => this._applyPendingPosition(book));
  }

  async deleteBook(id) {
    await this._performTransaction('books', 'readwrite', store => store.delete(id));
    localStorage.removeItem('booksWithMusic-position:' + id);
  }

  _applyPendingPosition(book) {
    if (!book) return book;
    try {
      const pending = JSON.parse(localStorage.getItem('booksWithMusic-position:' + book.id));
      if (pending && pending.positionUpdatedAt >= (book.positionUpdatedAt || 0)) {
        return { ...book, ...pending };
      }
    } catch {
      // The IndexedDB copy still works when a journal entry is unavailable.
    }
    return book;
  }

  async saveReadingPosition(id, position) {
    const key = 'booksWithMusic-position:' + id;
    const serialized = JSON.stringify(position);
    try {
      localStorage.setItem(key, serialized);
    } catch {
      // Local storage can be full or unavailable. Still commit to IndexedDB.
    }
    await this.updateBook(id, position);
    if (localStorage.getItem(key) === serialized) localStorage.removeItem(key);
  }

  async updateBook(id, updates) {
    await this._performTransaction('books', 'readwrite', store => {
      const request = store.get(id);
      request.onsuccess = () => {
        const book = request.result;
        if (book && (!updates.positionUpdatedAt || updates.positionUpdatedAt >= (book.positionUpdatedAt || 0))) {
          store.put({ ...book, ...updates });
        }
      };
    });
  }

  async addTrack(track) {
    return this._performTransaction('tracks', 'readwrite', (store) => store.put(track));
  }

  async getTrack(id) {
    return this._performTransaction('tracks', 'readonly', (store) => store.get(id));
  }

  async getAllTracks() {
    return this._performTransaction('tracks', 'readonly', (store) => store.getAll());
  }

  async addMapping(mapping) {
    return this._performTransaction('mappings', 'readwrite', (store) => store.put(mapping));
  }

  async getMappingsByBook(bookId) {
    return this._performTransaction('mappings', 'readonly', (store) => {
      const index = store.index('by-book');
      return index.getAll(bookId);
    });
  }

  async saveSetting(key, value) {
    return this._performTransaction('settings', 'readwrite', (store) => store.put(value, key));
  }

  async getSetting(key) {
    return this._performTransaction('settings', 'readonly', (store) => store.get(key));
  }

  async getSettings() {
    const settings = await this.getSetting('reader');
    return settings || this._getDefaultSettings();
  }

  _getDefaultSettings() {
    return {
      theme: 'light',
      fontFamily: 'serif',
      fontSize: 18,
      lineHeight: 1.6,
      contentWidth: 700,
      pageMusicSwitch: false,
      crossfadeDuration: 4,
    };
  }

  // Analysis methods
  async saveAnalysis(bookId, analysis) {
    const data = {
      bookId,
      ...analysis,
      analyzedAt: new Date().toISOString()
    };
    return this._performTransaction('analyses', 'readwrite', (store) => store.put(data));
  }

  async getAnalysis(bookId) {
    return this._performTransaction('analyses', 'readonly', (store) => store.get(bookId));
  }

  async deleteAnalysis(bookId) {
    return this._performTransaction('analyses', 'readwrite', (store) => store.delete(bookId));
  }

  _performTransaction(storeName, mode, callback) {
    return new Promise((resolve, reject) => {
      if (!this.db) {
        reject(new Error('Database not initialized'));
        return;
      }
      
      try {
        const transaction = this.db.transaction(storeName, mode);
        const store = transaction.objectStore(storeName);
        const request = callback(store);

        transaction.oncomplete = () => resolve(request?.result);
        transaction.onabort = () => reject(transaction.error || new Error('IndexedDB transaction aborted'));
      } catch (error) {
        reject(error);
      }
    });
  }
}
