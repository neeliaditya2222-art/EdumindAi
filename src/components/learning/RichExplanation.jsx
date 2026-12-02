import React, { useMemo } from 'react';
import { marked } from 'marked';

// Configure marked options for clean GitHub-flavored Markdown
marked.setOptions({
  gfm: true,
  breaks: true,
});

const RichExplanation = ({ content }) => {
  const renderedHtml = useMemo(() => {
    if (!content) return '';
    try {
      return marked.parse(content);
    } catch (e) {
      console.error('Failed to parse markdown explanation:', e);
      return content;
    }
  }, [content]);

  return (
    <div 
      className="rich-explanation text-slate-800 leading-relaxed space-y-4"
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};

export default RichExplanation;
