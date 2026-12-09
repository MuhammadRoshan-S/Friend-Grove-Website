/**
 * ============================================================================
 * Friend Grove — Site Configuration
 * Update `pwaUrl` below whenever you deploy or change your live Friend Grove URL.
 * ============================================================================
 */

export interface FilmChapter {
  id: string;
  num: string;
  title: string;
  caption: string;
  time: number;
  endTime: number;
}

export interface StudioArtifact {
  id: string;
  num: string;
  label: string;
  title: string;
  description: string;
  specs: string[];
  mediaType: 'image' | 'video';
  src: string;
  poster?: string;
  framedStyle?: 'cover' | 'contain-tall' | 'contain-relic';
}

export interface SanctuaryStat {
  id: string;
  figure: string;
  title: string;
  caption: string;
  variant: 'olive' | 'parchment' | 'reticle';
}

export interface GiftPreset {
  id: 'truffle' | 'roses' | 'cake';
  name: string;
  price: string;
  img: string;
  badge?: string;
}

export interface LanternMode {
  id: string;
  label: string;
  sub: string;
}

export interface PrivacyItem {
  key: string;
  highlight: string;
  detail: string;
}

export type PlatformId = 'ios' | 'android' | 'desktop';

export interface InstallStep {
  num: string;
  prefix: string;
  emphasis: string;
  suffix: string;
  secondEmphasis?: string;
  tail?: string;
}

export const SITE_CONFIG = {
  appName: 'Friend Grove',
  tagline: 'Circle close. Wish on time. Keep forever.',
  /**
   * Replace with your live deployed Friend Grove PWA URL:
   */
  pwaUrl: 'https://friend-grove.vercel.app',
  videoFile: './assets/video/friend-grove-promo.mp4',
  videoPoster: './assets/video/promo-poster.jpg',
  videoDurationSeconds: 110.65,
} as const;

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'opening',
    num: '01',
    title: 'A Quiet Sanctuary',
    caption: 'Designed for the few friendships that truly endure.',
    time: 0,
    endTime: 26.6,
  },
  {
    id: 'circle',
    num: '02',
    title: 'Inner Circle',
    caption: 'Eight closest friends on glowing golden branches, plus four custom groups.',
    time: 26.6,
    endTime: 38.9,
  },
  {
    id: 'chat',
    num: '03',
    title: 'Private Chat',
    caption: 'Forged 3D brass medallions opening into end-to-end encrypted conversations.',
    time: 38.9,
    endTime: 54.9,
  },
  {
    id: 'wishtree',
    num: '04',
    title: '15-Day Wish Tree',
    caption: 'Upcoming birthdays bloom automatically, with wishes scheduled for midnight.',
    time: 54.9,
    endTime: 70.4,
  },
  {
    id: 'gifting',
    num: '05',
    title: 'Curated Gifting',
    caption: 'Real luxury gifts delivered across India with PIN verification or phone coordination.',
    time: 70.4,
    endTime: 98.4,
  },
  {
    id: 'capsule',
    num: '06',
    title: 'Vault & Capsule',
    caption: 'Golden vine keepsakes, date-locked capsules, and on-device self-custody.',
    time: 98.4,
    endTime: 110.65,
  },
];

export const STUDIO_ARTIFACTS: StudioArtifact[] = [
  {
    id: 'inner-circle',
    num: '01',
    label: 'Inner Circle',
    title: 'Eight closest branches.',
    description:
      'Keep your inner circle intentionally small. Eight forged medallions rest along sculpted golden branches, syncing birthdays and portraits quietly in real time.',
    specs: ['8 Inner Medallions', 'Live Birthday Sync', 'Zero Public Feed'],
    mediaType: 'image',
    src: './assets/img/wreath-studio-1080p.jpg',
    framedStyle: 'cover',
  },
  {
    id: 'custom-groups',
    num: '02',
    label: 'Custom Groups',
    title: 'Four circles that bloom to sixteen.',
    description:
      'Create dedicated worlds for College, Family, Studio, or Travel. Tap any outer medallion and watch sixteen golden branches unfurl in motion.',
    specs: ['4 Custom Circles', 'Up to 64 Friends', 'Private Invites'],
    mediaType: 'video',
    src: './assets/img/cluster-bloom.mp4',
    poster: './assets/img/cluster-studio-1080p.jpg',
    framedStyle: 'cover',
  },
  {
    id: 'wish-tree',
    num: '03',
    label: 'Wish Tree',
    title: 'Never miss a midnight again.',
    description:
      'Every friend whose birthday arrives within fifteen days blooms onto your rotatable 3D Wish Tree. Schedule encrypted voice, photo, or HD video wishes to unlock at 12:00 AM sharp.',
    specs: ['15-Day Horizon', '12:00 AM Auto-Unlock', 'Voice, Photo & Video'],
    mediaType: 'image',
    src: './assets/img/wish-tree-studio.webp',
    framedStyle: 'contain-relic',
  },
  {
    id: 'golden-vine',
    num: '04',
    label: 'Golden Vine',
    title: 'Memories kept apart from chat.',
    description:
      'Birthday wishes and voice keepsakes deserve more than disappearing inside a chat log. Every moment settles permanently along your scroll-reactive Golden Vine.',
    specs: ['Permanent Archive', 'Voice Keepsakes', 'Clutter-Free Timeline'],
    mediaType: 'image',
    src: './assets/img/timeline-vine-lit.webp',
    framedStyle: 'contain-tall',
  },
  {
    id: 'time-capsule',
    num: '05',
    label: 'Time Capsule',
    title: 'Sealed until the future arrives.',
    description:
      'Lock a voice note or reflection inside a 360° brass relic governed by a server clock. Cryptographically sealed — impossible to open a single second early.',
    specs: ['360° Brass Relic', 'Date-Locked Cipher', 'Zero Early Access'],
    mediaType: 'image',
    src: './assets/img/time-capsule-relic.webp',
    framedStyle: 'contain-relic',
  },
];

export const SANCTUARY_STATS: SanctuaryStat[] = [
  {
    id: 'circles',
    figure: '8 + 64',
    title: 'Intentional Scale',
    caption: 'Eight inner-circle medallions paired with four custom circles of sixteen.',
    variant: 'olive',
  },
  {
    id: 'horizon',
    figure: '15',
    title: 'Days Ahead',
    caption: 'Birthdays bloom automatically onto your Wish Tree fifteen days before midnight.',
    variant: 'parchment',
  },
  {
    id: 'cloud',
    figure: '0',
    title: 'Plaintext Stored',
    caption: 'Bytes of readable messages, photos, or wishes ever visible on our servers.',
    variant: 'reticle',
  },
];

export const GIFT_PRESETS: GiftPreset[] = [
  {
    id: 'truffle',
    name: 'Golden Truffle Box',
    price: '₹999',
    img: './assets/img/gift-truffle-box.jpg',
  },
  {
    id: 'roses',
    name: 'Roses & Ferrero Combo',
    price: '₹1,299',
    img: './assets/img/gift-roses-ferrero.jpg',
    badge: 'POPULAR',
  },
  {
    id: 'cake',
    name: 'Celebration Cake Hamper',
    price: '₹1,799',
    img: './assets/img/gift-cake-hamper.jpg',
  },
];

export const SAMPLE_PINS = [
  { city: 'Kochi', pin: '682001' },
  { city: 'Bengaluru', pin: '560001' },
  { city: 'Mumbai', pin: '400001' },
  { city: 'New Delhi', pin: '110001' },
] as const;

export const PIN_PREFIX_MAP: Record<string, [string, string]> = {
  '11': ['New Delhi', 'Delhi'],
  '12': ['Gurugram', 'Haryana'],
  '16': ['Chandigarh', 'Chandigarh'],
  '20': ['Noida', 'Uttar Pradesh'],
  '22': ['Lucknow', 'Uttar Pradesh'],
  '30': ['Jaipur', 'Rajasthan'],
  '38': ['Ahmedabad', 'Gujarat'],
  '40': ['Mumbai', 'Maharashtra'],
  '41': ['Pune', 'Maharashtra'],
  '50': ['Hyderabad', 'Telangana'],
  '56': ['Bengaluru', 'Karnataka'],
  '60': ['Chennai', 'Tamil Nadu'],
  '64': ['Coimbatore', 'Tamil Nadu'],
  '67': ['Kozhikode', 'Kerala'],
  '68': ['Kochi', 'Kerala'],
  '69': ['Thiruvananthapuram', 'Kerala'],
  '70': ['Kolkata', 'West Bengal'],
  '75': ['Bhubaneswar', 'Odisha'],
  '78': ['Guwahati', 'Assam'],
  '80': ['Patna', 'Bihar'],
};

export const PIN_ZONE_MAP: Record<string, [string, string]> = {
  '1': ['Delhi NCR', 'North India'],
  '2': ['Lucknow Hub', 'Uttar Pradesh'],
  '3': ['West Zone', 'Gujarat & Rajasthan'],
  '4': ['Mumbai Metro', 'Maharashtra'],
  '5': ['Deccan Hub', 'Karnataka & Telangana'],
  '6': ['South India', 'Kerala & Tamil Nadu'],
  '7': ['East India', 'West Bengal & Odisha'],
  '8': ['Eastern Plains', 'Bihar & Jharkhand'],
  '9': ['India Post Hub', 'India'],
};

export const LANTERN_MODES: LanternMode[] = [
  { id: 'circle', label: 'My Circle', sub: 'Inner Sanctuary' },
  { id: 'wishtree', label: 'Wish Tree', sub: '15-Day Birthdays' },
  { id: 'gifting', label: 'Gifting', sub: 'Across India' },
  { id: 'timeline', label: 'Timeline', sub: 'Golden Vine' },
  { id: 'capsule', label: 'Capsule', sub: 'Time Relic' },
  { id: 'settings', label: 'Vault', sub: 'Self-Custody' },
];

export const PRIVACY_LEDGER: PrivacyItem[] = [
  {
    key: 'Hardware Passkeys',
    highlight: 'Google Passkey & Apple Keychain',
    detail:
      ' protect your identity inside device hardware — sign in effortlessly with biometrics, never passwords.',
  },
  {
    key: 'End-to-End Encrypted',
    highlight: 'ECDSA P-256 & AES-256-GCM',
    detail:
      ' encrypt every message, photo, video wish, and Brass-Sealed Whisper before leaving your device.',
  },
  {
    key: 'On-Device Vault',
    highlight: 'Local-first storage',
    detail:
      ' keeps your circle instant and available offline, paired with one-tap encrypted personal backups.',
  },
  {
    key: 'Time-Locked Relics',
    highlight: 'Server-clock capsules',
    detail:
      ' withhold encrypted keys until the exact unlock date arrives — preserving genuine anticipation.',
  },
];

export const INSTALL_GUIDES: Record<PlatformId, InstallStep[]> = {
  ios: [
    {
      num: '01',
      prefix: 'Open Friend Grove in ',
      emphasis: 'Safari',
      suffix: ' on your iPhone.',
    },
    {
      num: '02',
      prefix: 'Tap the ',
      emphasis: 'Share',
      suffix: ' button along the bottom navigation bar.',
    },
    {
      num: '03',
      prefix: 'Select ',
      emphasis: 'Add to Home Screen',
      suffix: ' and tap ',
      secondEmphasis: 'Add',
      tail: '.',
    },
  ],
  android: [
    {
      num: '01',
      prefix: 'Open Friend Grove in ',
      emphasis: 'Google Chrome',
      suffix: '.',
    },
    {
      num: '02',
      prefix: 'Tap the ',
      emphasis: 'Install App',
      suffix: ' prompt or open the ',
      secondEmphasis: '⋮ menu',
      tail: ' at top-right.',
    },
    {
      num: '03',
      prefix: 'Choose ',
      emphasis: 'Install app',
      suffix: ' to add Friend Grove to your home screen.',
    },
  ],
  desktop: [
    {
      num: '01',
      prefix: 'Open Friend Grove in ',
      emphasis: 'Chrome, Edge, or Brave',
      suffix: '.',
    },
    {
      num: '02',
      prefix: 'Click the ',
      emphasis: 'Install',
      suffix: ' icon on the right side of the address bar.',
    },
    {
      num: '03',
      prefix: 'Confirm ',
      emphasis: 'Install',
      suffix: ' to launch Friend Grove in its own clean window.',
    },
  ],
};

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}
