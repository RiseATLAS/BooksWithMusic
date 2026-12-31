import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
import {resolveResumeBook, rememberBook, isExplicitLibrary, LAST_BOOK_KEY, TAB_BOOK_KEY, LIBRARY_URL, READER_URL} from '../js/storage/reading-session.js';

function storage() {
  const data = new Map();
  return {getItem: k => data.get(k) ?? null, setItem: (k,v) => data.set(k,String(v)), clear: () => data.clear()};
}
function fixture() {
  Object.defineProperty(globalThis, 'localStorage', {value:storage(),configurable:true});
  Object.defineProperty(globalThis, 'sessionStorage', {value:storage(),configurable:true});
  const a = {id:'a', title:'A', chapters:[{content:'one'},{content:'two'}], currentChapter:1,
    currentPageInChapter:8, readingAnchor:{blockIndex:7,sourceOffset:30}, positionUpdatedAt:100};
  const b = {id:'b', title:'B', chapters:[{content:'three'}], positionUpdatedAt:200};
  const unread = {id:'unread',chapters:[{content:'unread'}],addedDate:'2026-12-31T12:00:00Z'};
  const books = [a,b,unread];
  return {a,b,unread,books,db:{initialize:async()=>{},getBook:async id=>books.find(x=>x.id===id),getAllBooks:async()=>books}};
}

test('selected book survives a newly opened tab and wins over older reading history', async () => {
  const {a,db} = fixture();
  rememberBook(a.id);
  assert.equal(localStorage.getItem(LAST_BOOK_KEY),a.id);
  sessionStorage.clear();
  assert.equal((await resolveResumeBook(db,{preferTab:true})).id,a.id);
  assert.equal((await resolveResumeBook(db)).id,a.id);
});

test('existing readers migrate from session or latest reading position; unread books are not opened', async () => {
  const {a,b,unread,books,db} = fixture();
  sessionStorage.setItem(TAB_BOOK_KEY,a.id);
  assert.equal((await resolveResumeBook(db)).id,a.id);
  sessionStorage.clear();
  assert.equal((await resolveResumeBook(db)).id,b.id);
  rememberBook('deleted');
  books.splice(0,2);
  assert.equal(await resolveResumeBook(db),null);
  assert.equal(books[0],unread);
});

test('storage unavailability falls back to IndexedDB reading history', async () => {
  const {b,db} = fixture();
  const blocked = {getItem(){throw Error('blocked')}, setItem(){throw Error('blocked')}};
  Object.defineProperty(globalThis,'localStorage',{value:blocked,configurable:true});
  Object.defineProperty(globalThis,'sessionStorage',{value:blocked,configurable:true});
  assert.doesNotThrow(()=>rememberBook(b.id));
  assert.equal((await resolveResumeBook(db)).id,b.id);
});

const mainSource = (await readFile(new URL('../js/main.js',import.meta.url),'utf8'))
  .replace(/^import\s[\s\S]*?;\s*$/gm,'')
  .split('const booksWithMusicApp = new BooksWithMusicApp();')[0];
const readerSource = (await readFile(new URL('../js/ui/reader.js',import.meta.url),'utf8'))
  .replace(/^import .*;\s*$/gm,'').replace('export class ReaderUI','class ReaderUI');
const librarySource = (await readFile(new URL('../js/ui/library.js',import.meta.url),'utf8'))
  .replace(/^import\s[\s\S]*?;\s*$/gm,'').replace('export class BookLibrary','class BookLibrary');
const shared = {console, URL, URLSearchParams, resolveResumeBook, rememberBook, isExplicitLibrary, LIBRARY_URL, READER_URL};

test('real app entrypoint auto-resumes at home but explicit library remains accessible',async()=>{
  const {a,db}=fixture();
  rememberBook(a.id);
  const routes=[];
  const window={location:{pathname:'/BooksWithMusic/',search:'',replace:url=>routes.push(url)}};
  const App=vm.runInNewContext(mainSource+'\nBooksWithMusicApp;',{
    ...shared,window,document:{body:{classList:{add(){}}}},initAuth(){},
  });
  const app=Object.create(App.prototype);
  let libraryLoads=0;
  Object.assign(app,{db,settings:{loadSettings(){}},setupAuthStateListener(){},
    library:{init:async()=>libraryLoads++},setupAuthUI(){},setupEventListeners(){},registerServiceWorker(){}});
  await app.initialize();
  assert.deepEqual(routes,[READER_URL]);
  assert.equal(libraryLoads,0);
  window.location.search='?library=1';
  await app.initialize();
  assert.equal(libraryLoads,1);
  assert.equal(routes.length,1);
  app.reader={saveProgress:async()=>{}};
  await app.showLibrary();
  assert.equal(window.location.href,LIBRARY_URL);
});

test('real library navigation records selected book and marks browser Back as explicit library',()=>{
  const {a}=fixture();
  const changes=[];
  const window={location:{href:'https://example.com/BooksWithMusic/'},history:{state:null,replaceState:(_,__,url)=>changes.push(url.href)}};
  const Library=vm.runInNewContext(librarySource+'\nBookLibrary;',{...shared,window});
  Object.create(Library.prototype).navigateToReader(a.id);
  assert.equal(sessionStorage.getItem(TAB_BOOK_KEY),a.id);
  assert.equal(localStorage.getItem(LAST_BOOK_KEY),a.id);
  assert.deepEqual(changes,['https://example.com/BooksWithMusic/?library=1']);
  assert.equal(window.location.href,READER_URL);
});

test('real reader initialization in a fresh tab restores the chapter, page and anchor; empty library redirects once',async()=>{
  const {a,db,books}=fixture();
  rememberBook(a.id);
  sessionStorage.clear();
  const routes=[];
  const Reader=vm.runInNewContext(readerSource+'\nReaderUI;',{
    ...shared,document:{title:''},window:{location:{replace:url=>routes.push(url)}}
  });
  const reader=Object.create(Reader.prototype);
  let loaded;
  Object.assign(reader,{db,renderChapterList(){},setupEventListeners(){},refreshSoundtrack(){},
    loadChapter:async(index,opts)=>{loaded=[index,opts];}});
  await reader.initializeReader();
  assert.equal(reader.currentBook.id,a.id);
  assert.equal(loaded[0],1);
  assert.equal(loaded[1].pageInChapter,8);
  assert.equal(loaded[1].preservePage,true);
  assert.equal(loaded[1].readingAnchor,a.readingAnchor);
  assert.equal(routes.length,0);
  books.splice(0);
  const empty=Object.create(Reader.prototype);
  empty.db=db;
  await empty.initializeReader();
  assert.deepEqual(routes,[LIBRARY_URL]);
});
