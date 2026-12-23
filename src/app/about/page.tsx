import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'
import { email, socialLinks } from '@/data/site'
import portraitImage from '@/images/graceRuby.jpg'

function SocialLink({
  className,
  href,

  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'I’m Grace Effiong. I build web applications and the pipelines that ship them.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-28">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="m-auto max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Portrait of Grace Effiong"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:col-span-2 lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Grace Effiong. I build web applications and the pipelines that
            ship them.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              Frontend is where my career began and where I’m strongest. Then I
              got curious about what happens after the code is written, so these
              days my work also covers backend services, APIs, CI/CD pipelines,
              deployments and cloud infrastructure.
            </p>
            <p>
              At Lotus Bank I’m a Frontend & DevOps Engineer. I built the
              LenzByLotus platform with React and TypeScript, and I design and
              maintain the Azure DevOps pipelines our teams use to release
              frontend and backend services. I also mentor five engineers across
              frontend and DevOps.
            </p>
            <p>
              My route here was not a straight one. I studied microbiology,
              spent three years working in public health, then moved into
              software engineering, where I now have more than five years of
              experience.
            </p>
            <p>
              I completed the ALX Software Engineering programme and hold a
              Masters in Public Health from the University of Calabar. I’m an
              AWS Certified Solutions Architect (Associate) and Cloud
              Practitioner, and I took part in the React learning program by
              Andela (Meta and Pluralsight).
            </p>
            <p>
              Outside work, I give back. I co-founded Calabar Tech Community,
              now more than 1,000 members strong, where we run workshops,
              webinars, hangouts and a yearly conference. I also mentor junior
              developers and speak at events. You can read more on my{' '}
              <Link
                href="/community"
                className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400"
              >
                community page
              </Link>
              , or see what I’ve built on my{' '}
              <Link
                href="/projects"
                className="font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400"
              >
                projects page
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href={socialLinks.x} icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink
              href={socialLinks.github}
              icon={GitHubIcon}
              className="mt-4"
            >
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href={socialLinks.linkedin}
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href={`mailto:${email}`}
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              {email}
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
