import kinorate1 from '../assets/kinorate1.JPG'
import packmates1 from '../assets/packmates1.JPG'
import portfoliopic from '../assets/portfoliopic2.png'
import review1 from '../assets/review1.JPG'

const packmatesDocumentation = `${import.meta.env.BASE_URL}packmates.pdf`

export const profile = {
  name: 'Asher Drake',
  role: 'Full Stack Web Developer',
  bio: 'I am a full stack developer focused on building useful, polished web applications. I enjoy combining backend architecture with clean frontend experiences and learning new tools through real projects.',
  interests: ['Web app architecture', 'UI/UX polish', 'API integrations', 'Collaborative capstone projects'],
  avatar: portfoliopic,
}

export const skills = ['JavaScript', 'PHP', 'LAMP Stack', 'HTML and CSS', 'React', 'SQL', 'Supabase']

export const projects = [
  {
    title: 'Packmates',
    summary:
      'A travel planning app that builds packing lists and suggestions from weather conditions. I handled most of the backend work and API integration in a five-person capstone team.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
    image: packmates1,
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/solarpanel21/packmates' },
      { label: 'Project Documentation', href: packmatesDocumentation },
    ],
  },
  {
    title: 'Kinorate',
    summary:
      'A movie review platform prototype with TMDB-powered search, profile features, lists, and social interactions. Built for GitHub Pages compatibility using Supabase and JavaScript.',
    stack: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Supabase'],
    image: kinorate1,
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/AsherDrake546/MidtermDIG4503C' },
    ],
  },
  {
    title: 'Game Review Site Prototype',
    summary:
      'An early full-stack class project with user accounts and role-based privileges for viewers, reviewers, and admins. It was a key project for learning backend fundamentals.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
    image: review1,
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/solarpanel21/gameReviewArchive' },
    ],
  },
]

export const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/asher-drake-b260863a9',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/solarpanel21',
  },
]

export const contactEmail = 'asherdrake821@gmail.com'
