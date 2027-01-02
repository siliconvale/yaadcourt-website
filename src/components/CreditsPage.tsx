import type { CreditsPage } from '../data/credits'
import type { CreditsBlock, CreditsInlinePart } from '../lib/creditsMarkdown'

function CreditsInline({ parts }: { parts: CreditsInlinePart[] }) {
  return (
    <>
      {parts.map((part, index) => {
        if (part.type === 'bold') {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.text}
            </strong>
          )
        }

        if (part.type === 'link') {
          return (
            <a
              key={index}
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline-offset-4 transition hover:text-ink hover:underline"
            >
              {part.text}
            </a>
          )
        }

        return <span key={index}>{part.text}</span>
      })}
    </>
  )
}

function CreditsBlocks({ blocks }: { blocks: CreditsBlock[] }) {
  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        if (block.type === 'heading' && block.level === 1) {
          return (
            <h1
              key={`h1-${index}`}
              className="font-display text-[clamp(2.2rem,5.5vw,3.6rem)] uppercase leading-[1.05] text-ink text-balance break-words"
            >
              {block.text}
            </h1>
          )
        }

        if (block.type === 'heading') {
          return (
            <h2
              key={`h2-${index}`}
              className="pt-4 font-display text-3xl uppercase leading-tight text-ink break-words sm:text-4xl"
            >
              {block.text}
            </h2>
          )
        }

        if (block.type === 'paragraph') {
          return (
            <p
              key={`p-${index}`}
              className="text-lg leading-relaxed text-ink break-words"
            >
              <CreditsInline parts={block.parts} />
            </p>
          )
        }

        return (
          <ul key={`list-${index}`} className="space-y-4">
            {block.items.map((item, itemIndex) => (
              <li
                key={`item-${index}-${itemIndex}`}
                className="flex gap-3 text-lg leading-relaxed text-ink break-words"
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/80"
                />
                <span>
                  <CreditsInline parts={item} />
                </span>
              </li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}

export function CreditsPageView({ page }: { page: CreditsPage }) {
  return (
    <article className="relative min-w-0 overflow-x-clip bg-studio-deep">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px gold-rule opacity-70" />
      <div className="mx-auto max-w-3xl min-w-0 px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <CreditsBlocks blocks={page.blocks} />
      </div>
    </article>
  )
}
