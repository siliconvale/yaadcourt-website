export type CreditsInlinePart =
  | { type: 'text'; text: string }
  | { type: 'bold'; text: string }
  | { type: 'link'; text: string; href: string }

export type CreditsBlock =
  | { type: 'heading'; level: 1 | 2; text: string }
  | { type: 'paragraph'; parts: CreditsInlinePart[] }
  | { type: 'list'; items: CreditsInlinePart[][] }

const LINK_RE = /\[([^\]]+)\]\((?:<([^>\n]+)>|([^)\s]+))\)/g
const INLINE_RE = /(\*\*[^*]+\*\*|\[([^\]]+)\]\((?:<([^>\n]+)>|([^)\s]+))\))/g

/** Extract every markdown link in document order, including angle-bracket destinations. */
export function extractMarkdownLinks(
  markdown: string,
): Array<{ text: string; href: string }> {
  const links: Array<{ text: string; href: string }> = []
  LINK_RE.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = LINK_RE.exec(markdown)) !== null) {
    links.push({
      text: match[1] ?? '',
      href: match[2] ?? match[3] ?? '',
    })
  }
  return links
}

export function parseInlineMarkdown(text: string): CreditsInlinePart[] {
  const parts: CreditsInlinePart[] = []
  INLINE_RE.lastIndex = 0
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = INLINE_RE.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ type: 'text', text: text.slice(lastIndex, match.index) })
    }

    const token = match[0]
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push({ type: 'bold', text: token.slice(2, -2) })
    } else {
      parts.push({
        type: 'link',
        text: match[2] ?? '',
        href: match[3] ?? match[4] ?? '',
      })
    }

    lastIndex = match.index + token.length
  }

  if (lastIndex < text.length) {
    parts.push({ type: 'text', text: text.slice(lastIndex) })
  }

  return parts.length > 0 ? parts : [{ type: 'text', text }]
}

/** Parse the credits markdown into typed blocks. Keeps list items and wording exact. */
export function parseCreditsMarkdown(markdown: string): CreditsBlock[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks: CreditsBlock[] = []
  let listItems: CreditsInlinePart[][] | null = null

  const flushList = () => {
    if (listItems && listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems })
    }
    listItems = null
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd()
    const trimmed = line.trim()

    if (!trimmed) {
      flushList()
      continue
    }

    if (trimmed.startsWith('## ')) {
      flushList()
      blocks.push({ type: 'heading', level: 2, text: trimmed.slice(3) })
      continue
    }

    if (trimmed.startsWith('# ')) {
      flushList()
      blocks.push({ type: 'heading', level: 1, text: trimmed.slice(2) })
      continue
    }

    if (trimmed.startsWith('- ')) {
      if (!listItems) listItems = []
      listItems.push(parseInlineMarkdown(trimmed.slice(2)))
      continue
    }

    flushList()
    blocks.push({ type: 'paragraph', parts: parseInlineMarkdown(trimmed) })
  }

  flushList()
  return blocks
}
