import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

test('a warm offline shell serves reader pages and scripts without caching Firebase data', async () => {
  const script = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');
  const scope = 'https://app.example/BooksWithMusic/';
  const handlers = new Map();
  const cache = new Set();
  const testContext = {
    URL, Request,
    self: {
      registration: { scope },
      addEventListener: (type, handler) => handlers.set(type, handler),
      skipWaiting() {}
    },
    caches: {
      open: async () => ({
        addAll: requests => requests.forEach(request => cache.add(request.url)),
        match: url => cache.has(url) ? { url } : undefined,
      })
    },
    fetch: () => { throw new Error('Network is offline'); },
  };
  vm.runInNewContext(script, testContext);
  let installed;
  handlers.get('install')({ waitUntil: value => { installed = value; } });
  await installed;
  const check = (url, mode = 'cors') => {
    let response;
    handlers.get('fetch')({ request: { url, method: 'GET', mode }, respondWith: value => { response = value; } });
    return response;
  };
  assert.equal((await check(scope + 'reader.html?resume=1', 'navigate')).url, scope + 'reader.html');
  assert.equal((await check(scope, 'navigate')).url, scope);
  assert.equal((await check(scope + '?library=1', 'navigate')).url, scope);
  assert.equal((await check(scope + 'js/storage/reading-session.js')).url, scope + 'js/storage/reading-session.js');
  assert.equal((await check(scope + 'js/core/epub-blocks.js')).url, scope + 'js/core/epub-blocks.js');
  assert.ok(await check('https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js'));
  assert.equal(check('https://firestore.googleapis.com/v1/projects/example'), undefined);
});
