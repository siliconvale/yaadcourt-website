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
      <path d="M16.92 11.82c-.1-.05-.2-.1-.31-.14a5.55 5.55 0 0 0-.09-1.27 3.67 3.67 0 0 0-1.27-2.37 4.46 4.46 0 0 0-2.93-1.03c-1.16 0-2.14.34-2.9 1.02a3.6 3.6 0 0 0-1.14 2.56c0 .95.33 1.73.97 2.3a3.2 3.2 0 0 0 2.2.87c.53 0 1.02-.1 1.46-.3.12.07.24.14.35.22a3.1 3.1 0 0 1 .66.55 1.7 1.7 0 0 1 .34.98c0 .48-.18.88-.53 1.2s-.82.48-1.41.48c-.84 0-1.5-.25-1.95-.74-.32-.35-.5-.72-.58-1.16H8.2c.08.86.4 1.57.97 2.13.82.8 1.98 1.2 3.45 1.2 1.37 0 2.45-.36 3.21-1.07.76-.71 1.15-1.64 1.15-2.76 0-.72-.18-1.35-.53-1.89a3.4 3.4 0 0 0-1.53-1.29zm-2.52-.9c-.17.1-.37.18-.6.25-.14.04-.36.09-.66.14a7.7 7.7 0 0 1-.87.1c-.87 0-1.53-.18-1.97-.53-.32-.26-.48-.61-.48-1.05 0-.5.2-.91.59-1.23.4-.32.93-.48 1.6-.48.76 0 1.35.22 1.77.65.3.31.48.72.54 1.22.03.3.02.58-.02.83h.1zM12.19.5C5.86.52.66 5.76.64 12.1v.05c0 2.24.65 4.34 1.77 6.12l.1.15-.6 3.57a.63.63 0 0 0 .77.74l3.7-.98.14.08A11.45 11.45 0 0 0 12.19 23.5h.05c6.33-.02 11.53-5.26 11.55-11.6v-.05C23.77 5.52 18.53.52 12.19.5zm.05 21.12h-.04a9.58 9.58 0 0 1-4.84-1.31l-.3-.18-1.9.5.5-1.83-.2-.32a9.56 9.56 0 0 1-1.46-5.12v-.04c.02-5.3 4.34-9.6 9.65-9.58h.04c5.3.02 9.6 4.34 9.58 9.65v.04c-.02 5.3-4.34 9.6-9.65 9.58z" />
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
