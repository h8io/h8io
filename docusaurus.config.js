// The blog is the home page; posts are Markdown files under `blog/`. Projects are listed twice from one source,
// `src/data/projects.js`: as the navbar's Projects dropdown, and as cards on /projects. There is no docs section: each
// project keeps its own documentation on its own subdomain (cfg.h8.io, stages.h8.io), and both lists link there.
const { groups, mainLink } = require('./src/data/projects');

// Docusaurus dropdowns do not nest, so the hierarchy is drawn: each group opens with a header that is not a link,
// followed by its projects. `dropdown__header` is styled in src/css/custom.css.
const projectsDropdown = {
  type: 'dropdown',
  label: 'Projects',
  position: 'left',
  items: [
    ...groups.flatMap(group => [
      { type: 'html', value: `<span class="dropdown__header">${group.title}</span>` },
      ...group.projects.map(project => ({ label: project.name, href: mainLink(project) })),
    ]),
    { type: 'html', value: '<hr class="dropdown__separator">' },
    { label: 'All projects', to: '/projects' },
  ],
};
module.exports = {
  title: 'H8IO',
  tagline: 'Scala libraries, sbt plugins and tooling',
  url: 'https://h8.io',
  baseUrl: '/',
  favicon: 'img/favicon.ico',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  headTags: [
    { tagName: 'link', attributes: { rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png' } },
    { tagName: 'link', attributes: { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/img/icon-192.png' } },
  ],
  i18n: { defaultLocale: 'en', locales: ['en'] },
  markdown: {
    // CommonMark for `.md`, MDX only for `.mdx`: braces and angle brackets in prose about Scala are not JSX.
    format: 'detect',
    hooks: { onBrokenMarkdownLinks: 'throw' },
  },
  presets: [
    [
      'classic',
      {
        docs: false,
        blog: {
          routeBasePath: '/',
          blogTitle: 'H8IO blog',
          blogDescription: 'Notes on the H8IO projects: releases, design decisions, and what comes next.',
          postsPerPage: 10,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All posts',
          showReadingTime: true,
          feedOptions: { type: ['rss', 'atom'], xslt: true, copyright: `Copyright © ${new Date().getFullYear()} H8IO` },
          onInlineAuthors: 'ignore',
          onUntruncatedBlogPosts: 'throw',
        },
        theme: { customCss: require.resolve('./src/css/custom.css') },
      },
    ],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    // The organisation's GitHub avatar, at the largest size GitHub serves (460px); the icons are scaled from it.
    image: 'img/social-card.jpg',
    metadata: [{ name: 'theme-color', content: '#cb9d59' }],
    navbar: {
      title: 'H8IO',
      logo: { alt: 'H8IO', src: 'img/logo.png', width: 32, height: 32 },
      items: [
        projectsDropdown,
        { href: 'https://github.com/h8io', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'cfg', href: 'https://cfg.h8.io' },
            { label: 'stages', href: 'https://stages.h8.io' },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Projects', to: '/projects' },
            { label: 'RSS', href: 'pathname:///rss.xml' },
            { label: 'GitHub', href: 'https://github.com/h8io' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} H8IO`,
    },
    prism: { additionalLanguages: ['java', 'scala'] },
  },
};
