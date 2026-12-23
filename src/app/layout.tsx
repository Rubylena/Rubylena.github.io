import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { siteUrl } from '@/data/site'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s - Grace Effiong',
    default:
      'Grace Effiong - Software engineer building products from frontend to infrastructure',
  },
  description:
    'I’m Grace, a software engineer based in Nigeria working across frontend, DevOps and cloud. I’m also the co-founder of Calabar Tech Community (CTC) and a Women Techmakers Ambassador.',
  openGraph: { type: 'website', siteName: 'Grace Effiong' },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
