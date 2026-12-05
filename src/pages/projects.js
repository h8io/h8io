import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import { groups, groupId } from '@site/src/data/projects';
import styles from './projects.module.css';

function Project({ name, repo, docs, store, text }) {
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

export default function Projects() {
  return (
    <Layout title="Projects" description="H8IO projects: Scala libraries, sbt plugins and developer tooling.">
      <main className="container margin-vert--xl">
        <Heading as="h1">Projects</Heading>
        <p className={styles.lead}>Open-source Scala libraries, sbt plugins and developer tooling.</p>
        {groups.map(group => (
          // Heading registers its id with the anchor checker, so links to /projects#<group> are checked at build.
          <section key={group.title} className={styles.group}>
            <Heading as="h2" id={groupId(group)}>{group.title}</Heading>
            <div className={styles.grid}>
              {group.projects.map(project => <Project key={project.repo} {...project} />)}
            </div>
          </section>
        ))}
      </main>
    </Layout>
  );
}
