import type { Node } from '@markdoc/markdoc';

function textOf(node: Node): string {
  if (node.type === 'text') return String(node.attributes.content ?? '');
  if (node.type === 'softbreak' || node.type === 'hardbreak') return ' ';
  return node.children.map(textOf).join('');
}

/**
 * Meta description for a post that has none in the CMS: the first full
 * paragraph of the body, cut at a word boundary. Short paragraphs, such as the
 * "Products: ..." lines that open a case study, are skipped.
 */
export function excerpt(node: Node, maxLength = 160): string | undefined {
  const text = node.children
    .filter((n) => n.type === 'paragraph')
    .map((n) => textOf(n).replace(/\s+/g, ' ').trim())
    .find((t) => t.length >= 100);
  if (!text || text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.]+$/, '') + '…';
}
