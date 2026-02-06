"use client";

import katex from "katex";

/**
 * Renders a string that may contain LaTeX maths notation.
 * Inline maths: \( ... \)
 * Display maths: \[ ... \]
 */
export function MathRenderer({ text }: { text: string }) {
  const html = renderMathInText(text);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

function renderMathInText(text: string): string {
  // Process display maths first: \[ ... \]
  let result = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return `<span class="text-red-500">[Math Error]</span>`;
    }
  });

  // Then inline maths: \( ... \)
  result = result.replace(/\\\(([\s\S]*?)\\\)/g, (_, math) => {
    try {
      return katex.renderToString(math.trim(), {
        displayMode: false,
        throwOnError: false,
      });
    } catch {
      return `<span class="text-red-500">[Math Error]</span>`;
    }
  });

  return result;
}
