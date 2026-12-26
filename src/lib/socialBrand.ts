import type { SocialPlatformId } from '../data/content'

export const SOCIAL_BRAND: Record<
  SocialPlatformId,
  {
    iconClass: string
    ctaClass: string
    glow: string
    bar: string
  }
> = {
  youtube: {
    iconClass: 'text-[#FF0000]',
    ctaClass: 'bg-[#FF0000] text-white hover:bg-[#cc0000]',
    glow: 'bg-[#FF0000]/15',
    bar: 'bg-[#FF0000]',
  },
  x: {
    iconClass: 'text-ink',
    ctaClass: 'bg-ink text-studio-deep hover:bg-white',
    glow: 'bg-white/10',
    bar: 'bg-ink',
  },
  tiktok: {
    iconClass: 'text-[#00F2EA]',
    ctaClass:
      'bg-gradient-to-r from-[#00F2EA] to-[#FF0050] text-studio-deep hover:brightness-110',
    glow: 'bg-[#FF0050]/15',
    bar: 'bg-gradient-to-b from-[#00F2EA] to-[#FF0050]',
  },
  instagram: {
    iconClass: 'text-[#DD2A7B]',
    ctaClass:
      'bg-[linear-gradient(135deg,#F58529_0%,#DD2A7B_50%,#8134AF_100%)] text-white hover:brightness-110',
    glow: 'bg-[#DD2A7B]/18',
    bar: 'bg-[linear-gradient(180deg,#F58529_0%,#DD2A7B_50%,#8134AF_100%)]',
  },
  threads: {
    iconClass: 'text-ink',
    ctaClass: 'bg-ink text-studio-deep hover:bg-white',
    glow: 'bg-white/10',
    bar: 'bg-ink',
  },
  facebook: {
    iconClass: 'text-[#1877F2]',
    ctaClass: 'bg-[#1877F2] text-white hover:bg-[#1460c4]',
    glow: 'bg-[#1877F2]/18',
    bar: 'bg-[#1877F2]',
  },
}
