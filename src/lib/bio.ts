export type BioToken =
  | { kind: 'text'; value: string }
  | { kind: 'zh'; value: string }
  | { kind: 'link'; label: string; url: string };

/**
 * Split a biography paragraph into plain text, Chinese-character runs
 * (rendered as `<span lang="zh">`) and Markdown-style external links
 * `[label](https://…)`. Keeping the markup in the data file means a future
 * CMS can store the same strings.
 */
const BIO_PATTERN = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|([\u3400-\u9fff]+)/g;

export function bioTokens(paragraph: string): BioToken[] {
  const tokens: BioToken[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(BIO_PATTERN)) {
    const index = match.index ?? 0;
    if (index > last) {
      tokens.push({ kind: 'text', value: paragraph.slice(last, index) });
    }
    if (match[1] !== undefined && match[2] !== undefined) {
      tokens.push({ kind: 'link', label: match[1], url: match[2] });
    } else if (match[3] !== undefined) {
      tokens.push({ kind: 'zh', value: match[3] });
    }
    last = index + match[0].length;
  }
  if (last < paragraph.length) {
    tokens.push({ kind: 'text', value: paragraph.slice(last) });
  }
  return tokens;
}
