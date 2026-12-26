import assert from 'node:assert/strict';
import test from 'node:test';
import TextLayoutEngine from '../js/core/text-layout-engine.js';

test('wrapped lines retain their source offsets across width changes', () => {
  const engine = Object.create(TextLayoutEngine.prototype);
  engine.measureText = text => text.length;
  const text = 'One  two abcdefghijklmnopqrstuvwxyz last again and again';
  const block = { type: 'p', text };
  const linesAt = width => engine.layoutIntoPages([{ type: 'p', text: 'Lead' }, block], width, 3, 1, 'test', 1)
    .flatMap(page => page.lines.filter(line => line.blockIndex === 1));

  const narrow = linesAt(8);
  const wide = linesAt(12);
  assert.deepEqual(narrow.map(line => line.sourceOffset), [0, 5, 12, 19, 26, 33, 41, 47, 51]);
  assert.deepEqual(wide.map(line => line.sourceOffset), [0, 9, 20, 31, 41, 51]);
  assert.deepEqual(engine.layoutParagraph(text, 8, 1, 'test'), narrow.map(line => line.text));
});

test('paragraphs indent selectively and preserve authored line and scene breaks', () => {
  const engine = Object.create(TextLayoutEngine.prototype);
  engine.measureText = (text, size) => text.length * size;
  const pages = engine.layoutIntoPages([
    { type: 'h2', htmlTag: 'h2', text: 'A chapter' },
    { type: 'p', text: 'First paragraph.' },
    { type: 'p', text: 'Second paragraph.\nThis line belongs to the same paragraph.' },
    { type: 'break' },
    { type: 'p', text: 'The next scene.' }
  ], 65, 25, 1, 'test', 1);
  assert.equal(pages.length, 1);
  assert.deepEqual(pages[0].lines.map(line => line.type === 'spacing' ? 'gap' : line.text), [
    'A chapter', 'gap', 'First paragraph.', 'Second paragraph.',
    'This line belongs to the same paragraph.', 'gap', 'The next scene.'
  ]);
  assert.deepEqual(pages[0].lines.filter(line => line.indented).map(line => line.text), ['Second paragraph.']);
  const html = engine.pageToHTML(pages[0]);
  assert.match(html, /<p><span class="text-line indented last-line">Second paragraph\.<\/span>\n<span class="text-line last-line">This line belongs to the same paragraph\.<\/span><\/p>/);
});

test('measure bold headings at their rendered size and split a long opening word', () => {
  const engine = Object.create(TextLayoutEngine.prototype);
  engine.measureText = (text, size, _font, weight) => text.length * size * (weight === 'bold' ? 1.25 : 1);
  const blocks = [{ type: 'h1', htmlTag: 'h1', text: 'Extraordinary Chapter Heading' }];
  const lines = engine.layoutIntoPages(blocks, 23, 25, 1, 'test', 1)
    .flatMap(page => page.lines.filter(line => line.type === 'text'));

  assert.ok(lines.length > 3);
  assert.ok(lines.every(line => engine.measureText(line.text, 2, 'test', 'bold') <= 23));
  assert.ok(lines.every((line, index) => index === 0 || line.sourceOffset > lines[index - 1].sourceOffset));
});

test('keeps emphasized text and list markers in paginated EPUB content', () => {
  const engine = Object.create(TextLayoutEngine.prototype);
  engine.measureText = text => text.length;
  const blocks = [
    { type: 'p', text: 'One whispered warning', emphasis: [{ start: 4, end: 21, style: 1 }] },
    { type: 'list', text: '3. An item', list: { ordered: true, number: 3, depth: 1 } }
  ];
  const pages = engine.layoutIntoPages(blocks, 15, 2, 1, 'test', 1);
  const html = pages.map(page => engine.pageToHTML(page)).join('');
  assert.match(html, /<em>whispered<\/em>/);
  assert.match(html, /<em>warning<\/em>/);
  assert.match(html, /<ol start="3"[^>]*><li>[\s\S]*3\. An item/);
});
