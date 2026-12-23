import { type ImageProps } from 'next/image'

import logoLotus from '@/images/logos/Lotus.png'
import logoVertex from '@/images/logos/Vertex.svg'
import logoTrust from '@/images/logos/favicon.ico'

export interface Role {
  company: string
  title: string
  logo: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

export const resume: Role[] = [
  {
    company: 'Lotus Bank',
    title: 'Frontend & DevOps Engineer',
    logo: logoLotus,
    start: 'Sep 2025',
    end: {
      label: 'Present',
      dateTime: new Date().getFullYear().toString(),
    },
  },
  {
    company: 'Lotus Bank',
    title: 'Frontend Software Developer',
    logo: logoLotus,
    start: 'Aug 2024',
    end: 'Sep 2025',
  },
  {
    company: 'TrustBanc',
    title: 'Software Developer',
    logo: logoTrust,
    start: 'Jan 2023',
    end: 'July 2024',
  },
  {
    company: 'Decagon',
    title: 'Frontend Engineer (client: Vertex)',
    logo: logoVertex,
    start: 'Aug 2021',
    end: 'Dec 2022',
  },
]

export const skills = [
  {
    area: 'Frontend',
    tools:
      'React, Next.js, TypeScript, React Native (Expo), Tailwind CSS, Material UI, Redux, TanStack Query',
  },
  {
    area: 'Backend',
    tools:
      'Node.js, NestJS, Python (FastAPI), .NET / C#, PostgreSQL, Redis, REST APIs, authentication',
  },
  {
    area: 'Cloud & DevOps',
    tools:
      'Azure DevOps, GitHub Actions, Docker, NGINX, Linux, Azure, AWS, Apache Kafka, application security',
  },
]
