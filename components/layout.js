import Head from "next/head"; // Meta
import styles from "styles/layout.module.scss"; // Component styles

const DESCRIPTION =
  "From 2020 to 2026, 112 people used comp.vote across 441 Compound proposals. We relayed 1,709 votes for free.";

export default function Layout({ children }) {
  return (
    <div className={styles.layout}>
      {/* Meta Setup */}
      <Head>
        {/* Meta */}
        <title>Comp.Vote</title>
        <meta name="title" content="Comp.Vote" />
        <meta name="description" content={DESCRIPTION} />

        {/* Open Graph + Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://comp.vote" />
        <meta property="og:title" content="Comp.Vote" />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content="https://comp.vote/brand/meta.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://comp.vote" />
        <meta property="twitter:title" content="Comp.Vote" />
        <meta
          property="twitter:description"
          content={DESCRIPTION}
        />
        <meta
          property="twitter:image"
          content="https://comp.vote/brand/meta.png"
        />

        {/* Favicon */}
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#00d395"
        />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#ffffff" />
      </Head>

      {/* Header */}
      <header className={styles.header}>
        <img
          src="/brand/compound-logo.svg"
          alt="Comp.Vote"
          height="30"
          width="136"
        />

        {/* Governance now runs on Snapshot */}
        <a
          href="https://snapshot.box/#/s:comp-vote.eth"
          target="_blank"
          rel="noopener noreferrer"
        >
          Vote on Snapshot
        </a>
      </header>

      {/* Page content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className={styles.footer}>
        <span>
          A project by{" "}
          <a
            href="https://twitter.com/Arr00c"
            target="_blank"
            rel="noopener noreferrer"
          >
            arr00
          </a>{" "}
          and{" "}
          <a
            href="https://twitter.com/_anishagnihotri"
            target="_blank"
            rel="noopener noreferrer"
          >
            anish
          </a>
          .
        </span>
        <nav>
          <a
            href="https://cactushq.xyz/gov/compound/proposals"
            target="_blank"
            rel="noopener noreferrer"
          >
            Past proposals
          </a>
          <a
            href="https://github.com/comp-vote/comp.vote"
            target="_blank"
            rel="noopener noreferrer"
          >
            Source code
          </a>
          <a href="mailto:help@comp.vote">help@comp.vote</a>
        </nav>
      </footer>
    </div>
  );
}
