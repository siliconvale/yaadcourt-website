import type { SocialPlatformId } from '../data/content'

interface IconProps {
  className?: string
}

export function YouTubeIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.8 15.5v-7L15.8 12l-6 3.5z" />
    </svg>
  )
}

export function XIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.5l-5.1-6.7L5.7 22H2.6l7.3-8.3L1 2h6.7l4.6 6.1L18.9 2zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20z" />
    </svg>
  )
}

export function TikTokIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M19.6 7.2a6.3 6.3 0 0 1-3.7-1.2v8.1a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.9a3 3 0 1 0 2.1 2.9V2.5h2.9a6.3 6.3 0 0 0 3.7 3.5v1.2z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11.2 1.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM12 7.2A4.8 4.8 0 1 1 12 16.8 4.8 4.8 0 0 1 12 7.2zm0 2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z" />
    </svg>
  )
}

export function ThreadsIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.2 2.2c-3.6 0-6.4 1.5-6.4 5.1 0 2.2 1.1 3.7 3.1 4.5-1.4.7-2.2 1.9-2.2 3.4 0 2.5 2.1 4.2 5.4 4.2 3.6 0 5.9-1.9 5.9-5.1V9.8c1 .5 1.9.7 3 .7V8c-1.1 0-2.1-.3-3-.9V5.4c0-1.9 1.1-3.2 3-3.2h.2V0h-.3c-2.7 0-4.6 1.4-5.1 3.6-.6-.9-1.7-1.4-3.6-1.4zm.1 2.1c1.1 0 1.9.4 2.3 1.1v4.4c-.6.3-1.3.4-2.1.4-1.7 0-2.7-.8-2.7-2.3 0-1.6 1.1-3.6 2.5-3.6zm.2 8.1c1.1 0 2.1-.2 2.9-.6v1.7c0 1.8-1.1 3-3.1 3-1.7 0-2.7-.8-2.7-2.1 0-1.1.8-2 2.9-2z" />
    </svg>
  )
}

export function FacebookIcon({ className = 'h-14 w-14' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M22.7 12a10.7 10.7 0 1 0-12.4 10.5v-7.4H7.7V12h2.6V9.8c0-2.6 1.5-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 3.1h-2.4v7.4A10.7 10.7 0 0 0 22.7 12z" />
    </svg>
  )
}

export function SocialPlatformIcon({
  id,
  className,
}: {
  id: SocialPlatformId
  className?: string
}) {
  switch (id) {
    case 'youtube':
      return <YouTubeIcon className={className} />
    case 'x':
      return <XIcon className={className} />
    case 'tiktok':
      return <TikTokIcon className={className} />
    case 'instagram':
      return <InstagramIcon className={className} />
    case 'threads':
      return <ThreadsIcon className={className} />
    case 'facebook':
      return <FacebookIcon className={className} />
  }
}
