import assert from 'node:assert/strict';
import test from 'node:test';
import TextLayoutEngine from '../js/core/text-layout-engine.js';

test('wrapped lines retain their source offsets across width changes', () => {
  const engine = Object.create(TextLayoutEngine.prototype);
  engine.measureText = text => text.length;
  const text = 'One  two abcdefghijklmnopqrstuvwxyz last again and again';
  const block = { type: 'p', text };
  const linesAt = width => engine.layoutIntoPages([block], width, 3, 1, 'test', 1)
    .flatMap(page => page.lines.filter(line => line.type === 'text'));

  const narrow = linesAt(8);
  const wide = linesAt(12);
  assert.deepEqual(narrow.map(line => line.sourceOffset), [0, 5, 12, 19, 26, 33, 41, 47, 51]);
  assert.deepEqual(wide.map(line => line.sourceOffset), [0, 9, 20, 31, 41, 51]);
  assert.deepEqual(engine.layoutParagraph(text, 8, 1, 'test'), narrow.map(line => line.text));
});
