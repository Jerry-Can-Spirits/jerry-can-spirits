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
    description: 'Co-founder headshot for editorial use. Credit: Jerry Can Spirits.',
    previewImage: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/1a3a3fdd-fdd8-482c-2088-660df51c6c00/public',
    previewAlt: 'Dan Freeman, Co-Founder & Director',
    formats: [
      { label: 'PNG', url: '/api/media-download/?id=1a3a3fdd-fdd8-482c-2088-660df51c6c00&format=png&filename=dan-freeman-headshot.png' },
      { label: 'JPG', url: '/api/media-download/?id=1a3a3fdd-fdd8-482c-2088-660df51c6c00&format=jpeg&filename=dan-freeman-headshot.jpg' },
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

export const PRODUCT_PHOTOS: PhotoDownload[] = [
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

// Trade accounts get the press photographs plus venue pictures.
export const TRADE_PHOTOS: PhotoDownload[] = [
  ...PRODUCT_PHOTOS,
  {
    src: 'https://imagedelivery.net/T4IfqPfa6E-8YtW8Lo02gQ/dfca9cf4-3648-4918-c3f7-885e8086a300/public',
    alt: 'A bottle of Expedition Spiced on a bar at night, lit red, with the label facing the camera',
    title: 'Bottle on the bar',
    downloads: [
      { label: 'PNG', url: '/api/media-download/?id=dfca9cf4-3648-4918-c3f7-885e8086a300&format=png&filename=expedition-spiced-on-the-bar.png' },
      { label: 'JPG', url: '/api/media-download/?id=dfca9cf4-3648-4918-c3f7-885e8086a300&format=jpeg&filename=expedition-spiced-on-the-bar.jpg' },
    ],
  },
]
