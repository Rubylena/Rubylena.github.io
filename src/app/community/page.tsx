import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'
import { community } from '@/data/community'

export const metadata: Metadata = {
  title: 'Community',
  description:
    'Talks I’ve given, events I organise and the people I mentor in tech.',
}

export default function Community() {
  return (
    <SimpleLayout
      title="Speaking, organising and mentoring."
      intro="The talks I’ve given, the events I help organise and the communities I’m part of."
    >
      <div className="space-y-20">
        {community.map(({ heading, items }) => (
          <Section key={heading} title={heading}>
            <ul role="list" className="space-y-16">
              {items.map((item) => (
                <Card as="li" key={item.title}>
                  <h3 className="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
                    {item.link ? (
                      <Card.Link
                        href={item.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.title}
                      </Card.Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <Card.Eyebrow decorate>{item.detail}</Card.Eyebrow>
                  <Card.Description>{item.description}</Card.Description>
                  {item.link && <Card.Cta>{item.link.label}</Card.Cta>}
                </Card>
              ))}
            </ul>
          </Section>
        ))}
      </div>
    </SimpleLayout>
  )
}
