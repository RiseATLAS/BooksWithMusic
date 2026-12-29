import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const source = (await readFile(new URL('../js/ui/reader.js', import.meta.url), 'utf8'))
  .replace(/^import .*;\s*$/gm, '')
  .replace('export class ReaderUI', 'class ReaderUI');

function element() {
  const classes = new Set();
  return {
    className: '', attrs: {}, innerHTML: '', children: [],
    parentElement: null, isConnected: true, offsetHeight: 600,
    setAttribute(key, value) { this.attrs[key] = String(value); },
    classList: {
      add: name => classes.add(name),
      remove: name => classes.delete(name),
      contains: name => classes.has(name),
    },
    appendChild(el) { this.children.push(el); el.parentElement = this; },
    querySelectorAll: () => [],
    remove() {
      if (!this.parentElement) return;
      const children = this.parentElement.children;
      children.splice(children.indexOf(this), 1);
      this.parentElement = null;
    }
  };
}

function fixture({ chapter = 0, page = 2, uncached = false } = {}) {
  const viewport = element();
  const old = element();
  old.className = 'chapter-text';
  old.innerHTML = '<p>Outgoing page</p>';
  old.setAttribute('data-chapter', chapter);
  old.setAttribute('data-page', page);
  viewport.appendChild(old);
  const timers = [];
  const chapterElements = Array.from({length: 2}, () => ({
    classList: { toggle: (_, active) => {} },
  }));
  const document = {
    querySelector: selector => selector === '.page-viewport > .chapter-text' ? viewport.children[0] : null,
    querySelectorAll: selector => selector === '.chapter-item' ? chapterElements : [],
    createElement: element,
    getElementById: () => null,
    documentElement: { style: { setProperty() {} } },
  };
  const ReaderUI = vm.runInNewContext(source + '\nReaderUI;', {
    document, console,
    setTimeout: (callback, duration) => timers.push({callback, duration}),
  });
  const ui = Object.create(ReaderUI.prototype);
  const pageContents = [
    ['<p>Chapter one first</p>', '<p>Chapter one last</p>'],
    ['<p>Chapter two first</p>', '<p>Chapter two middle</p>', '<p>Chapter two last</p>'],
  ];
  const pageData = pageContents.map((pages) => pages.map((_, i) => ({
    lines: [{type: 'text', blockIndex: i, sourceOffset: 0}],
  })));
  const calls = { saves: [], pageEvents: [], chapterEvents: [], staticRenders: 0, emptyRenders: 0, overflowChecks: 0, layouts: [] };
  Object.assign(ui, {
    currentBook: {title: 'Synthetic test book'},
    chapters: [{content: 'one'}, {content: 'two'}],
    currentChapterIndex: chapter,
    currentPageInChapter: page,
    chapterPages: {0: pageContents[0], 1: pageContents[1]},
    chapterPageData: {0: pageData[0], 1: pageData[1]},
    pagesPerChapter: {0: 2, 1: 3},
    _chapterLayoutToken: 0,
    _isFlipping: false,
    _pageFlipPromise: null,
    _getPageMetrics: () => ({pageGap: 48}),
    _getViewportSnapshot: () => ({width: 390, height: 750}),
    _scheduleMobileOverflowGuard: () => calls.overflowChecks++,
    _renderEmptyPageStructure: () => calls.emptyRenders++,
    renderCurrentPage: () => calls.staticRenders++,
    splitChapterIntoPages: function() {
      const target = this.currentChapterIndex;
      calls.layouts.push({target, oldPageStillVisible: viewport.children.includes(old)});
      this.chapterPageData[target] = pageData[target];
      return pageContents[target];
    },
    _updateNavButtons() {},
    updatePageIndicator() {},
    saveProgress: function() {
      calls.saves.push([this.currentChapterIndex, this.currentPageInChapter]);
      return Promise.resolve();
    },
    _notifyPageChange: function(oldPage, newPage) {
      calls.pageEvents.push([this.currentChapterIndex, oldPage, newPage]);
    },
    _analyzeChapterSections: async function(index) { this.currentChapterShiftPoints = {index}; },
    musicManager: {onChapterChange: (...args) => calls.chapterEvents.push(args.slice(0, 2))},
    _musicInitPromise: Promise.resolve(),
    showToast: (message) => assert.fail(message),
  });
  if (uncached) {
    const target = chapter === 0 ? 1 : 0;
    delete ui.chapterPages[target];
    delete ui.chapterPageData[target];
  }
  return { ui, viewport, old, timers, calls };
}

async function finishFlip(f, navigation) {
  assert.equal(f.timers.length, 1);
  assert.equal(f.timers[0].duration, 700);
  f.timers[0].callback();
  await navigation;
  assert.equal(f.viewport.children.length, 1);
  assert.equal(f.old.parentElement, null);
  assert.equal(f.ui._isFlipping, false);
  assert.equal(f.viewport.classList.contains('flipping'), false);
  assert.equal(f.viewport.children[0].classList.contains('flipping-next'), false);
  assert.equal(f.viewport.children[0].classList.contains('flipping-prev'), false);
}

test('next at an uncached chapter boundary keeps the outgoing page and flips in page one', async () => {
  const f = fixture({uncached: true});
  const navigation = f.ui.goToNextPage();
  assert.equal(f.viewport.children.length, 2);
  assert.equal(f.viewport.children[0], f.old);
  assert.deepEqual(f.calls.layouts, [{target: 1, oldPageStillVisible: true}]);
  assert.equal(f.calls.emptyRenders, 0);
  const incoming = f.viewport.children[1];
  assert.equal(incoming.attrs['data-chapter'], '1');
  assert.equal(incoming.attrs['data-page'], '1');
  assert.equal(incoming.innerHTML, '<p>Chapter two first</p>');
  assert.equal(incoming.classList.contains('flipping-next'), true);
  assert.equal(f.viewport.classList.contains('flipping'), true);
  assert.deepEqual(f.calls.saves, [[1,1]]);
  await f.ui.goToNextPage();  // rapid second input may not skip a page or overlap flips
  assert.equal(f.ui.currentPageInChapter, 1);
  assert.equal(f.viewport.children.length, 2);
  await finishFlip(f, navigation);
  assert.deepEqual(f.calls.chapterEvents, [[1,1]]);
  assert.deepEqual(f.calls.pageEvents, []);
  assert.equal(f.calls.staticRenders, 0);
  assert.equal(f.calls.overflowChecks, 1);
});

test('previous at a chapter boundary flips to the final page after pagination', async () => {
  const f = fixture({chapter: 1, page: 1, uncached: true});
  const navigation = f.ui.goToPreviousPage();
  const incoming = f.viewport.children[1];
  assert.equal(incoming.attrs['data-chapter'], '0');
  assert.equal(incoming.attrs['data-page'], '2');
  assert.equal(incoming.innerHTML, '<p>Chapter one last</p>');
  assert.equal(incoming.classList.contains('flipping-prev'), true);
  assert.equal(f.ui.currentPageInChapter, 2);
  await finishFlip(f, navigation);
  assert.deepEqual(f.calls.saves, [[0,2]]);
  assert.deepEqual(f.calls.chapterEvents, [[0,2]]);
});

test('ordinary next and previous page turns use the same animation and page-event path', async () => {
  for (const [page, direction, target] of [[1, 'next', 2], [2, 'prev', 1]]) {
    const f = fixture({page});
    const navigation = direction === 'next' ? f.ui.goToNextPage() : f.ui.goToPreviousPage();
    assert.equal(f.viewport.children[1].classList.contains('flipping-' + direction), true);
    assert.equal(f.viewport.children[1].attrs['data-page'], String(target));
    await finishFlip(f, navigation);
    assert.deepEqual(f.calls.pageEvents, [[0,page,target]]);
    assert.deepEqual(f.calls.saves, [[0,target]]);
    assert.deepEqual(f.calls.chapterEvents, []);
  }
});

test('direct chapter jumps remain immediate, and book boundaries remain no-ops', async () => {
  const f = fixture({page: 1});
  await f.ui.goToPreviousPage();
  assert.equal(f.timers.length, 0);
  await f.ui.loadChapter(1, {pageInChapter: 3, preservePage: true});
  assert.equal(f.calls.staticRenders, 1);
  assert.equal(f.timers.length, 0);
  await f.ui.goToNextPage();
  assert.equal(f.timers.length, 0);
  assert.deepEqual(f.calls.saves, [[1,3]]);
  assert.deepEqual(f.calls.chapterEvents, [[1,3]]);
});
