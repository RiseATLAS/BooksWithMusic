const BLOCK_TAGS = new Set([
  'address', 'article', 'aside', 'blockquote', 'div', 'figcaption', 'figure', 'footer',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'main', 'p', 'pre', 'section', 'table',
  'thead', 'tbody', 'tfoot', 'tr', 'td', 'th', 'dl', 'dt', 'dd'
]);
const IGNORED_TAGS = new Set(['script', 'style', 'template', 'noscript', 'iframe', 'object']);

export function parseEpubBlocks(content) {
  const template = document.createElement('template');
  template.innerHTML = content;
  const blocks = [];

  function collect(parent, type = 'p', list = null) {
    let text = list?.marker || '';
    let emphasis = [];
    let pendingSpace = Boolean(list);
    let listInfo = list;

    function addText(value, style) {
      for (const word of value.match(/\s+|\S+/gu) || []) {
        if (/^\s/u.test(word)) {
          pendingSpace = text.length > 0 && !text.endsWith('\n');
          continue;
        }
        if (pendingSpace) text += ' ';
        pendingSpace = false;
        const start = text.length;
        text += word;
        if (style) {
          const previous = emphasis.at(-1);
          if (previous?.style === style && (previous.end === start || text.slice(previous.end, start) === ' ')) previous.end = text.length;
          else emphasis.push({ start, end: text.length, style });
        }
      }
    }

    function flush() {
      text = text.trimEnd();
      if (text && text !== listInfo?.marker) {
        blocks.push({ type: listInfo ? 'list' : type, text, emphasis, list: listInfo });
        if (listInfo) listInfo = { ...listInfo, marker: '' };
      }
      text = '';
      emphasis = [];
      pendingSpace = false;
    }

    function walk(node, style = 0) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (type === 'pre') {
          const lines = node.textContent.split(/\r?\n/);
          for (const [index, value] of lines.entries()) {
            if (index) {
              pendingSpace = false;
              text += '\n';
            }
            addText(value, style);
          }
        } else {
          addText(node.textContent, style);
        }
        return;
      }

      const tag = node.localName;
      if (!tag || IGNORED_TAGS.has(tag)) return;
      if (tag === 'br') {
        pendingSpace = false;
        if (text) text += '\n';
        return;
      }
      if (tag === 'hr') {
        flush();
        blocks.push({ type: 'break' });
        return;
      }
      if (tag === 'ul' || tag === 'ol') {
        flush();
        const ordered = tag === 'ol';
        const items = [...node.children].filter(child => child.localName === 'li');
        const reversed = ordered && node.hasAttribute('reversed');
        let number = node.hasAttribute('start') ? Number(node.getAttribute('start')) : (reversed ? items.length : 1);
        for (const item of items) {
          if (item.hasAttribute('value')) number = Number(item.getAttribute('value'));
          collect(item, 'list', { marker: ordered ? number + '.' : '•', ordered, number, depth: (list?.depth || 0) + 1 });
          number += reversed ? -1 : 1;
        }
        return;
      }
      if (tag === 'img') {
        addText(node.getAttribute('alt') || '', style);
        return;
      }
      if (BLOCK_TAGS.has(tag)) {
        if (listInfo && tag === 'p') {
          for (const child of node.childNodes) walk(child, style);
          flush();
        } else {
          flush();
          collect(node, /^h[1-6]$/.test(tag) || tag === 'pre' ? tag : 'p');
        }
        return;
      }

      if (tag === 'em' || tag === 'i' || tag === 'cite') style |= 1;
      if (tag === 'strong' || tag === 'b') style |= 2;
      for (const child of node.childNodes) walk(child, style);
    }

    for (const node of parent.childNodes) walk(node);
    flush();
  }

  collect(template.content);
  return blocks;
}
