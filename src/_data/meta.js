export const url = process.env.URL || 'http://localhost:8080';
// Extract domain from `url`
export const domain = new URL(url).hostname;
export const siteName = 'Hylia\'s Corner';
export const siteDescription = 'Blog and creative portfolio of Hylia/Levi I., gamedev, programmer, graphic designer, and writer.';
export const siteType = 'Person'; // schema
export const locale = 'en_EN';
export const lang = 'en';
export const skipContent = 'Skip to content';
// for the site content author, used in <head> meta and post h-card microformat
export const author = {
  name: 'Levi Ireri', // i.e. Lene Saile - page / blog author's name. Must be set.
  avatar: '/icon-512x512.png', // path to the author's avatar. In this case just using a favicon.
  email: 'hylia@superhylia.dev', // i.e. hola@lenesaile.com - email of the author
  website: 'https://superhylia.dev', // i.e. https.://www.lenesaile.com - the personal site of the author
};
export const creator = {
  name: 'Lene Saile', // i.e. Lene Saile - creator's (developer) name.
  email: 'hola@lenesaile.com',
  website: 'https://www.lenesaile.com',
  social: 'https://front-end.social/@lene'
};
export const pathToSvgLogo = 'src/assets/svg/misc/logo.svg'; // used for favicon generation
export const themeColor = '#dd4462'; // used in manifest, for example primary color value
export const themeLight = '#edece4'; // used for meta tag theme-color, if light colors are prefered. best use value set for light bg
export const themeDark = '#12131b'; // used for meta tag theme-color, if dark colors are prefered. best use value set for dark bg
export const themePaper = '#b7b8ba'; // used for meta tag theme-color, if paper colors are prefered. best use value set for paper bg
export const opengraph_default = '/assets/images/template/opengraph-default.jpg'; // fallback/default meta image
export const opengraph_default_alt =
  "I make too many things to list, so here's something I did not make but like a lot. Please play Kingdom Hearts II. It's peak."; // alt text for default meta image"
export const blog = {
  // RSS feed
  name: 'Hylia\'s Corner: A Blog',
  description: 'Scribbles and essays about creating something in the world and resonating with the art that inspires me. I write a lot about video games as an art form through their design, history, and development.',
  toc: 'Table of contents',
  skipToc: 'Skip table of contents',
  // feed links are looped over in the head. You may add more to the array.
  feedLinks: [
    {
      title: 'Atom Feed',
      url: '/feed.xml',
      type: 'application/atom+xml'
    },
    {
      title: 'JSON Feed',
      url: '/feed.json',
      type: 'application/json'
    }
  ],
  // Tags
  tagSingle: 'Tag',
  tagPlural: 'Tags',
  tagMore: 'More tags:',
  // pagination
  paginationLabel: 'Blog',
  paginationPage: 'Page',
  paginationPrevious: 'Previous',
  paginationNext: 'Next',
  paginationNumbers: true
};
export const details = {
  aria: 'section controls',
  expand: 'expand all',
  collapse: 'collapse all'
};
export const dialog = {
  close: 'Close',
  next: 'Next',
  previous: 'Previous'
};
export const navigation = {
  navLabel: 'Menu',
  ariaTop: 'Main',
  ariaBottom: 'Complementary',
  ariaPlatforms: 'Platforms',
  drawerNav: true,
  subMenu: true
};
export const themeSwitch = {
  title: 'Theme (t)',
  light: 'light',
  dark: 'dark',
  paper: 'paper',
  unique: 'unique'
};
export const greenweb = {
  // https://carbontxt.org/
  disclosures: [
    {
      docType: 'sustainability-page',
      url: `${url}/sustainability/`,
      domain: domain
    }
  ],
  services: [{domain: 'netlify.com', serviceType: 'cdn'}]
};
export const robots = {
  // AI bot user agents live in `src/common/robots.njk` (sourced from
  // https://github.com/ai-robots-txt/ai.robots.txt).
  // Training / AI-search scrapers
  allowAiCrawlers: false,
  // On-demand assistants and browsing agents.
  allowAiAgents: false,
  // emit /llms.txt at build time.
  generateLlmsTxt: false
};
export const tests = {
  pa11y: {
    // keep customPaths empty if you want to test all pages
    customPaths: ['/', '/about/', '/blog/', '/styleguide/'],
    globalIgnore: []
  }
};
export const viewRepo = {
  // this is for the view/edit on github link. The value in the package.json will be pulled in.
  allow: false,
  infoText: 'View this page on GitHub'
};
export const easteregg = true;
export const versionName = "HUcaseal"
