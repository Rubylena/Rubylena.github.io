'use client'

import { type SubmitEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser'

import { Button } from '@/components/Button'
import { email, socialLinks } from '@/data/site'

const fieldStyles =
  'mt-2 block w-full appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(--spacing(2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10 focus:outline-hidden sm:text-sm dark:border-zinc-700 dark:bg-zinc-700/15 dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/10'

const labelStyles = 'text-sm font-medium text-zinc-800 dark:text-zinc-200'

const linkStyles =
  'font-medium text-teal-600 hover:text-teal-500 dark:text-teal-400'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

export function ContactForm() {
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const sendForm = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()

    // Hidden from people. Only bots fill it in.
    if (field('website')) {
      router.push('/thank-you')
      return
    }

    // These names must match the variables in the EmailJS template.
    const message = {
      user_name: field('user_name'),
      user_email: field('user_email'),
      message: field('message'),
    }
    if (!message.user_name || !message.message) {
      setError('Please fill in your name and a message.')
      return
    }

    setError('')
    setIsLoading(true)
    try {
      await emailjs.send('service_6a99t22', 'contact_form', message, {
        publicKey: 'dAirB3vUzJJ_W6lRi',
        limitRate: { id: 'contact-form', throttle: 30_000 },
      })
      router.push('/thank-you')
    } catch (err) {
      // EmailJS rejects with a status and reason, for example 412 when the
      // connected mailbox needs reconnecting in the EmailJS dashboard.
      console.error(
        err instanceof EmailJSResponseStatus
          ? `EmailJS ${err.status}: ${err.text}`
          : err,
      )
      setError(
        `Your message was not sent. Please try again in a minute, or email me at ${email}.`,
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2
        id="contact-heading"
        className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100"
      >
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Contact me</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Have a role, a project or a speaking invitation in mind? Send me a
        message here, email{' '}
        <a href={`mailto:${email}`} className={linkStyles}>
          {email}
        </a>{' '}
        or find me on{' '}
        <a
          href={socialLinks.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkStyles}
        >
          LinkedIn
        </a>
        .
      </p>
      <form onSubmit={sendForm} className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="user_name" className={labelStyles}>
            Name
          </label>
          <input
            id="user_name"
            name="user_name"
            autoComplete="name"
            maxLength={100}
            required
            className={fieldStyles}
          />
        </div>
        <div>
          <label htmlFor="user_email" className={labelStyles}>
            Email address
          </label>
          <input
            id="user_email"
            name="user_email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            className={fieldStyles}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelStyles}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={5000}
            required
            className={fieldStyles}
          />
        </div>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-red-600 sm:col-span-2 dark:text-red-400"
          >
            {error}
          </p>
        )}
        <Button
          type="submit"
          className="disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:w-40"
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Send message'}
        </Button>
      </form>
    </section>
  )
}
