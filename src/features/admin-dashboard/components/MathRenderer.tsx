import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathRendererProps {
  latex: string;
  inline?: boolean;
  className?: string;
}

export const MathRenderer: React.FC<MathRendererProps> = ({ latex, inline = false, className = '' }) => {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (containerRef.current && latex) {
      try {
        // Strip outer \( \) or $ $ if passed raw latex string
        let cleanLatex = latex.trim();
        if (cleanLatex.startsWith('\\(') && cleanLatex.endsWith('\\)')) {
          cleanLatex = cleanLatex.slice(2, -2).trim();
        } else if (cleanLatex.startsWith('$$') && cleanLatex.endsWith('$$')) {
          cleanLatex = cleanLatex.slice(2, -2).trim();
        } else if (cleanLatex.startsWith('$') && cleanLatex.endsWith('$')) {
          cleanLatex = cleanLatex.slice(1, -1).trim();
        }

        katex.render(cleanLatex, containerRef.current, {
          displayMode: !inline,
          throwOnError: false,
          output: 'html',
        });
      } catch (err) {
        console.error('KaTeX rendering error:', err);
        if (containerRef.current) {
          containerRef.current.innerText = latex;
        }
      }
    }
  }, [latex, inline]);

  return <span ref={containerRef} className={`math-render-inline ${className}`} />;
};



