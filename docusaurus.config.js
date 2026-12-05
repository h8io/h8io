// The landing page is `src/pages/index.js`; posts are Markdown files under `blog/`. There is no docs section: each
// project keeps its own documentation on its own subdomain (cfg.h8.io, stages.h8.io), and the landing links there.
module.exports = {
  title: 'H8IO',
  tagline: 'Scala libraries, sbt plugins and tooling',
  url: 'https://h8.io',
  baseUrl: '/',
  favicon: 'img/favicon.svg',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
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
          routeBasePath: 'blog',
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
    navbar: {
      title: 'H8IO',
      items: [
        { to: '/#projects', label: 'Projects', position: 'left' },
        { to: '/blog', label: 'Blog', position: 'left' },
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
            { label: 'Blog', to: '/blog' },
            { label: 'RSS', href: 'pathname:///blog/rss.xml' },
            { label: 'GitHub', href: 'https://github.com/h8io' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} H8IO`,
    },
    prism: { additionalLanguages: ['java', 'scala'] },
  },
};
