/**
 * =====================================================================
 *  ACHIEVEMENTS — shown in the "Achievements" section on the homepage
 * =====================================================================
 *
 *  HOW TO EDIT
 *  - `award`: the award shown with its poster image. Put the image in
 *    /public/achievements/ and set `width` / `height` to its real size
 *    in pixels. Set `award` to `null` to hide it.
 *  - `stats`: the numbers shown beside the award. Change `value` to
 *    update a figure (e.g. '10+' → '15+'). Add or remove objects to
 *    change how many are shown.
 * =====================================================================
 */

export interface Award {
  label: string
  title: string
  description: string
  image: { src: string; alt: string; width: number; height: number }
}

export interface Stat {
  value: string
  label: string
  description: string
}

export const award: Award | null = {
  label: 'Proud Recipient',
  title: 'YES Excellence Award 2026',
  description:
    'A recognition of our entrepreneurial journey, innovation, and commitment to building a better, smarter tomorrow. Thank you to our clients, partners and team.',
  image: {
    src: '/achievements/yes-excellence-award-2026.webp',
    alt: 'EZAC Technologies, proud recipient of the YES Excellence Award 2026, with the gold award trophy',
    width: 1122,
    height: 1402,
  },
}

export const stats: Stat[] = [
  {
    value: '10+',
    label: 'Projects Delivered',
    description: 'Smart digital solutions delivered since our launch.',
  },
  {
    value: 'Local & Global',
    label: 'Clients',
    description: 'Serving local and international clients.',
  },
  {
    value: '2',
    label: 'Months of Progress',
    description: 'Growing through innovation and client trust.',
  },
]
