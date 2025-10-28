export type Event = {
  id: string
  title: string
  date: string
  location: string
  slug?: string
  description?: string
  image: string
}

export const events: Event[] = [
  {
    id: 'react-summit-2026',
    title: 'React Summit 2026',
    date: '2026-03-18',
    location: 'Amsterdam, Netherlands & Online',
    slug: 'San Francisco, CA, USA',
    description: 'A global conference focused on React and the ecosystem — talks, workshops and meetups for frontend engineers.',
    image: '/images/event1.png'
  },
  {
    id: 'jsconf-us-2026',
    title: 'JSConf US 2026',
    date: '2026-05-12',
    location: 'Portland, OR, USA',
    slug: 'San Francisco, CA, USA',
    description: 'Community-run JavaScript conference with talks from language and tooling authors, and hands-on sessions.',
    image: '/images/event2.png'
  },
  {
    id: 'google-io-2026',
    title: 'Google I/O 2026',
    date: '2026-05-14',
    location: 'Mountain View, CA & Live Stream',
    slug: 'San Francisco, CA, USA',
    description: 'Google’s annual developer conference — product announcements, platform talks, and deep dives for engineers.',
    image: '/images/event-full.png'
  },
  {
    id: 'microsoft-build-2026',
    title: 'Microsoft Build 2026',
    date: '2026-05-20',
    location: 'Seattle, WA & Online',
    slug: 'San Francisco, CA, USA',
    description: 'Microsoft’s flagship conference for developers building on Azure, .NET, and Microsoft platforms.',
    image: '/images/event3.png'
  },
  {
    id: 'hackmit-2026',
    title: 'HackMIT 2026',
    date: '2026-11-07',
    location: 'Cambridge, MA, USA',
    slug: 'San Francisco, CA, USA',
    description: 'One of the largest student-run hackathons attracting students and mentors from top schools worldwide.',
    image: '/images/event4.png'
  },
  {
    id: 'devecosystem-day-2026',
    title: 'Dev Ecosystem Day',
    date: '2026-09-10',
    location: 'Berlin, Germany',
    slug: 'San Francisco, CA, USA',
    description: 'Regional meetup and mini-conference focused on APIs, developer experience, and platform tooling.',
    image: '/images/event5.png'
  },
  {
    id: 'local-tech-meetup',
    title: 'Local Tech Meetup — October Series',
    date: '2025-11-12',
    location: 'Online / City Hall',
    slug: 'San Francisco, CA, USA',
    image: '/images/event6.png'
  }
]
