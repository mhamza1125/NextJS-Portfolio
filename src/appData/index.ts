// Data for portfolio
import {
  CodeIcon,
  CypressIcon,
  DockerIcon,
  FilamentIcon,
  GithubActionsIcon,
  JavaScriptIcon,
  LaravelIcon,
  LayersIcon,
  LinkIcon,
  MySQLIcon,
  NextjsIcon,
  PHPIcon,
  ReactIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrendingUpIcon,
  TypescriptIcon,
} from '../utils/icons'

// Core Expertise
export const expertiseData = [
  {
    icon: LayersIcon,
    title: 'Backend Architecture',
    shortDescription:
      'Designing clean, service-oriented Laravel and PHP systems built to scale — SOLID principles, repository patterns, and multi-tenant architecture.',
  },
  {
    icon: CodeIcon,
    title: 'API & Systems Design',
    shortDescription:
      'REST APIs, OAuth 2.0, queues and background jobs, and real-time WebSocket layers for distributed, async teams.',
  },
  {
    icon: SparklesIcon,
    title: 'AI Integration',
    shortDescription:
      'Shipping production LLM features with the OpenAI and Anthropic APIs — structured outputs, prompt design, cost-aware service layers.',
  },
  {
    icon: LinkIcon,
    title: 'Enterprise Integrations',
    shortDescription:
      'Connecting Laravel systems to ERP and third-party platforms — SAGE X3, Microsoft Graph, PrestaShop — with resilient sync and reconciliation.',
  },
  {
    icon: TrendingUpIcon,
    title: 'Performance & Scalability',
    shortDescription:
      'Query optimization, indexing, and schema design that cut database response times 35–40% on high-traffic platforms.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Clean Code & Testing',
    shortDescription:
      'Cypress and Laravel Dusk E2E suites, Dockerized test environments, and security-minded code review that cuts production bugs.',
  },
]

// Skill List
export const skillList = [
  {
    name: 'Laravel',
    icon: LaravelIcon,
  },
  {
    name: 'PHP',
    icon: PHPIcon,
  },
  {
    name: 'FilamentPHP',
    icon: FilamentIcon,
  },
  {
    name: 'TypeScript',
    icon: TypescriptIcon,
  },
  {
    name: 'JavaScript',
    icon: JavaScriptIcon,
  },
  {
    name: 'React.js',
    icon: ReactIcon,
  },
  {
    name: 'Next.js',
    icon: NextjsIcon,
    invertOnDark: true,
  },
  {
    name: 'MySQL',
    icon: MySQLIcon,
  },
  {
    name: 'Docker',
    icon: DockerIcon,
  },
  {
    name: 'GitHub Actions',
    icon: GithubActionsIcon,
  },
  {
    name: 'Cypress',
    icon: CypressIcon,
  },
]

export const footerLinks = [
  { title: 'About', href: '/#about' },
  { title: 'Experience', href: '/#experience' },
  { title: 'Projects', href: '/#projects' },
  { title: 'Expertise', href: '/#expertise' },
  { title: 'Contact', href: '/#contact' },
]

export const themes = [
  {
    name: 'Light',
    colors: ['#fff', '#0d1a3b', '#dbe3f7', '#0d1a3b', '#5565e8'],
  },
  {
    name: 'Dark',
    colors: ['#011627', '#607b96', '#0d1a3b', '#5565e8', '#18f2e5'],
  },
  {
    name: 'Aqua',
    colors: ['#b2e4e8', '#004a55', '#00c1d4', '#004a55', '#ff6f61'],
  },
  {
    name: 'Retro',
    colors: ['#fff3e0', '#6d4c41', '#ffcc80', '#5d4037', '#ffab40'],
  },
]
