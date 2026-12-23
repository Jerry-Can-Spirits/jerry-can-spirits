// Every downloadable logo and photograph, once. The media page and the trade
// portal both read this file, so a venue and a journalist are handed the same
// version of each asset. When the brand refresh lands, change it here.
// Downloads go through /api/media-download, which holds the allowlist of image ids.

export interface DownloadFormat {
  label: string
  url: string
}

export interface LogoDownload {
  title: string
  description?: string
  previewImage: string
  previewAlt: string
  darkBackground?: boolean
  formats: DownloadFormat[]
}

export interface PhotoDownload {
  src: string
  alt: string
  title: string
  downloads: DownloadFormat[]
}

export const LOGO_DOWNLOADS: LogoDownload[] = [
  {
    title: 'Primary Logo',
    description: 'Main brand logo for light/neutral backgrounds',
    previewImage: '/images/Logo.webp',
    previewAlt: 'Jerry Can Spirits® Primary Logo',
    darkBackground: true,
    formats: [
      { label: 'PNG', url: '/media-kit/logos/Jerry%20Can%20Spirits%20Logo.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-logo-webp&format=jpeg&filename=jerry-can-spirits-logo.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-logo-webp&format=webp&filename=jerry-can-spirits-logo.webp' },
    ],
  },
  {
    title: 'Footer/Etched Logo',
    description: 'Etched variant for dark backgrounds',
    previewImage: '/images/logo-etch.webp',
    previewAlt: 'Jerry Can Spirits® Etched Logo',
    darkBackground: true,
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=images-logo-etch-webp&format=png&filename=jerry-can-spirits-logo-etch.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-logo-etch-webp&format=jpeg&filename=jerry-can-spirits-logo-etch.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-logo-etch-webp&format=webp&filename=jerry-can-spirits-logo-etch.webp' },
    ],
  },
  {
    title: 'British Veteran Owned (Standard)',
    description: 'Certification badge - standard colors',
    previewImage: '/images/British-Veteran-Owned-Logo-Standard.png',
    previewAlt: 'British Veteran Owned Logo',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=images-british-veteran-owned-logo-standard-png&format=png&filename=british-veteran-owned-standard.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-british-veteran-owned-logo-standard-png&format=jpeg&filename=british-veteran-owned-standard.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-british-veteran-owned-logo-standard-png&format=webp&filename=british-veteran-owned-standard.webp' },
    ],
  },
  {
    title: 'British Veteran Owned (White)',
    description: 'Certification badge - white variant',
    previewImage: '/images/British-Veteran-Owned-Logo-White.png',
    previewAlt: 'British Veteran Owned Logo White',
    darkBackground: true,
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=images-british-veteran-owned-logo-white-png&format=png&filename=british-veteran-owned-white.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-british-veteran-owned-logo-white-png&format=jpeg&filename=british-veteran-owned-white.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-british-veteran-owned-logo-white-png&format=webp&filename=british-veteran-owned-white.webp' },
    ],
  },
  {
    title: 'British Veteran Owned (Black)',
    description: 'Certification badge - black variant',
    previewImage: '/images/British-Veteran-Owned-Logo-Black.png',
    previewAlt: 'British Veteran Owned Logo Black',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=images-british-veteran-owned-logo-black-png&format=png&filename=british-veteran-owned-black.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-british-veteran-owned-logo-black-png&format=jpeg&filename=british-veteran-owned-black.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-british-veteran-owned-logo-black-png&format=webp&filename=british-veteran-owned-black.webp' },
    ],
  },
  {
    title: 'Armed Forces Covenant',
    description: 'AFC signatory badge',
    previewImage: '/images/AFC_Banner__PNG_.png',
    previewAlt: 'Armed Forces Covenant Banner',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=images-afc_banner__png_-png&format=png&filename=armed-forces-covenant.png' },
      { label: 'JPG', url: '/api/media-download/?id=images-afc_banner__png_-png&format=jpeg&filename=armed-forces-covenant.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=images-afc_banner__png_-png&format=webp&filename=armed-forces-covenant.webp' },
    ],
  },
  {
    title: 'Trust A Veteran',
    description: 'Trust A Veteran membership logo',
    previewImage: '/images/partners/trust-a-veteran.png',
    previewAlt: 'Trust A Veteran Logo',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=4e7099a3-a0cb-48a5-d489-edd3d4bca100&format=png&filename=trust-a-veteran.png' },
      { label: 'JPG', url: '/api/media-download/?id=4e7099a3-a0cb-48a5-d489-edd3d4bca100&format=jpeg&filename=trust-a-veteran.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=4e7099a3-a0cb-48a5-d489-edd3d4bca100&format=webp&filename=trust-a-veteran.webp' },
    ],
  },
  {
    title: 'IWSC 2026 Silver Medal',
    description: 'Awarded to Expedition Spiced Rum and cola, judged with Franklin and Sons. Artwork used under IWSC licence.',
    previewImage: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/2f7661db-3571-44d1-ee15-8bbd3c3cfd00/public',
    previewAlt: 'IWSC 2026 Silver Medal',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=2f7661db-3571-44d1-ee15-8bbd3c3cfd00&format=png&filename=iwsc-2026-silver-rum-and-cola.png' },
      { label: 'JPG', url: '/api/media-download/?id=2f7661db-3571-44d1-ee15-8bbd3c3cfd00&format=jpeg&filename=iwsc-2026-silver-rum-and-cola.jpg' },
    ],
  },
  {
    title: 'IWSC 2026 Bronze Medal',
    description: 'Awarded to Expedition Spiced Rum. Artwork used under IWSC licence.',
    previewImage: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/863f3ff8-7252-477f-9627-a805f6c6a100/public',
    previewAlt: 'IWSC 2026 Bronze Medal',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=863f3ff8-7252-477f-9627-a805f6c6a100&format=png&filename=iwsc-2026-bronze-expedition-spiced.png' },
      { label: 'JPG', url: '/api/media-download/?id=863f3ff8-7252-477f-9627-a805f6c6a100&format=jpeg&filename=iwsc-2026-bronze-expedition-spiced.jpg' },
    ],
  },
  {
    title: 'Dan Freeman',
    description: 'Founder headshot for editorial use. Credit: L Barsby Photography for Jerry Can Spirits.',
    previewImage: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/shoot-2026-12/h1-dan-head-and-shoulders-01/trim=0;1324;0;500',
    previewAlt: 'Dan Freeman, Co-Founder & Director',
    formats: [
      { label: 'JPG', url: '/api/media-download/?id=shoot-2026-12/h1-dan-head-and-shoulders-01&format=jpeg&filename=dan-freeman-headshot.jpg' },
    ],
  },
  {
    title: 'Rhys Williams',
    description: 'Co-founder headshot for editorial use. Credit: Jerry Can Spirits.',
    previewImage: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/bcacb452-4f56-4676-b4c8-ac6afa7c1e00/public',
    previewAlt: 'Rhys Williams, Co-Founder & Strategic Advisor',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=bcacb452-4f56-4676-b4c8-ac6afa7c1e00&format=png&filename=rhys-williams-headshot.png' },
      { label: 'JPG', url: '/api/media-download/?id=bcacb452-4f56-4676-b4c8-ac6afa7c1e00&format=jpeg&filename=rhys-williams-headshot.jpg' },
    ],
  },
]

// The marks a venue may use. Partner marks, medal artwork under licence and
// headshots stay on the media page only.
const TRADE_LOGO_TITLES = new Set([
  'Primary Logo',
  'Footer/Etched Logo',
  'British Veteran Owned (Standard)',
  'British Veteran Owned (White)',
  'British Veteran Owned (Black)',
])

export const TRADE_LOGO_DOWNLOADS = LOGO_DOWNLOADS.filter((a) => TRADE_LOGO_TITLES.has(a.title))

// The December 2026 shoot by L Barsby Photography. Full-size frames are
// around 20 megapixels, so they are offered as JPG only: a PNG of one would
// run to tens of megabytes through the download route.
const SHOOT = [
  ['a1-bottle-straight-on-light-01', 'Bottle, front, light background', 'Expedition Spiced Rum bottle, front view, on a light background'],
  ['a8-bottle-dark-background-01', 'Bottle, front, dark background', 'Expedition Spiced Rum bottle, front view, on a dark background'],
  ['a5-back-label-light-01', 'Back label', 'The back label of Expedition Spiced Rum'],
  ['a10-gift-box-01', 'Gift box', 'Expedition Spiced Rum in its gift box'],
  ['x-bottle-and-jigger-02', 'Bottle and jigger', 'A bottle of Expedition Spiced Rum and a jigger on a bar'],
  ['c1-rum-and-cola-with-bottle-01', 'Spiced rum and cola', 'Expedition Spiced Rum and cola in an etched highball, the bottle beside it'],
  ['c3-storm-and-spice-04', 'Storm & Spice', 'A Storm & Spice beside a bottle of Expedition Spiced Rum on the bar'],
  ['c5-old-standard-with-bottle-04', 'The Old Standard', 'The Old Standard in an etched tumbler beside a bottle of Expedition Spiced Rum'],
] as const

// The shoot was in a venue that does not stock us. Where its menus or wall art
// reach the frame they are trimmed off (Cloudflare trim, in source pixels:
// top;right;bottom;left), so no picture suggests a stockist we do not have.
// The download route applies the same crop.
export const SHOOT_CROPS: Record<string, string> = {
  'shoot-2026-12/a10-gift-box-01': 'trim=0;0;0;1750',
  'shoot-2026-12/c3-storm-and-spice-04': 'trim=0;200;0;0',
  'shoot-2026-12/h1-dan-head-and-shoulders-01': 'trim=0;1324;0;500',
}

export const SHOOT_PHOTO_IDS = [
  'shoot-2026-12/h1-dan-head-and-shoulders-01',
  ...SHOOT.map(([slug]) => `shoot-2026-12/${slug}`),
]

const SHOOT_PHOTOS: PhotoDownload[] = SHOOT.map(([slug, title, alt]) => ({
  src: `https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/shoot-2026-12/${slug}/${SHOOT_CROPS[`shoot-2026-12/${slug}`] ?? 'public'}`,
  alt,
  title,
  downloads: [{ label: 'JPG', url: `/api/media-download/?id=shoot-2026-12/${slug}&format=jpeg&filename=expedition-spiced-${slug.replace(/^[a-z]\d*-/, '').replace(/-\d+$/, '')}.jpg` }],
}))

export const PRODUCT_PHOTOS: PhotoDownload[] = [
  ...SHOOT_PHOTOS,
  {
    src: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/beed84d3-c77d-4ecf-c85f-29719bdea000/public',
    alt: 'Expedition Spiced Rum bottle, professional product photography',
    title: 'Expedition Spiced Rum: product shot 1',
    downloads: [
      { label: 'PNG', url: '/api/media-download/?id=beed84d3-c77d-4ecf-c85f-29719bdea000&format=png&filename=expedition-spiced-rum-shot-1.png' },
      { label: 'JPG', url: '/api/media-download/?id=beed84d3-c77d-4ecf-c85f-29719bdea000&format=jpeg&filename=expedition-spiced-rum-shot-1.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=beed84d3-c77d-4ecf-c85f-29719bdea000&format=webp&filename=expedition-spiced-rum-shot-1.webp' },
    ],
  },
  {
    src: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/fffd5ce1-6411-4ab4-6c32-aacf2caa1700/public',
    alt: 'Expedition Spiced Rum bottle, professional product photography',
    title: 'Expedition Spiced Rum: product shot 2',
    downloads: [
      { label: 'PNG', url: '/api/media-download/?id=fffd5ce1-6411-4ab4-6c32-aacf2caa1700&format=png&filename=expedition-spiced-rum-shot-2.png' },
      { label: 'JPG', url: '/api/media-download/?id=fffd5ce1-6411-4ab4-6c32-aacf2caa1700&format=jpeg&filename=expedition-spiced-rum-shot-2.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=fffd5ce1-6411-4ab4-6c32-aacf2caa1700&format=webp&filename=expedition-spiced-rum-shot-2.webp' },
    ],
  },
  {
    src: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/8ad4c4c5-6c38-4342-c42a-652af5529f00/public',
    alt: 'Expedition Spiced Rum bottle, professional product photography',
    title: 'Expedition Spiced Rum: product shot 3',
    downloads: [
      { label: 'PNG', url: '/api/media-download/?id=8ad4c4c5-6c38-4342-c42a-652af5529f00&format=png&filename=expedition-spiced-rum-shot-3.png' },
      { label: 'JPG', url: '/api/media-download/?id=8ad4c4c5-6c38-4342-c42a-652af5529f00&format=jpeg&filename=expedition-spiced-rum-shot-3.jpg' },
      { label: 'WebP', url: '/api/media-download/?id=8ad4c4c5-6c38-4342-c42a-652af5529f00&format=webp&filename=expedition-spiced-rum-shot-3.webp' },
    ],
  },
]

// Trade accounts get the same photographs; the bar and serve shots in the
// shoot are the venue pictures.
export const TRADE_PHOTOS: PhotoDownload[] = PRODUCT_PHOTOS
