import { Fragment, type CSSProperties } from 'react';
import {
  createHighlighterCore,
  type ThemedTokenWithVariants,
} from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import typescript from 'shiki/langs/typescript.mjs';
import darkPlus from 'shiki/themes/dark-plus.mjs';
import lightPlus from 'shiki/themes/light-plus.mjs';

const highlighter = createHighlighterCore({
  langs: [typescript],
  themes: [lightPlus, darkPlus],
  engine: createJavaScriptRegexEngine(),
});

export async function highlightTypeScript(source: string) {
  return (await highlighter).codeToTokensWithThemes(source, {
    lang: 'typescript',
    themes: { light: 'light-plus', dark: 'dark-plus' },
  });
}

export function CodeTokens({ tokens }: { tokens: ThemedTokenWithVariants[] }) {
  return tokens.map((token) => (
    <span
      className="text-[color:var(--code-light)] dark:text-[color:var(--code-dark)]"
      key={token.offset}
      style={
        {
          '--code-light': token.variants.light.color,
          '--code-dark': token.variants.dark.color,
        } as CSSProperties
      }
    >
      {token.content}
    </span>
  ));
}

export async function CodeSyntax({ children }: { children: string }) {
  const lines = await highlightTypeScript(children);

  return lines.map((tokens, index) => (
    <Fragment key={index}>
      <CodeTokens tokens={tokens} />
      {index < lines.length - 1 ? '\n' : ''}
    </Fragment>
  ));
}
