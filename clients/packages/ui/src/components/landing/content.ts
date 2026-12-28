import type { IconColor } from '@my/ui'
import type { SectionKey } from './types'

export const SECTION_KEYS: SectionKey[] = [
  'how-it-works',
  'desktop-download',
  'security',
  'faq',
]

export const NAV: [string, SectionKey][] = [
  ['How It Works?', 'how-it-works'],
  ['Desktop App', 'desktop-download'],
  ['Security', 'security'],
  ['FAQ', 'faq'],
]

export const STEPS = [
  {
    icon: 'link',
    title: 'Connect your account',
    text: 'Secure your progress by linking the game on your phone to a social media account.',
  },
  {
    icon: 'laptop_mac',
    title: 'Prepare on your computer',
    text: 'Log in to the same account on your Windows or macOS computer and completely close the game on all devices.',
  },
  {
    icon: 'download_for_offline',
    title: 'Sync with Desktop App',
    text: 'Download the Township Market app; it will automatically recognize your account and securely transfer your packages.',
  },
]

export const SECURITY: { icon: string; color: IconColor; text: string }[] = [
  {
    icon: 'lock',
    color: 'secondary',
    text: 'We never ask for your social media password or account password.',
  },
  {
    icon: 'desktop_windows',
    color: 'primary',
    text: 'All synchronization operations are performed only through the official app.',
  },
  {
    icon: 'check_circle',
    color: 'primary',
    text: 'You can monitor your village\'s transfer and validation status in real time from within the app.',
  },
  {
    icon: 'notifications_active',
    color: 'info',
    text: 'We remind you that the game must be completely closed on both phone and computer during Sync.',
  },
]

export const FAQS: [string, string][] = [
  [
    'Do I have to link my phone game to an account?',
    'Yes, your game on your phone must be linked to a Facebook or Apple account so that your progress is not lost and the app can recognize your village.',
  ],
  [
    'Why do I need to download the Township Market app?',
    'The app automatically detects your village data, eliminates the need for manual file uploads, and securely syncs the accumulated products in the warehouse to your village.',
  ],
  [
    'Can I use it outside of Mac and Windows?',
    'Currently available on Windows 10/11 and macOS 12+ computers. Web and mobile apps coming soon.',
  ],
  [
    'Do I need to provide my game account password?',
    'Absolutely not. You never share your social media or store password at any stage.',
  ],
  [
    'Can my game stay open during the Sync process?',
    'No. During the Sync process, Township game must be completely closed on all your devices including phone, tablet and computer.',
  ],
]

export const FOOTER: Record<string, string[]> = {
  STORE: [
    'Home',
    'T-Cash & Gold Packages',
    'Automation & Barn',
    'Desktop App Interface',
  ],
  LEGAL: [
    'About Us',
    'Distance Sales Agreement',
    'Pre-disclosure Form',
    'Privacy Agreement',
    'Delivery and Return Terms',
    'Cookie Policy',
    'Cookie Settings',
  ],
}
