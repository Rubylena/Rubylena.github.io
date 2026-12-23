import { type ImageProps } from 'next/image'

import logoAmiva from '@/images/logos/amiva.svg'
import logoMust from '@/images/logos/must.png'
import logoHangukmun from '@/images/logos/hangukmun.png'
import logoTrust from '@/images/logos/favicon.ico'
import logoIntercity from '@/images/logos/intercity.ico'
import logoT40 from '@/images/logos/t40.ico'
import logoKachiside from '@/images/logos/kachiside.ico'
import logoLotus from '@/images/logos/Lotus.png'

export interface Project {
  name: string
  description: string
  link: { href: string; label: string }
  logo: ImageProps['src']
  language: string
  library: string
}

export const projects: Project[] = [
  {
    name: 'Amiva',
    description:
      'Reminders, calendar, tasks and lists by WhatsApp message, with a web dashboard. I work on it across frontend, backend and deployment.',
    link: {
      href: 'https://tryamiva.com/',
      label: 'tryamiva.com',
    },
    logo: logoAmiva,
    language: 'TypeScript & Python',
    library: 'Next.js & FastAPI',
  },
  {
    name: 'MUST Company',
    description:
      'Global engineering company helping enterprises ship software through AI-assisted engineering.',
    link: {
      href: 'https://must.company/',
      label: 'must.company',
    },
    logo: logoMust,
    language: 'TypeScript',
    library: 'Next.js',
  },
  {
    name: 'Hangukmun',
    description:
      'Study-abroad and employment platform for people building a global career in Korea.',
    link: {
      href: 'https://hangukmun.com/',
      label: 'hangukmun.com',
    },
    logo: logoHangukmun,
    language: 'TypeScript',
    library: 'Next.js',
  },
  {
    name: 'LenzByLotus',
    description: 'Simplified Real Time Finance Tracking Tool.',
    link: {
      href: 'https://lenz.lotusbank.com/',
      label: 'lenz.lotusbank.com',
    },
    logo: logoLotus,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'Feedback',
    description: 'A QR code feedback form',
    link: {
      href: 'https://feedback.lotusbank.com/',
      label: 'feedback.lotusbank.com',
    },
    logo: logoLotus,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'IntercityNG',
    description:
      'Search and Compare Interstate Bus Tickets and Send Parcels In Nigeria.',

    link: {
      href: 'https://intercity.ng/',
      label: 'intercity.ng',
    },
    logo: logoIntercity,
    language: 'TypeScript',
    library: 'Next.js',
  },
  {
    name: 'Kachiside',
    description:
      'Streamline your research, surveys, evaluation, and program accountability.',

    link: {
      href: 'https://www.kachiside.org/',
      label: 'kachiside.org',
    },
    logo: logoKachiside,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'TrustBanc Capital',
    description:
      'Website for TrustBanc Capital Management, a stock-broking and investment advisory firm.',
    link: {
      href: 'https://trustbanccapital.com/',
      label: 'trustbanccapital.com',
    },
    logo: logoTrust,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'TrustBanc Asset',
    description: 'TrustBanc portfolio management website.',
    link: {
      href: 'https://trustbancasset.com/',
      label: 'trustbancasset.com',
    },
    logo: logoTrust,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'T40',
    description: 'T40 Technologies official website.',

    link: {
      href: 'https://www.myt40.com/',
      label: 'myt40.com',
    },
    logo: logoT40,
    language: 'TypeScript',
    library: 'Next.js',
  },
  {
    name: 'TrustBanc WeFinance',
    description:
      'Loan application website for WeFinance, a subsidiary of TrustBanc.',

    link: {
      href: 'https://wefinanceng.com/',
      label: 'wefinanceng.com',
    },
    logo: logoTrust,
    language: 'TypeScript',
    library: 'React',
  },
  {
    name: 'Intercity Operator Portal',
    description:
      'Portal for intercity operators to manage all bookings and parcels.',
    link: {
      href: 'https://operator.intercity.ng',
      label: 'operator.intercity.ng',
    },
    logo: logoIntercity,
    language: 'TypeScript',
    library: 'React',
  },
]
