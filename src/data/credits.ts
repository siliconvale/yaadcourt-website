import {
  extractMarkdownLinks,
  parseCreditsMarkdown,
  type CreditsBlock,
} from '../lib/creditsMarkdown'
import ep4CreditsMarkdown from '../../credits-source/ep4-full-credits-page.md?raw'

export interface CreditsPage {
  slug: string
  path: string
  title: string
  description: string
  seoTitle: string
  seoDescription: string
  markdown: string
  blocks: CreditsBlock[]
  links: Array<{ text: string; href: string }>
}

function buildCreditsPage(slug: string, markdown: string): CreditsPage {
  const blocks = parseCreditsMarkdown(markdown)
  const h1 = blocks.find((block) => block.type === 'heading' && block.level === 1)
  const intro = blocks.find((block) => block.type === 'paragraph')
  const title =
    h1 && h1.type === 'heading'
      ? h1.text
      : 'Yaad Court Credits'
  const description =
    intro && intro.type === 'paragraph'
      ? intro.parts.map((part) => part.text).join('')
      : title

  return {
    slug,
    path: `/credits/${slug}`,
    title,
    description,
    seoTitle: title,
    seoDescription: description,
    markdown,
    blocks,
    links: extractMarkdownLinks(markdown),
  }
}

export const CREDITS_PAGES: CreditsPage[] = [
  buildCreditsPage('episode-4', ep4CreditsMarkdown),
]

export function getCreditsPageBySlug(slug: string): CreditsPage | undefined {
  return CREDITS_PAGES.find((page) => page.slug === slug)
}

export function listCreditsPaths(): string[] {
  return CREDITS_PAGES.map((page) => page.path)
}

export function creditsPath(slug: string): string {
  return `/credits/${slug}`
}
