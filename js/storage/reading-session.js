// The selected book must survive the lifetime of a tab. Its text and position
// remain in IndexedDB; the pointer contains only a cached book's ID.
export const LAST_BOOK_KEY = 'booksWithMusic-lastBookId';
export const TAB_BOOK_KEY = 'currentBookId';
export const LIBRARY_URL = './?library=1';
export const READER_URL = './reader.html';

function storageRead(kind, key) {
    try { return globalThis[kind]?.getItem(key) || null; }
    catch { return null; }
}

function storageWrite(kind, key, value) {
    try { globalThis[kind]?.setItem(key, value); }
    catch { /* IndexedDB's last saved reading position is the fallback. */ }
}

export function rememberBook(bookId) {
    storageWrite('sessionStorage', TAB_BOOK_KEY, bookId);
    storageWrite('localStorage', LAST_BOOK_KEY, bookId);
}

export function isExplicitLibrary(search) {
    return new URLSearchParams(search).get('library') === '1';
}

function isReadable(book) {
    return book && Array.isArray(book.chapters) && book.chapters.length > 0;
}

function readTimestamp(book) {
    const parsed = Date.parse(book.lastOpened);
    return Math.max(Number(book.positionUpdatedAt ?? book.progress?.positionUpdatedAt) || 0,
        Number.isFinite(parsed) ? parsed : 0);
}

export async function resolveResumeBook(db, { preferTab = false } = {}) {
    const tabId = storageRead('sessionStorage', TAB_BOOK_KEY);
    const savedId = storageRead('localStorage', LAST_BOOK_KEY);
    const ids = preferTab ? [tabId, savedId] : [savedId, tabId];
    for (const id of new Set(ids.filter(Boolean))) {
        const book = await db.getBook(id);
        if (isReadable(book)) return book;
    }

    // Migration for people who read before the persistent pointer existed.
    // Never choose a merely imported, unread book or a deleted/unavailable one.
    const books = await db.getAllBooks();
    return books.filter(book => isReadable(book) && readTimestamp(book) > 0)
        .sort((a, b) => readTimestamp(b) - readTimestamp(a))[0] || null;
}
