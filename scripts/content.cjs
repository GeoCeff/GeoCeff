// Everything the README says lives here. Change copy here, then `npm run build`.
const profile = {
  name: 'Geo Ceff Vinzr H. Gabaisen',
  headline: 'GEOCEFF',
  handle: 'VYNZER',
  github: 'GeoCeff',
  leetcode: 'Vinzr',
  role: 'COMPUTER SCIENCE / BUILDER / DATA + GAME SYSTEMS',
  focus: "I'm a second-year Computer Science student at UP Cebu and a DOST-SEI undergraduate scholar. I build local-first tools, automation workflows, data interfaces, and game systems.",
  chips: ['CEBU, PH', 'UP CEBU', 'DOST-SEI SCHOLAR', 'BUILDING'],
  portfolio: 'https://geogabaisen.vercel.app/',
  portfolioShort: 'geogabaisen.vercel.app',
  footer: 'CEBU, PHILIPPINES · PRACTICAL SYSTEMS · SHIPPED WITH RECEIPTS',
};

// art: which pictogram the card draws (see cards.cjs)
const projects = [
  {
    slug: 'stock-tester-and-simulator', kicker: '01 / MARKET RESEARCH', title: 'Stock Lab', art: 'chart',
    text: 'Local market research and paper-trading desk with strategy evidence, fee-aware previews, and a one-click Windows launcher.',
    stack: ['python', 'streamlit', 'backtesting'],
  },
  {
    slug: 'perk-the-star', kicker: '02 / GAME SYSTEMS', title: 'Perk the Star', art: 'controller',
    text: 'Godot tower-defense game with custom C++ systems, upgrades, and JSON-driven enemy waves.',
    stack: ['godot', 'c++', 'gdextension'],
  },
  {
    slug: 'placebeat-studio', kicker: '03 / MALFUNCTION WINNER', title: 'Placebeat Studio', art: 'audio',
    href: 'https://placebeat-studio.vercel.app/#studio',
    text: 'Our Malfunction hackathon winner: audio effects break the studio interface while the music plays on.',
    stack: ['react', 'typescript', 'web audio'],
  },
  {
    slug: 'python-automation-toolkit', kicker: '04 / AUTOMATION', title: 'Python Automation Toolkit', art: 'terminal',
    text: 'Practical command-line utilities for organizing files, generating CSV reports, and creating backups.',
    stack: ['python', 'cli', 'ci'],
  },
  {
    slug: 'email-automation', kicker: '05 / OUTREACH AUTOMATION', title: 'Auto Response Email', art: 'terminal',
    text: 'Consent-first email workflows: personalized drafts, SMTP/IMAP reply review, opt-out suppression, and local audit logs.',
    stack: ['python', 'smtp/imap', 'csv'],
  },
  {
    slug: 'philippine-demographic-mapper', kicker: '06 / DATA VISUALIZATION', title: 'MapMaker PH', art: 'chart',
    text: 'Free Philippine map designer with PSA 2024 census data, CSV/XLSX import review, and export-ready infographics.',
    stack: ['javascript', 'geojson', 'cloudflare pages'],
  },
  {
    slug: 'school-materials-manager-public', kicker: '07 / LOCAL SEARCH', title: 'Archive Search', art: 'browser',
    text: 'Offline document search with SQLite FTS5, attributed passages, PDF previews, bookmarks, and optional local OCR.',
    stack: ['electron', 'typescript', 'sqlite'],
  },
  {
    slug: 'resume-manager', kicker: '08 / DOCUMENT AUTOMATION', title: 'Resume Manager', art: 'terminal',
    text: 'Windows utility for maintaining paired public/private Word and PDF resumes with local version history.',
    stack: ['python', 'powershell', 'docx'],
  },
];

// icon: Simple Icons slug, or null for a lettered emblem
const stack = [
  { group: 'Languages, Markup and Styling', items: [
    ['C', 'c'], ['C++', 'cplusplus'], ['JavaScript', 'javascript'], ['TypeScript', 'typescript'],
    ['HTML', 'html5'], ['CSS', 'css'], ['Python', 'python'], ['GDScript', 'godotengine']] },
  { group: 'Frameworks and UI', items: [
    ['React', 'react'], ['Next.js', 'nextdotjs'], ['Streamlit', 'streamlit'],
    ['Chrome Extensions', 'googlechrome'], ['GDExtension', 'godotengine']] },
  { group: 'Tools and Platforms', items: [
    ['Git / GitHub', 'git'], ['GitHub Actions', 'githubactions'], ['Pandas / NumPy', 'pandas'],
    ['Plotly', 'plotly'], ['Godot', 'godotengine'], ['Docker', 'docker']] },
];

const contacts = [
  { id: 'email', label: 'Email', value: 'ghgabaisen@up.edu.ph', cmd: 'mail ghgabaisen@up.edu.ph', href: 'mailto:ghgabaisen@up.edu.ph', icon: 'gmail' },
  { id: 'linkedin', label: 'LinkedIn', value: 'Geo Ceff Vinzr Gabaisen', cmd: 'open linkedin.com/in/geo-ceff…', href: 'https://linkedin.com/in/geo-ceff-vinzr-gabaisen-43214a339/', icon: null, letters: 'in' },
  { id: 'leetcode', label: 'LeetCode', value: 'leetcode.com/u/Vinzr', cmd: 'open leetcode.com/u/Vinzr', href: 'https://leetcode.com/u/Vinzr/', icon: 'leetcode' },
  { id: 'datacamp', label: 'DataCamp', value: 'datacamp.com/portfolio/ghgabaisen', cmd: 'open datacamp.com/portfolio', href: 'https://www.datacamp.com/portfolio/ghgabaisen', icon: 'datacamp' },
];

module.exports = { profile, projects, stack, contacts };
