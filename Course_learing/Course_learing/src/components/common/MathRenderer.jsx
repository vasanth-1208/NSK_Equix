import React, { useMemo } from 'react';
import katex from 'katex';

export const MathRenderer = ({ math, inline = true, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: !inline,
        throwOnError: false,
      });
    } catch (e) {
      return math;
    }
  }, [math, inline]);

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

export default MathRenderer;
