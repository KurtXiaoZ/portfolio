import { Fragment, type CSSProperties } from 'react';
import {
  createHighlighterCore,
  type ThemedTokenWithVariants,
} from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import tsx from 'shiki/langs/tsx.mjs';
import typescript from 'shiki/langs/typescript.mjs';
import darkPlus from 'shiki/themes/dark-plus.mjs';
import lightPlus from 'shiki/themes/light-plus.mjs';

const highlighter = createHighlighterCore({
  langs: [typescript, tsx],
  themes: [lightPlus, darkPlus],
  engine: createJavaScriptRegexEngine(),
});

type CodeLanguage = 'typescript' | 'tsx';

export async function highlightTypeScript(
  source: string,
  language: CodeLanguage = 'typescript',
) {
  return (await highlighter).codeToTokensWithThemes(source, {
    lang: language,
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

export async function CodeSyntax({
  children,
  language = 'typescript',
}: {
  children: string;
  language?: CodeLanguage;
}) {
  const lines = await highlightTypeScript(children, language);

  return lines.map((tokens, index) => (
    <Fragment key={index}>
      <CodeTokens tokens={tokens} />
      {index < lines.length - 1 ? '\n' : ''}
    </Fragment>
  ));
}
