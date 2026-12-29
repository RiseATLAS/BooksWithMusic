import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

// Exercise the real ReaderUI methods without starting Firebase or a book library.
const source = (await readFile(new URL('../js/ui/reader.js', import.meta.url), 'utf8'))
  .replace(/^import .*;\s*$/gm, '')
  .replace('export class ReaderUI', 'class ReaderUI');

function fixture({ width = 390, layoutHeight = 844, visibleHeight = 754, coarse = true } = {}) {
  const reader = { style: { height: '' } };
  const visualViewport = { height: visibleHeight, scale: 1 };
  const callbacks = [];
  const window = {
    innerWidth: width,
    innerHeight: layoutHeight,
    visualViewport,
    matchMedia: () => ({ matches: coarse }),
    clearTimeout: () => {},
    setTimeout: (fn) => { callbacks.push(fn); return callbacks.length; },
  };
  const document = {
    getElementById: (id) => id === 'reader-view' ? reader : null,
    querySelector: () => ({
      clientWidth: window.innerWidth,
      get clientHeight() { return parseInt(reader.style.height) || layoutHeight; },
    }),
  };
  const ReaderUI = vm.runInNewContext(source + '\nReaderUI;', { window, document });
  const ui = Object.create(ReaderUI.prototype);
  let reflows = 0;
  Object.assign(ui, {
    currentChapterIndex: 0,
    chapters: ['chapter'],
    _isInitializing: false,
    _fullscreenReflowTimer: null,
    _viewportResizeTimer: null,
    _repaginateCurrentChapterPreservePosition: async () => { reflows++; },
  });
  return { ui, reader, window, callbacks, get reflows() { return reflows; } };
}

test('mobile reader fits the visible viewport before pagination is measured', () => {
  const f = fixture();
  f.ui._syncVisibleReaderHeight();
  assert.equal(f.reader.style.height, '754px');
  assert.equal(f.ui._getViewportSnapshot().height, 754);
});

test('address bar resizing changes the reader height and triggers repagination', async () => {
  const f = fixture();
  f.ui._syncVisibleReaderHeight();
  f.ui._lastViewportSnapshot = f.ui._getViewportSnapshot();
  f.window.visualViewport.height = 714.9;
  f.ui._handleViewportResize();
  assert.equal(f.reader.style.height, '714px');
  assert.equal(f.ui._lastViewportSnapshot.height, 714);
  assert.equal(f.callbacks.length, 1);
  await f.callbacks[0]();
  f.window.visualViewport.height = 844;
  f.ui._handleViewportResize();
  assert.equal(f.reader.style.height, '844px');
  assert.equal(f.callbacks.length, 2);
  await f.callbacks[1]();
  assert.equal(f.reflows, 2);
});

test('mobile sizing also works while the book is initializing and in landscape', () => {
  const f = fixture({ width: 844, layoutHeight: 390, visibleHeight: 300 });
  f.ui._isInitializing = true;
  f.ui._handleViewportResize();
  assert.equal(f.reader.style.height, '300px');
  assert.equal(f.callbacks.length, 0);
});

test('desktop, pinch zoom and missing visualViewport retain CSS sizing', () => {
  const f = fixture();
  f.ui._syncVisibleReaderHeight();
  f.window.visualViewport.scale = 1.5;
  f.ui._syncVisibleReaderHeight();
  assert.equal(f.reader.style.height, '');
  f.window.visualViewport.scale = 1;
  f.ui._syncVisibleReaderHeight();
  f.window.visualViewport = undefined;
  f.ui._syncVisibleReaderHeight();
  assert.equal(f.reader.style.height, '');
  const d = fixture({ width: 1280, layoutHeight: 800, visibleHeight: 700, coarse: false });
  d.ui._syncVisibleReaderHeight();
  assert.equal(d.reader.style.height, '');
});

test('reader CSS allows dynamic viewport height to shrink below 100vh', async () => {
  const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
  const rule = css.match(/^#reader-view\s*\{([^}]+)\}/m)?.[1];
  const body = css.match(/^body\.reader-page\s*\{([^}]+)\}/m)?.[1];
  assert.match(rule, /height:\s*100dvh;/);
  assert.match(rule, /min-height:\s*0;/);
  assert.doesNotMatch(rule, /min-height:\s*100vh;/);
  assert.match(body, /min-height:\s*0;/);
});
