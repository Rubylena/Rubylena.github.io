export interface CommunityItem {
  title: string
  detail: string
  description: string
  link?: { href: string; label: string }
}

export const community: { heading: string; items: CommunityItem[] }[] = [
  {
    heading: 'Speaking',
    items: [
      {
        title:
          'From Frontend to DevOps: What I Wish I Knew Before Managing My First Deployment',
        detail: 'DevFest Abuja, October 2026',
        description:
          'A 45-minute interactive masterclass on what I learned moving from frontend into DevOps.',
      },
    ],
  },
  {
    heading: 'Organising',
    items: [
      {
        title: 'Tech Conference Calabar 2026',
        detail: 'Co-organiser, November 2026',
        description:
          'A free one-day conference in Calabar with the theme “The New Normal: AI Era”. More than 850 people registered and over 400 attended.',
        link: {
          href: 'https://calabartechconf.ng/',
          label: 'calabartechconf.ng',
        },
      },
      {
        title: 'Calabar Tech Community',
        detail: 'Co-founder',
        description:
          'A community of more than 1,000 people in tech. We run workshops, webinars, hangouts and a yearly conference.',
      },
    ],
  },
  {
    heading: 'Mentoring and ambassador work',
    items: [
      {
        title: 'Women Techmakers',
        detail: 'Ambassador, 2026',
        description: 'Part of the 2026 cohort of Women Techmakers Ambassadors.',
      },
      {
        title: 'WeTech and Webfala Digital Skills for All Initiative',
        detail: 'Volunteer mentor',
        description:
          'I have mentored more than 10 junior developers through structured programs.',
      },
    ],
  },
]
