# BooksWithMusic

An EPUB reader with an original built-in acoustic soundtrack. The reader matches cues to the setting, action, and mood of each chapter and can follow scene changes as you turn pages.

[Open BooksWithMusic](https://riseatlas.github.io/BooksWithMusic/)

## Read a book

1. Sign in with Google and import a DRM-free EPUB.
2. Open the book from your library. Use the chapter sidebar, arrow keys, or swipe gestures to navigate.
3. Adjust font size, line spacing, and text width in Reader Settings. Enable the book-level page counter or progress indicator if you want to jump to a specific page or percentage.
4. Open the music panel and press Play. Music Settings lets you disable the soundtrack, start it on reader interaction, control scene switching, adjust crossfade, and show cue details.

After an online visit has finished caching the app, you can reopen books already downloaded to that browser and play cues cached by earlier playback. Google sign-in, new imports, and cloud sync require a connection. Local reading positions are saved independently of cloud sync.

## Soundtrack

The [catalog](js/core/acoustic-catalog.js) describes each original cue's musical and narrative characteristics. See the [sample credits](public/audio/medieval-acoustic/SOURCES.md) for instrument sources and licenses.

## Development

The app serves static HTML, CSS, and JavaScript. Run `python dev-server.py` from the repository root and open `http://localhost:8000/`. To run the tests, use `npm test`.

For your own Firebase project, enable Google authentication and Firestore, deploy rules for your users' data, and configure the web app in `js/config/firebase-config.js`. The hosted version uses GitHub Pages.

Run `node generate-version.js` before publishing changes to the reader or its cached assets. If you add a module loaded at startup, add it to the precache list in `service-worker.js` so both the library and reader can start offline.
