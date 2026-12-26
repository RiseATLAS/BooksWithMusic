/**
 * TextLayoutEngine - Deterministic text layout with pixel-perfect measurement
 * 
 * This engine uses Canvas API to measure exact text widths and constructs
 * lines that are guaranteed to fit within the specified width. No more
 * overflow detection or reactive adjustments needed!
 */
class TextLayoutEngine {
  constructor() {
    // Create offscreen element for text measurement (more accurate than Canvas)
    this.measurementElement = document.createElement('span');
    this.measurementElement.style.position = 'absolute';
    this.measurementElement.style.visibility = 'hidden';
    // A standalone space collapses under nowrap and would be measured as zero.
    this.measurementElement.style.whiteSpace = 'pre';
    this.measurementElement.style.left = '-9999px';
    this.measurementElement.style.top = '-9999px';
    // Apply same text rendering properties as .chapter-text
    this.measurementElement.style.textRendering = 'geometricPrecision';
    this.measurementElement.style.webkitFontSmoothing = 'antialiased';
    this.measurementElement.style.mozOsxFontSmoothing = 'grayscale';
    // Disable ALL CSS inheritance that could affect width
    this.measurementElement.style.letterSpacing = 'normal';
    this.measurementElement.style.wordSpacing = 'normal';
    this.measurementElement.style.padding = '0';
    this.measurementElement.style.margin = '0';
    this.measurementElement.style.border = 'none';
    document.body.appendChild(this.measurementElement);
    
    // Cache for text measurements (performance optimization)
    this.measurementCache = new Map();
  }

  /**
   * Measure exact pixel width of text with given font
   * Uses DOM element for accurate measurement matching actual rendering
   */
  measureText(text, fontSize, fontFamily, fontWeight = 'normal', fontStyle = 'normal') {
    const cacheKey = `${text}|${fontSize}|${fontFamily}|${fontWeight}|${fontStyle}`;
    
    if (this.measurementCache.has(cacheKey)) {
      return this.measurementCache.get(cacheKey);
    }
    
    // Set font properties on measurement element
    this.measurementElement.style.fontSize = `${fontSize}px`;
    this.measurementElement.style.fontFamily = fontFamily;
    this.measurementElement.style.fontWeight = fontWeight;
    this.measurementElement.style.fontStyle = fontStyle;
    this.measurementElement.textContent = text;
    
    // Get actual rendered width with sub-pixel precision
    const rect = this.measurementElement.getBoundingClientRect();
    // Always round UP to account for sub-pixel rendering
    // Add small buffer (0.5px) to prevent accumulated rounding errors
    const width = Math.ceil(rect.width) + 0.5;
    
    // Cache the measurement
    this.measurementCache.set(cacheKey, width);
    
    return width;
  }

  /**
   * Clear measurement cache (call when font settings change)
   */
  clearCache() {
    this.measurementCache.clear();
  }

  /**
   * Split text into words, handling punctuation and whitespace
   */
  tokenizeText(text) {
    // Handle null/undefined/empty text
    if (!text || typeof text !== 'string') {
      return [];
    }
    
    // Split on whitespace but preserve the whitespace type
    const tokens = [];
    let currentWord = '';
    
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      
      if (/\s/.test(char)) {
        if (currentWord) {
          tokens.push({ type: 'word', text: currentWord, sourceOffset: i - currentWord.length });
          currentWord = '';
        }
        // Preserve space (important for proper spacing)  
        tokens.push({ type: 'space', text: char });
      } else {
        currentWord += char;
      }
    }
    
    if (currentWord) {
      tokens.push({ type: 'word', text: currentWord, sourceOffset: text.length - currentWord.length });
    }
    
    return tokens;
  }

  /**
   * Layout a paragraph of text into lines that fit within maxWidth
   * Returns array of line strings
   * First line accounts for 2em indent (traditional book formatting)
   */
  layoutParagraph(text, maxWidth, fontSize, fontFamily) {
    return this._layoutParagraphLines(text, maxWidth, fontSize, fontFamily).map(line => line.text);
  }

  _layoutParagraphLines(text, maxWidth, fontSize, fontFamily, indentWidth = 2 * fontSize, fontWeight = 'normal', emphasis = [], segmentOffset = 0) {
    // Handle empty/invalid text
    if (!text || typeof text !== 'string') {
      return [{ text: '', sourceOffset: 0 }];
    }
    
    const tokens = this.tokenizeText(text);
    const lines = [];
    let currentLine = [];
    let currentWidth = 0;
    
    const spaceWidth = this.measureText(' ', fontSize, fontFamily, fontWeight);
    
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      
      if (token.type === 'space') {
        // Add space to current line if not at start
        if (currentLine.length > 0) {
          currentLine.push(token);
          currentWidth += spaceWidth;
        }
        continue;
      }
      
      // It's a word
      const start = segmentOffset + token.sourceOffset;
      const end = start + token.text.length;
      let wordWidth = this.measureText(token.text, fontSize, fontFamily, fontWeight);
      let styledWeight = fontWeight;
      let styledSlant = 'normal';
      for (const range of emphasis) {
        if (range.end <= start) continue;
        if (range.start >= end) break;
        const weight = range.style & 2 ? 'bold' : fontWeight;
        const slant = range.style & 1 ? 'italic' : 'normal';
        const styledWidth = this.measureText(token.text, fontSize, fontFamily, weight, slant);
        if (styledWidth >= wordWidth) {
          wordWidth = styledWidth;
          styledWeight = weight;
          styledSlant = slant;
        }
      }
      
      // First line has reduced width due to 2em indent
      // Subsequent lines use full width
      const availableWidth = lines.length === 0 ? maxWidth - indentWidth : maxWidth;
      
      // Check if word fits on current line
      if (currentWidth + wordWidth <= availableWidth) {
        currentLine.push(token);
        currentWidth += wordWidth;
      } else {
        // Word doesn't fit - check if it's too long for any line
        if (!currentLine.length || wordWidth > maxWidth) {
          // Word is too long - need to break it
          const remainingWidth = Math.max(0, availableWidth - currentWidth);
          const brokenWord = this.breakLongWord(token.text, remainingWidth, maxWidth, fontSize, fontFamily, styledWeight, styledSlant);
          let sourceOffset = token.sourceOffset;
          
          // Add first part to current line
          if (brokenWord.first) {
            currentLine.push({ type: 'word', text: brokenWord.first, sourceOffset });
            // The hyphen was added for display and consumes no source text.
            sourceOffset += brokenWord.first.length - 1;
          }
          
          // Save current line
          if (currentLine.length > 0) {
            lines.push({ text: this.tokensToString(currentLine), sourceOffset: currentLine[0].sourceOffset });
            currentLine = [];
            currentWidth = 0;
          }
          
          // Add remaining parts as separate lines
          if (brokenWord.middle) {
            for (const part of brokenWord.middle) {
              lines.push({ text: part, sourceOffset });
              sourceOffset += part.length - 1;
            }
          }
          
          // Start new line with remaining part
          if (brokenWord.last) {
            currentLine = [{ type: 'word', text: brokenWord.last, sourceOffset }];
            currentWidth = this.measureText(brokenWord.last, fontSize, fontFamily, styledWeight, styledSlant);
          }
        } else {
          // Normal case - start new line with this word
          lines.push({ text: this.tokensToString(currentLine), sourceOffset: currentLine[0].sourceOffset });
          currentLine = [token];
          currentWidth = wordWidth;
        }
      }
    }
    
    // Add remaining content
    if (currentLine.length > 0) {
      lines.push({ text: this.tokensToString(currentLine), sourceOffset: currentLine[0].sourceOffset });
    }
    
    return lines.length > 0 ? lines : [{ text: '', sourceOffset: 0 }];
  }

  /**
   * Break a long word that doesn't fit on a single line
   * Returns { first: string, middle: string[], last: string }
   */
  breakLongWord(word, availableWidth, maxWidth, fontSize, fontFamily, fontWeight = 'normal', fontStyle = 'normal') {
    const result = { first: '', middle: [], last: '' };
    
    // Validate inputs
    if (!word || typeof word !== 'string' || word.length === 0) {
      return result;
    }
    
    if (maxWidth <= 0 || availableWidth < 0) {
      // Invalid dimensions - return word as-is
      result.last = word;
      return result;
    }
    
    // Try to fit as much as possible on current line
    if (availableWidth > maxWidth * 0.3) {
      let chars = '';
      for (let i = 0; i < word.length; i++) {
        const testChars = chars + word[i];
        const width = this.measureText(testChars + '-', fontSize, fontFamily, fontWeight, fontStyle);
        if (width <= availableWidth) {
          chars = testChars;
        } else {
          break;
        }
      }
      if (chars) {
        result.first = chars + '-';
        word = word.substring(chars.length);
      }
    }
    
    // Break remaining word into full-width chunks
    while (word.length > 0) {
      let chars = '';
      for (let i = 0; i < word.length; i++) {
        const testChars = chars + word[i];
        const needsHyphen = i < word.length - 1;
        const testString = needsHyphen ? testChars + '-' : testChars;
        const width = this.measureText(testString, fontSize, fontFamily, fontWeight, fontStyle);
        
        if (width <= maxWidth) {
          chars = testChars;
        } else {
          break;
        }
      }
      
      if (!chars) {
        // Single character is too wide - force it anyway
        chars = word[0];
      }
      
      word = word.substring(chars.length);
      
      if (word.length > 0) {
        result.middle.push(chars + '-');
      } else {
        result.last = chars;
      }
    }
    
    return result;
  }

  /**
   * Convert token array back to string
   */
  tokensToString(tokens) {
    return tokens.map(t => t.text).join('').trim();
  }

  /**
   * Layout content blocks (paragraphs, headings) into pages
   * Each page has exactly maxLinesPerPage lines (or fewer for last page)
   */
  layoutIntoPages(contentBlocks, maxWidth, maxLinesPerPage, fontSize, fontFamily, lineHeight) {
    // Validate inputs
    if (!contentBlocks || !Array.isArray(contentBlocks) || contentBlocks.length === 0) {
      return [{ lines: [], blocks: [] }];
    }
    
    if (maxWidth <= 0 || maxLinesPerPage <= 0) {
      console.error('Invalid layout dimensions:', { maxWidth, maxLinesPerPage });
      return [{ lines: [], blocks: [] }];
    }
    
    const pages = [];
    let currentPage = {
      lines: [],
      blocks: [], // Track which blocks are on this page
      spaceUsed: 0 // Track actual vertical space used (accounts for heading sizes)
    };
    
    for (let blockIndex = 0; blockIndex < contentBlocks.length; blockIndex++) {
      const block = contentBlocks[blockIndex];
      if (block?.type === 'break') {
        if (currentPage.lines.length && currentPage.spaceUsed + 1 <= maxLinesPerPage) {
          currentPage.lines.push({ type: 'spacing', text: '' });
          currentPage.spaceUsed += 1;
        }
        continue;
      }

      if (!block || !block.text) {
        continue;
      }
      
      const prevBlock = blockIndex > 0 ? contentBlocks[blockIndex - 1] : null;
      const indented = block.type === 'p' && prevBlock?.type === 'p';
      const heading = /^h[1-6]$/.test(block.type);
      const lineMultiplier = this.getLineHeightMultiplier(block.type);
      const blockFontSize = fontSize * lineMultiplier;
      let segmentOffset = 0;
      const blockLines = block.text.split('\n').flatMap((segment, index) => {
        const indentWidth = index === 0 && indented ? 2 * fontSize : 0;
        const listIndent = Math.min(4, block.list?.depth || 0) * fontSize;
        const lines = this._layoutParagraphLines(segment, maxWidth - listIndent, blockFontSize, fontFamily,
          indentWidth, heading ? 'bold' : 'normal', block.emphasis, segmentOffset);
        const positioned = lines.map((line, i) => ({
          text: line.text,
          sourceOffset: segmentOffset + line.sourceOffset,
          lastLine: i === lines.length - 1
        }));
        segmentOffset += segment.length + 1;
        return positioned;
      });
      
      // Add spacing before block (except for first block on page)
      const spacingBefore = this.getSpacingBefore(block.type, currentPage.lines.length === 0);
      
      for (let i = 0; i < spacingBefore; i++) {
        if (currentPage.spaceUsed + 1 <= maxLinesPerPage) {
          currentPage.lines.push({
            type: 'spacing',
            text: '',
            blockType: block.type
          });
          currentPage.spaceUsed += 1;
        } else {
          // Page is full, start new page
          this.trimTrailingSpacing(currentPage);
          pages.push(currentPage);
          currentPage = { lines: [], blocks: [], spaceUsed: 0 };
        }
      }
      
      // Add block lines to current page
      for (let lineIndex = 0; lineIndex < blockLines.length; lineIndex++) {
        // Check if adding this line would exceed the page capacity
        // For headings, they count as multiple lines due to larger font size
        if (currentPage.spaceUsed + lineMultiplier > maxLinesPerPage) {
          // Page is full, start new page
          this.trimTrailingSpacing(currentPage);
          pages.push(currentPage);
          currentPage = { lines: [], blocks: [], spaceUsed: 0 };
        }
        
        // Check if this is the first line of this block on the current page
        const isFirstLineOfBlockOnPage = !currentPage.lines.some(
          l => l.type === 'text' && l.blockIndex === blockIndex
        );
        
        currentPage.lines.push({
          type: 'text',
          text: blockLines[lineIndex].text,
          sourceOffset: blockLines[lineIndex].sourceOffset,
          blockType: block.type,
          blockIndex: blockIndex,
          lineInBlock: lineIndex,
          htmlTag: block.htmlTag || (heading ? block.type : 'p'),
          emphasis: block.emphasis,
          list: block.list,
          isFirstLineOfBlockOnPage: isFirstLineOfBlockOnPage, // Track for indent handling
          indented: indented && lineIndex === 0,
          lastLine: blockLines[lineIndex].lastLine,
          lineMultiplier: lineMultiplier // Track space this line occupies
        });
        
        // Add the actual space used by this line
        currentPage.spaceUsed += lineMultiplier;
      }
      
      // Track that this block appears on this page
      if (!currentPage.blocks.includes(blockIndex)) {
        currentPage.blocks.push(blockIndex);
      }
      
      // Add spacing after block
      const spacingAfter = this.getSpacingAfter(block.type);
      for (let i = 0; i < spacingAfter; i++) {
        if (currentPage.spaceUsed + 1 <= maxLinesPerPage) {
          currentPage.lines.push({
            type: 'spacing',
            text: '',
            blockType: block.type
          });
          currentPage.spaceUsed += 1;
        }
      }
    }
    
    // Add remaining page if it has content
    if (currentPage.lines.length > 0) {
      this.trimTrailingSpacing(currentPage);
      pages.push(currentPage);
    }
    
    return pages.length > 0 ? pages : [{ lines: [], blocks: [] }];
  }

  /**
   * Get the line height multiplier for different block types
   * Headings are larger and take up more vertical space
   */
  getLineHeightMultiplier(blockType) {
    return { h1: 2, h2: 1.5, h3: 1.17, h4: 1, h5: 0.83, h6: 0.67 }[blockType] || 1;
  }

  /**
   * Remove trailing spacer rows so we do not end pages with avoidable blank bands.
   */
  trimTrailingSpacing(page) {
    if (!page || !Array.isArray(page.lines) || page.lines.length === 0) return;
    while (page.lines.length > 0 && page.lines[page.lines.length - 1]?.type === 'spacing') {
      page.lines.pop();
      page.spaceUsed = Math.max(0, page.spaceUsed - 1);
    }
  }

  /**
   * Get spacing lines before a block type
   */
  getSpacingBefore(blockType, isFirstOnPage) {
    if (isFirstOnPage) return 0;
    
    switch (blockType) {
      case 'h1':
      case 'h2':
        return 2; // Two blank lines before major headings
      case 'h3':
      case 'h4':
        return 1; // One blank line before minor headings
      case 'p':
      default:
        return 0;
    }
  }

  /**
   * Get spacing lines after a block type
   */
  getSpacingAfter(blockType) {
    return /^h[1-6]$/.test(blockType) ? 1 : 0;
  }

  /**
   * Convert page data to HTML
   */
  pageToHTML(page) {
    // Validate input
    if (!page || !page.lines || !Array.isArray(page.lines)) {
      return '<div class="page-lines"><p>Empty page</p></div>';
    }
    
    let html = '<div class="page-lines">';
    
    let currentBlock = null;
    let currentBlockLines = [];
    
    for (const line of page.lines) {
      // Skip invalid lines
      if (!line) continue;
      
      if (line.type === 'spacing') {
        // Close current block if any
        if (currentBlock !== null && currentBlockLines.length > 0) {
          html += this.wrapBlockLines(currentBlockLines, currentBlock.htmlTag);
          currentBlockLines = [];
          currentBlock = null;
        }
        // Add spacing
        html += '<div class="line-spacing"></div>';
      } else {
        // Check if we need to start a new block
        if (currentBlock === null || 
            currentBlock.blockIndex !== line.blockIndex ||
            currentBlock.htmlTag !== line.htmlTag) {
          
          // Close previous block if any
          if (currentBlock !== null && currentBlockLines.length > 0) {
            html += this.wrapBlockLines(currentBlockLines, currentBlock.htmlTag);
            currentBlockLines = [];
          }
          
          // Start new block
          currentBlock = {
            blockIndex: line.blockIndex,
            htmlTag: line.htmlTag
          };
          
        }
        
        currentBlockLines.push(line);
      }
    }
    
    // Close final block
    if (currentBlock !== null && currentBlockLines.length > 0) {
      html += this.wrapBlockLines(currentBlockLines, currentBlock.htmlTag);
    }
    
    html += '</div>';
    return html;
  }

  /**
   * Wrap lines in appropriate HTML tag
   * All lines from the same block are wrapped in a single tag, with each line as a span
   */
  wrapBlockLines(lines, htmlTag) {
    const className = htmlTag === 'p' ? '' : ` class="${htmlTag}"`;
    const lineSpans = lines.map(line => {
      const classes = ['text-line'];
      if (line.indented) classes.push('indented');
      if (line.lastLine) classes.push('last-line');
      const text = this.renderLineText(line);
      return `<span class="${classes.join(' ')}">${text}</span>`;
    }).join('\n');
    
    const list = lines[0]?.list;
    if (list) {
      const tag = list.ordered ? 'ol' : 'ul';
      const start = list.ordered && Number.isFinite(list.number) ? ` start="${list.number}"` : '';
      const depth = Math.max(1, Math.min(4, Number(list.depth) || 1));
      return `<${tag}${start} class="epub-list" role="list" style="--list-depth:${depth}"><li>${lineSpans}</li></${tag}>`;
    }
    return `<${htmlTag}${className}>${lineSpans}</${htmlTag}>`;
  }

  renderLineText(line) {
    const escape = text => text.replace(/[&<>]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char]);
    const start = line.sourceOffset;
    let cursor = 0;
    let output = '';
    for (const range of line.emphasis || []) {
      const from = Math.max(0, range.start - start);
      const to = Math.min(line.text.length, range.end - start);
      if (from >= line.text.length) break;
      if (to <= from) continue;
      output += escape(line.text.slice(cursor, from));
      let text = escape(line.text.slice(from, to));
      if (range.style & 1) text = '<em>' + text + '</em>';
      if (range.style & 2) text = '<strong>' + text + '</strong>';
      output += text;
      cursor = to;
    }
    return output + escape(line.text.slice(cursor));
  }

  /**
   * Calculate which block and line index a page number corresponds to
   * Used for position restoration after re-pagination
   */
  getBlockPositionForPage(pages, targetPageIndex) {
    // Validate inputs
    if (!pages || !Array.isArray(pages) || pages.length === 0) {
      return { blockIndex: 0, lineInBlock: 0 };
    }
    
    if (targetPageIndex < 0 || targetPageIndex >= pages.length) {
      return { blockIndex: 0, lineInBlock: 0 };
    }
    
    const page = pages[targetPageIndex];
    
    // Validate page structure
    if (!page || !page.lines || !Array.isArray(page.lines)) {
      return { blockIndex: 0, lineInBlock: 0 };
    }
    
    // Find first text line on this page
    for (const line of page.lines) {
      if (line && line.type === 'text' && line.blockIndex !== undefined) {
        return {
          blockIndex: line.blockIndex,
          lineInBlock: line.lineInBlock || 0
        };
      }
    }
    
    // Fallback
    return { blockIndex: 0, lineInBlock: 0 };
  }

  /**
   * Find page index that contains a specific block and line
   */
  findPageForBlockPosition(pages, targetBlockIndex, targetLineInBlock = 0) {
    // Validate inputs
    if (!pages || !Array.isArray(pages) || pages.length === 0) {
      return 0;
    }
    
    // First, try to find the page with the exact line
    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      const page = pages[pageIndex];
      
      if (!page || !page.lines || !Array.isArray(page.lines)) {
        continue;
      }
      
      for (const line of page.lines) {
        if (line && line.type === 'text' &&
            line.blockIndex === targetBlockIndex &&
            line.lineInBlock === targetLineInBlock) {
          return pageIndex;
        }
      }
    }
    
    // Exact line not found, find the page where this block STARTS
    for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
      const page = pages[pageIndex];
      
      if (!page || !page.lines || !Array.isArray(page.lines)) {
        continue;
      }
      
      for (const line of page.lines) {
        if (line && line.type === 'text' && line.blockIndex === targetBlockIndex) {
          // Found the block, return this page
          return pageIndex;
        }
      }
    }
    
    return 0; // Fallback to first page
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TextLayoutEngine;
}
