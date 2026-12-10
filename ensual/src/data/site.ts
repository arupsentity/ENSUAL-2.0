export const SITE = {
  name: 'Ensual',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://ensual.in').replace(/\/$/, ''),
  positioning: 'A Top 1% Growth Agency',
  tagline: 'Commercial Growth with Right Performance',
  description:
    'Ensual is a growth agency for brands in India, the UAE and the Middle East. We find what is holding growth back, fix where marketing spend underperforms and build a measurable route to revenue across paid media, search, marketplaces and quick commerce.',
  founded: 2019,
  founder: 'Arup Mukherjee',
  phone: '+91 8160263071',
  phoneHref: 'tel:+918160263071',
  email: 'connect@ensual.in',
  address: {
    locality: 'Surat',
    region: 'Gujarat',
    postalCode: '395009',
    country: 'IN',
  },
  blog: 'https://blog.ensual.in/',
  markets: ['India', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Oman', 'Bahrain', 'Kuwait'],
  /** Only profiles set through NEXT_PUBLIC_SOCIAL_* are shown. No placeholder URLs. */
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || '',
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '',
    x: process.env.NEXT_PUBLIC_SOCIAL_X || '',
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || '',
  },
}

/** true in `next dev`. Sample and unverified content is only visible here. */
export const IS_DEV = process.env.NODE_ENV === 'development'

export const NAV: { label: string; to: string; mega?: boolean; external?: boolean }[] = [
  { label: 'Services', to: '/services', mega: true },
  { label: 'Media Planner', to: '/media-planner' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'About', to: '/about' },
  { label: 'Blog', to: 'https://blog.ensual.in/', external: true },
]

export const img = (id: string, w = 1600, q = 72) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

/** Licensed photography (Unsplash License). Treated in CSS with .img-treat for a consistent tone. */
export const PHOTOS = {
  towers: '1486406146926-c627a92ad1ab',
  towersDark: '1511818966892-d7d671e672a2',
  architecture: '1487958449943-2429e8be8625',
  interiorLiving: '1600607687939-ce8a6c25118c',
  interiorChair: '1618221195710-dd6b41faaea6',
  interiorRoom: '1493809842364-78817add7ffb',
  houseModern: '1600566753190-17f0baa2a6c3',
  houseFacade: '1600585154340-be6161a56a0c',
  warehouse: '1586528116311-ad8dd3c8310d',
  warehouseAisle: '1553413077-190dd305871c',
  grocery: '1578916171728-46686eac8d58',
  groceryAisle: '1604719312566-8912e9227c6a',
  shoppingBags: '1607082348824-0a96f2a4b9da',
  fashionRack: '1567401893414-76b7b1e5a7a5',
  fashionEditorial: '1515886657613-9f3515b0c78f',
  wellnessBottle: '1608571423902-eed4a5ad8108',
  electronicsDesk: '1550009158-9ebf69173e03',
  headphones: '1505740420928-5e560c06d30e',
  watch: '1523275335684-37898b6baf30',
  sneaker: '1542291026-7eec264c27ff',
  techLab: '1581091226825-a6a2a5aee158',
  circuit: '1518770660439-4636190af475',
  code: '1555066931-4365d14bab8c',
  codeScreen: '1487058792275-0ad4aaf24ca7',
  analytics: '1460925895917-afdab827c52f',
  workspace: '1520607162513-77705c0f0d4a',
  workspaceCalm: '1496181133206-80ce9b88a853',
  officeInterior: '1497366216548-37526070297c',
  officeLight: '1497366811353-6870744d04b2',
  storeFront: '1441986300917-64674bd600d8',
  techWork: '1519389950473-47ba0277781c',
  studio: '1504384308090-c894fdcc538d',
} as const
