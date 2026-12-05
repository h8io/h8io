// The projects, in the groups the navbar's Projects dropdown and the /projects page both show. CommonJS, because
// docusaurus.config.js reads it too.
//
// One entry per public, maintained repository of the organisation (a private one would link to a 404). `docs` is set
// only where the project has a site of its own, `store` only where it is published to a marketplace; every entry links
// to its repository.
const groups = [
  {
    title: 'Libraries',
    projects: [
      {
        name: 'cfg',
        repo: 'cfg',
        docs: 'https://cfg.h8.io',
        text: 'Loads YAML, HOCON, JSON, .properties and Psi into one tree, each node knowing its path and where in the source it came from.',
      },
      {
        name: 'stages',
        repo: 'stages',
        docs: 'https://stages.h8.io',
        text: 'An experimental library for building pipelines out of steps that can evolve as they run.',
      },
      {
        name: 'xi',
        repo: 'xi',
        text: 'Xi, a query language.',
      },
      {
        name: 'reflect',
        repo: 'reflect',
        text: 'Reflection utilities for Scala, built for the needs of Xi.',
      },
      {
        name: 'typesafe-config-yaml',
        repo: 'typesafe-config-yaml',
        text: 'YAML 1.2 parsing and includes for Typesafe Config, without replacing the existing HOCON workflow.',
      },
    ],
  },
  {
    title: 'sbt plugins',
    projects: [
      {
        name: 'sbt-scoverage-summary',
        repo: 'sbt-scoverage-summary',
        text: 'Scoverage summaries for pull request comments, with per-metric thresholds and a coverage gate.',
      },
      {
        name: 'sbt-testkit',
        repo: 'sbt-testkit',
        text: 'Test support that ships with a library rather than inside it.',
      },
      {
        name: 'sbt-dependencies',
        repo: 'sbt-dependencies',
        text: 'State a version once for a family of artifacts that has to move together.',
      },
    ],
  },
  {
    title: 'Tooling',
    projects: [
      {
        name: 'Psi for IntelliJ IDEA',
        repo: 'psi-idea-plugin',
        store: {label: 'JetBrains Marketplace', href: 'https://plugins.jetbrains.com/plugin/36555-psi-configuration'},
        text: 'Editor support for Psi, the configuration format of cfg.',
      },
      {
        name: 'Psi for VS Code',
        repo: 'psi-code-plugin',
        store: {label: 'VS Code Marketplace', href: 'https://marketplace.visualstudio.com/items?itemName=H8IO.psi'},
        text: 'Editor support for Psi in VS Code, including vscode.dev and github.dev: no Java needed.',
      },
      {
        name: 'gha',
        repo: 'gha',
        text: 'Reusable GitHub Actions workflows shared by the H8IO builds.',
      },
      {
        name: 'h8io.g8',
        repo: 'h8io.g8',
        text: 'A Giter8 template for starting a new project in the H8IO layout.',
      },
    ],
  },
];

// Where a project's name points when there is room for one link only: its own site if it has one, else its repository.
const mainLink = project => project.docs ?? `https://github.com/h8io/${project.repo}`;

// The id of a group's section on /projects, e.g. `sbt-plugins`.
const groupId = group => group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

module.exports = { groups, mainLink, groupId };
