import joniAiShot from '../assets/projectspreview/joni.ai preview img.png'
import joniAppShot from '../assets/projectspreview/joni.app preview img.png'
import bitcastShot from '../assets/projectspreview/bitcast preview img.png'
import elevateShot from '../assets/projectspreview/elevatetoken preview img.png'
import traqstockShot from '../assets/projectspreview/trackstock preview img.png'
import stablenftShot from '../assets/projectspreview/stablenft preview img.png'
import dopAdminShot from '../assets/projectspreview/Dopadmin preview img.png'
import cabayoShot from '../assets/projectspreview/cabayo preview img.png'

// Copy and data from the Figma designs (Desktop 1440 / Mobile 390).
// `short` fields hold the shorter copy used in the mobile design.

export const profile = {
  name: 'Muhammad Hammad',
  role: 'Front-End UI Developer',
  email: 'hammadanwar6520@gmail.com',
  phone: '+92 308 7436714',
  location: 'Islamabad, Pakistan',
  timezone: 'Asia/Karachi',
  // Served from public/.
  resumeUrl: `${import.meta.env.BASE_URL}Muhammad_Hammad_CV.pdf`,
  linkedin: 'https://www.linkedin.com/in/muhammad-hammad-06835224b/',
  github: 'https://github.com/hammadanwar1',
  whatsapp: 'https://wa.me/923087436714',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socials = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'WhatsApp', href: profile.whatsapp },
  { label: 'Resume', href: profile.resumeUrl },
]

export const heroChips = [
  { label: 'React.js & Next.js', short: 'React & Next.js', tone: 'gold', className: 'chip--react' },
  { label: 'GSAP Motion', tone: 'blue', className: 'chip--gsap' },
  { label: 'Figma → Code', tone: 'cream', className: 'chip--figma' },
]

export const heroStats = [
  { value: '2+', label: 'Years experience', short: 'Years exp.' },
  { value: '23+', label: 'Live projects', short: 'Projects' },
  { value: '15+', label: 'Technologies' },
]

export const marqueeItems = [
  'React.js',
  'Next.js',
  'GSAP',
  'Figma',
  'Bootstrap',
  'Material UI',
  'Bulma',
  'WordPress',
  'Web3',
  'JavaScript',
]

export const aboutInfo = [
  { label: 'Experience', value: '2+ years · Quecko Inc', short: '2+ yrs · Quecko' },
  { label: 'Focus', value: 'UI Development' },
  { label: 'Education', value: 'ADP Web Design & Dev', short: 'ADP Web Design' },
  { label: 'Status', value: 'Open to opportunities', short: 'Open to work' },
]

export const skills = [
  { name: 'React.js', type: 'Library', abbr: 'Re', color: '#61d9fa' },
  { name: 'Next.js', type: 'Framework', abbr: 'Nx', color: '#f5eddb' },
  { name: 'GSAP', type: 'Animation', abbr: 'Gs', color: '#d9b061', featured: true },
  { name: 'JavaScript', type: 'Language', abbr: 'Js', color: '#f7de4d' },
  { name: 'HTML5', type: 'Markup', abbr: 'H5', color: '#e34d26' },
  { name: 'CSS3', type: 'Styling', abbr: 'C3', color: '#2680e5' },
  { name: 'Bootstrap 3/4/5', short: 'Bootstrap', type: 'UI Framework', abbr: 'Bs', color: '#784df2' },
  { name: 'Material UI', type: 'UI Library', abbr: 'Mu', color: '#0080ff' },
  { name: 'Bulma', type: 'CSS Framework', abbr: 'Bu', color: '#00d1b2' },
  { name: 'React-Bootstrap', type: 'UI Library', abbr: 'Rb', color: '#9973ff' },
  { name: 'Figma', type: 'Design', abbr: 'Fi', color: '#f24f33' },
  { name: 'WordPress', type: 'CMS', abbr: 'Wp', color: '#2175a6' },
  { name: 'Netlify & Vercel', type: 'Deployment', abbr: 'Nt', color: '#00c7b8' },
  { name: 'Web3 Frontends', short: 'Web3', type: 'Blockchain', abbr: 'W3', color: '#fa9933' },
  { name: 'Responsive Design', short: 'Responsive', type: 'Mobile-first', abbr: 'Rw', color: '#d9b061' },
  { name: 'Git & GitHub', type: 'Version control', abbr: 'Gt', color: '#f05433' },
]

// `short: null` hides the pill in the mobile marquee.
export const strengths = [
  { label: 'Pixel-perfect UI' },
  { label: 'Component architecture', short: null },
  { label: 'Responsive layouts', short: 'Responsive' },
  { label: 'Cross-browser QA', short: null },
  { label: 'Accessibility' },
  { label: 'Performance' },
  { label: 'Scroll animations' },
  { label: 'Design handoff', short: null },
  { label: 'Clean code' },
]

// `mock` picks the browser preview layout; `from`/`to` are the preview gradient stops.
// `image` is the preview screenshot; without it a live screenshot of `url` is used.
export const featuredProjects = [
  {
    title: 'Joni.ai',
    summary: 'AI platform · Marketing website',
    summaryShort: 'AI platform · Marketing site',
    tags: ['Next.js', 'GSAP', 'Responsive'],
    url: 'joni.ai',
    image: joniAiShot,
    mock: 'landing',
    accent: '#4066e5',
    from: '#4066e5',
    to: '#0f1a4d',
  },
  {
    title: 'Joni App',
    summary: 'AI web application · Dashboard UI',
    summaryShort: 'AI web app · Dashboard UI',
    tags: ['React.js', 'Dashboard', { label: 'Component System', short: 'UI System' }],
    url: 'app.joni.ai',
    image: joniAppShot,
    mock: 'dashboard',
    accent: '#d9b061',
    from: '#d9b061',
    to: '#402e0f',
  },
]

export const moreProjects = [
  { title: 'Bitcast UI', summary: 'Streaming platform UI', url: 'bitcastui.netlify.app', image: bitcastShot, mock: 'landing', accent: '#fa734d', to: '#40140f' },
  { title: 'Elevate Token', summary: 'Crypto token landing', url: 'elevate-token-spk1.vercel.app', image: elevateShot, mock: 'landing', accent: '#4db2ff', to: '#0d1f40' },
  { title: 'Cabayo Capital', summary: 'Investment website', url: 'cabayo-capital-oshz.vercel.app', image: cabayoShot, mock: 'landing', accent: '#f2c759', to: '#33260d' },
  { title: 'Traqstock', summary: 'Inventory SaaS dashboard', url: 'traqstock.netlify.app', image: traqstockShot, mock: 'dashboard', accent: '#00d1a6', to: '#052e26' },
  { title: 'StableNFT', summary: 'NFT marketplace frontend', summaryShort: 'NFT marketplace', url: 'stablenft.vercel.app', image: stablenftShot, mock: 'landing', accent: '#d966ff', to: '#2e0f40' },
  { title: 'DOP Admin', summary: 'Web3 admin panel', url: 'dop-adminside.netlify.app', image: dopAdminShot, mock: 'dashboard', accent: '#738cff', to: '#141a40' },
]

// The rest of the live links from the CV, listed compactly under the cards.
export const archiveProjects = [
  { title: 'Finer Funding', summary: 'Funding platform', url: 'finer-funding.vercel.app' },
  { title: 'ForgeCPG', summary: 'Brand website', url: 'forgecpg.com' },
  { title: 'Traqstock Agent', summary: 'Agent portal', url: 'agent.traqstock.com/login' },
  { title: 'GEMS Creator', summary: 'Creator dashboard', url: 'gems-creatordashboard-test.netlify.app' },
  { title: 'DOP Landing', summary: 'Web3 landing page', url: 'dop-landing-testing.netlify.app' },
  { title: 'Trustless Reward', summary: 'Web3 rewards app', url: 'trustless-reward-testing.netlify.app' },
  { title: 'OTSea Admin', summary: 'Admin panel', url: 'otsea-admin.netlify.app' },
  { title: 'Legion Vesting', summary: 'Token vesting app', url: 'legionvestingweb.netlify.app' },
  { title: 'Bluemoon', summary: 'Waitlist page', url: 'bluemoonwaitlist.netlify.app' },
  { title: 'Black Mountain', summary: 'Investment website', url: 'black-mountain-investment.netlify.app' },
  { title: 'Digital Tech', summary: 'Agency website', url: 'digitaltech12345.netlify.app' },
  { title: 'HODLR', summary: 'Crypto landing page', url: 'hodlrlanding.netlify.app' },
  { title: 'TeaSwap', summary: 'DeFi landing page', url: 'teaswap-landing.netlify.app' },
  { title: 'Recy', summary: 'Web app', url: 'recy-seven.vercel.app' },
  { title: 'HYDT', summary: 'Token landing page', url: 'hydt-landing.netlify.app' },
]

export const timeline = [
  { year: '2019', caption: 'Intermediate · Punjab Group' },
  { year: '2021', caption: 'ADP-WDD · Hamdard University' },
  { year: '2023', caption: 'Graduated in Web Design & Dev' },
  { year: 'Oct 2024', caption: 'Joined Quecko Inc' },
  { year: 'Now', caption: 'Open to new roles', current: true },
]

export const experience = {
  role: 'Front-End UI Developer',
  company: 'Quecko Inc · Islamabad',
  period: 'Oct 2024 — Present',
  highlights: [
    {
      text: 'Developed React.js & Next.js web apps, landing pages, dashboards and blockchain frontends.',
      short: 'React.js & Next.js apps, landing pages, dashboards and Web3 frontends.',
    },
    {
      text: 'Delivered pixel-perfect implementations from Figma with reusable component architecture.',
      short: 'Pixel-perfect Figma implementations with reusable components.',
    },
    {
      text: 'Built responsive, mobile-first UIs with Bootstrap, React-Bootstrap, Material UI & Bulma.',
      short: 'Responsive UIs with Bootstrap, Material UI & Bulma.',
    },
    {
      text: 'Added smooth scroll and intro animations with GSAP; deployed on Netlify & Vercel.',
      short: 'GSAP animations; deployed on Netlify & Vercel.',
    },
  ],
  stack: ['React.js', 'Next.js', 'GSAP', 'Figma', 'Web3'],
}

export const education = [
  {
    title: 'ADP — Web Design & Development',
    school: 'Hamdard University, Islamabad',
    period: '2021 — 2023',
    text: 'Associate Degree focused on web design, front-end development and UI principles.',
    highlight: true,
  },
  {
    title: 'Intermediate',
    school: 'Punjab Group of Colleges',
    period: '2019 — 2021',
    text: 'Higher secondary education.',
  },
]

export const services = [
  {
    title: 'UI Development',
    text: 'Clean, reusable React & Next.js components with consistent styling and solid structure.',
    short: 'Clean, reusable React & Next.js components with solid structure.',
    points: ['Component architecture', 'Responsive layouts', 'Cross-browser QA'],
  },
  {
    title: 'Figma to Code',
    text: 'Pixel-perfect conversion of Figma designs into production-ready, responsive interfaces.',
    short: 'Pixel-perfect, responsive builds straight from your Figma files.',
    points: ['Design handoff', 'Pixel-perfect build', 'Mobile-first'],
  },
  {
    title: 'Motion & Interaction',
    text: 'GSAP-powered scroll, intro and hover animations that make products feel premium.',
    short: 'GSAP scroll, intro and hover animations that feel premium.',
    points: ['GSAP & ScrollTrigger', 'Micro-interactions', 'Smooth performance'],
    featured: true,
  },
]

export const processSteps = ['Discover', 'Design handoff', 'Develop', 'Animate', 'Launch']
