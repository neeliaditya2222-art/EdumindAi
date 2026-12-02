/**
 * Handles Python-aware indentation in a <textarea> editor:
 * - Enter: preserves current line indentation, adds +4 spaces after ':' (ignoring trailing comments),
 *          and dedents 4 spaces after return/break/continue/pass/raise.
 * - Tab / Shift+Tab: inserts 4 spaces or indents/unindents selected lines without losing focus.
 * - Backspace: smart-dedents 4 spaces when cursor is in leading whitespace.
 */
export function handlePythonEditorKeyDown(e, value, onChange) {
  const textarea = e.target;
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;

  const setCursor = (newStart, newEnd = newStart) => {
    requestAnimationFrame(() => {
      textarea.selectionStart = newStart;
      textarea.selectionEnd = newEnd;
    });
  };

  // 1. TAB / SHIFT+TAB
  if (e.key === 'Tab') {
    e.preventDefault();

    if (start !== end && value.slice(start, end).includes('\n')) {
      // Multi-line indent / unindent
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const lineEndIdx = value.indexOf('\n', end);
      const blockEnd = lineEndIdx === -1 ? value.length : lineEndIdx;
      const block = value.slice(lineStart, blockEnd);
      const lines = block.split('\n');

      let deltaFirst = 0;
      let deltaTotal = 0;

      const updatedLines = lines.map((line, idx) => {
        if (e.shiftKey) {
          const match = line.match(/^ {1,4}/);
          const removed = match ? match[0].length : 0;
          if (idx === 0) deltaFirst = -removed;
          deltaTotal -= removed;
          return line.slice(removed);
        } else {
          if (idx === 0) deltaFirst = 4;
          deltaTotal += 4;
          return '    ' + line;
        }
      });

      const nextValue = value.slice(0, lineStart) + updatedLines.join('\n') + value.slice(blockEnd);
      onChange(nextValue);
      setCursor(Math.max(lineStart, start + deltaFirst), Math.max(lineStart, end + deltaTotal));
      return;
    }

    if (e.shiftKey) {
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const linePrefix = value.slice(lineStart);
      const match = linePrefix.match(/^ {1,4}/);
      if (match) {
        const removed = match[0].length;
        const nextValue = value.slice(0, lineStart) + value.slice(lineStart + removed);
        onChange(nextValue);
        const newPos = Math.max(lineStart, start - removed);
        setCursor(newPos, Math.max(lineStart, end - removed));
      }
      return;
    }

    // Insert 4 spaces
    const nextValue = value.slice(0, start) + '    ' + value.slice(end);
    onChange(nextValue);
    setCursor(start + 4);
    return;
  }

  // 2. ENTER (Auto-indent)
  if (e.key === 'Enter') {
    e.preventDefault();

    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    const currentLineUpToCursor = value.slice(lineStart, start);
    const indentMatch = currentLineUpToCursor.match(/^([ ]*)/);
    let indent = indentMatch ? indentMatch[1] : '';

    // Strip trailing inline comment to check if code ends with ':'
    const codeWithoutComment = currentLineUpToCursor.replace(/#.*$/, '').trimEnd();

    if (codeWithoutComment.endsWith(':')) {
      indent += '    ';
    } else if (
      indent.length >= 4 &&
      /^(return|break|continue|pass|raise)(\s+.*)?$/.test(codeWithoutComment.trim())
    ) {
      indent = indent.slice(4);
    }

    const insertion = '\n' + indent;
    const nextValue = value.slice(0, start) + insertion + value.slice(end);
    onChange(nextValue);
    setCursor(start + insertion.length);
    return;
  }

  // 3. BACKSPACE (Smart dedent 4 spaces in leading whitespace)
  if (e.key === 'Backspace' && start === end && start > 0) {
    const lineStart = value.lastIndexOf('\n', start - 1) + 1;
    const beforeCursorOnLine = value.slice(lineStart, start);
    if (/^ +$/.test(beforeCursorOnLine) && beforeCursorOnLine.length >= 4) {
      e.preventDefault();
      const removeCount = beforeCursorOnLine.length % 4 === 0 ? 4 : beforeCursorOnLine.length % 4;
      const nextValue = value.slice(0, start - removeCount) + value.slice(start);
      onChange(nextValue);
      setCursor(start - removeCount);
    }
  }
}
