
const variants = {
  bite:['bit','bitten','biting'], fight:['fought','fighting'], run:['ran','running'], fly:['flew','flying'],
  cry:['cried','crying'], die:['died','dying'], flee:['fled','fleeing'], seek:['sought','seeking'],
  weep:['wept','weeping'], shoot:['shot','shooting'], strike:['struck','striking'],
  calm:['calmed','calming','calmly'], rest:['rested','resting'], warn:['warned','warning'],
  stop:['stopped','stopping'], gentle:['gently'], soft:['softly'], quiet:['quietly','quieter'],
  love:['loved','loving'], fear:['feared','fearing','fearful'], dread:['dreaded','dreading'],
  danger:['dangerous'], panic:['panicked','panicking'], travel:['traveled','travelled','traveling','travelling'],
  chase:['chased','chasing'], pursue:['pursued','pursuing'], battle:['battled','battling'],
  journey:['journeyed','journeying'], discover:['discovered','discovering'], explore:['explored','exploring'],
  investigate:['investigated','investigating'], smile:['smiled','smiling'],
  laugh:['laughed','laughing','laughter'], celebrate:['celebrated','celebrating'],
  enchant:['enchanted','enchanting'], whisper:['whispered','whispering'],
  magic:['magical'], spell:['spelled','spelling'], dance:['danced','dancing'],
  happy:['happier','happiest','happily'], joy:['joyful','joyfully'],
  mist:['misty'], fog:['foggy'], ruin:['ruined'], meadow:['meadows'], forest:['forested'],
  tavern:['taverns'], market:['markets','marketplace','marketplaces'], marketplace:['market','markets'],
  stealth:['stealthy'], letter:['letters'], knight:['knightly'], night:['nightly']
};

const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',rsquo:'’',lsquo:'‘',ldquo:'“',rdquo:'”',ndash:'–',mdash:'—',hellip:'…'};
export function stripNarrativeMarkup(input = '') {
  return String(input)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|template|head|svg)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<\/?(?:address|aside|blockquote|br|dd|div|dl|dt|figcaption|figure|h[1-6]|hr|li|ol|p|section|table|td|tr|ul)\b[^>]*>/gi,' ')
    .replace(/<\/?[a-z][\w:-]*(?:\s[^<>]*)?\s*\/?>/gi,'')
    .replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi,(_, name) => {
      if (name[0] !== '#') return entities[name.toLowerCase()] ?? ' ';
      const hex = name[1].toLowerCase() === 'x';
      const code = Number.parseInt(name.slice(hex ? 2 : 1), hex ? 16 : 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : ' ';
    })
    .replace(/\s+/gu,' ').trim();
}

const wordTokens = /\p{L}[\p{L}\p{M}\p{N}]*(?:['’]\p{L}+)?|\p{N}+|[.!?;,:—]/gu;
const negations = /^(?:no|not|never|neither|nor|without|nothing|nobody)$/;
const contrast = /^(?:but|yet|however|although|though|instead)$/;
const punctuation = /^[.!?;,:—]$/;
const splitWords = s => s.normalize('NFKC').toLowerCase().replaceAll('’',"'").match(wordTokens) || [];
const wordForm = s => s.replace(/'s$/u,'');
function termForms(word) {
  const plural = /[^aeiou]y$/.test(word) ? word.slice(0,-1)+'ies'
    : /(?:ch|sh|s|x|z)$/.test(word) ? word+'es' : word+'s';
  return new Set([word, plural, ...(variants[word] || [])]);
}
const termCache = new Map();

function compileTerm(term) {
  if (!termCache.has(term)) {
    const tokens = splitWords(term).filter(token => !punctuation.test(token)).map(wordForm);
    termCache.set(term, tokens.map((token,i) => i === tokens.length-1 ? termForms(token) : new Set([token])));
  }
  return termCache.get(term);
}

/** Index normalized whole words once. Negation stays inside a short clause/window. */
export function narrativeIndex(text) {
  const tokens = splitWords(text);
  const offsets = new Map();
  const negated = new Uint8Array(tokens.length);
  let scope = 0, commaContinuation = false;
  tokens.forEach((token, i) => {
    if (punctuation.test(token)) {
      // Preserve "no fear, panic, or danger", but not "no fear; then panic".
      if (token === ',' && scope > 0 && /^(or|nor)$/.test(tokens[i+1] || '')) commaContinuation = true;
      else { scope = 0; commaContinuation = false; }
      return;
    }
    if (contrast.test(token)) { scope = 0; commaContinuation = false; }
    negated[i] = Number(scope > 0);
    const key = wordForm(token);
    if (!offsets.has(key)) offsets.set(key, []);
    offsets.get(key).push(i);
    if ((negations.test(token) || token.endsWith("n't")) && !(token === 'not' && tokens[i+1] === 'only')) scope = 3;
    else if (commaContinuation) { scope = 2; commaContinuation = false; }
    else scope = Math.max(0, scope-1);
  });

  return {
    count(term, {allowNegated=false,limit=Infinity} = {}) {
      const forms=compileTerm(term);
      if (!forms.length) return 0;
      let count=0;
      for (const key of forms[0]) for (const start of offsets.get(key) || []) {
        const end=start+forms.length-1;
        if ((!allowNegated && negated[start]) || end>=tokens.length) continue;
        if (forms.slice(1).every((acceptable,k)=>acceptable.has(wordForm(tokens[start+k+1])))) {
          if (++count >= limit) return count;
        }
      }
      return count;
    }
  };
}

