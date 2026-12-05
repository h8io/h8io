import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

// One entry per public, maintained repository of the organisation. `docs` is set only where the project has a site of
// its own, `store` only where it is published to a marketplace; every entry links to its repository.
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

function Project({name, repo, docs, store, text}) {
  return (
    <article className={styles.card}>
      <h3 className={styles.cardTitle}>{name}</h3>
      <p className={styles.cardText}>{text}</p>
      <div className={styles.cardLinks}>
        {docs && <Link href={docs}>Documentation</Link>}
        {store && <Link href={store.href}>{store.label}</Link>}
        <Link href={`https://github.com/h8io/${repo}`}>GitHub</Link>
      </div>
    </article>
  );
}

export default function Home() {
  // The build checks anchors only against ids it was told about; headings register theirs, a plain <main> does not.
  useBrokenLinks().collectAnchor('projects');
  return (
    <Layout description="H8IO: open-source Scala libraries, sbt plugins and developer tooling.">
      <header className={styles.hero}>
        <div className="container">
          <h1 className={styles.title}>
            <img className={styles.logo} src={useBaseUrl('/img/logo-hero.jpg')} alt="H8IO" width="460" height="460" />
          </h1>
          <p className={styles.tagline}>Open-source Scala libraries, sbt plugins and developer tooling.</p>
          <div className={styles.actions}>
            <Link className="button button--primary button--lg" to="#projects">Projects</Link>
            <Link className="button button--secondary button--outline button--lg" to="/blog">Blog</Link>
          </div>
        </div>
      </header>
      <main id="projects" className="container">
        {groups.map(group => (
          <section key={group.title} className={styles.group}>
            <h2>{group.title}</h2>
            <div className={styles.grid}>
              {group.projects.map(project => <Project key={project.repo} {...project} />)}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}
