import Layout from "components/layout"; // Layout wrapper
import Tally from "components/tally"; // Tally marks
import styles from "styles/farewell.module.scss"; // Page styles

// All-time totals from the relayer database: relayed signatures only,
// one vote per address per proposal.
const VOTES = { for: 1599, against: 84, abstain: 26 };

const CACTUS = "https://cactushq.xyz/gov";
const TOP_PROPOSALS = [
  {
    id: 46,
    title: "Add LINK Support",
    date: "May 2021",
    votes: 17,
    url: `${CACTUS}/compound/proposal/46`,
  },
  {
    id: 44,
    title: "Legacy market maintenance: WBTC and REP",
    date: "April 2021",
    votes: 15,
    url: `${CACTUS}/compound/proposal/44`,
  },
  {
    id: 45,
    title: "Add TUSD Support",
    date: "May 2021",
    votes: 15,
    url: `${CACTUS}/compound/proposal/45`,
  },
  {
    id: 50,
    title: "Close Deprecated Markets, Gas Savings",
    date: "July 2021",
    votes: 15,
    url: `${CACTUS}/compound/proposal/50`,
  },
  {
    id: 42,
    title: "Migration to Governor Bravo",
    date: "March 2021",
    votes: 14,
    // Voted on in Governor Alpha, which Cactus keeps under its own page
    url: `${CACTUS}/compound-alpha-old/proposal/42`,
  },
];

const HISTORY = [
  {
    year: "2020",
    title: "comp.vote launches",
    text: "Free voting and delegation by signature on Governor Alpha.",
  },
  {
    year: "2021",
    title: "Governor Bravo",
    text: "Abstain joins For and Against.",
  },
  {
    year: "2022",
    title: "Inside the Compound app",
    text: "comp.vote runs as a Compound III extension.",
  },
  {
    year: "2025",
    title: "New Compound Governor",
    text: "comp.vote moves to the new contract.",
  },
  {
    year: "2026",
    title: "Proposal 629",
    text: "Decisions move to Snapshot. comp.vote stops relaying.",
  },
];

export default function Home() {
  return (
    <Layout>
      <div className={styles.intro}>
        <h1>1,709 votes, gas on us.</h1>
        <div>
          <p>
            From 2020 to 2026, <b>112 people</b> used comp.vote across{" "}
            <b>441 proposals</b>. Each stroke is one vote we relayed for free.
          </p>
          <p>
            Proposal 629 moved Compound’s decisions to Snapshot, so the count
            stops here. Thank you for voting.
          </p>
        </div>
      </div>

      {/* One stroke per vote */}
      <div className={styles.votes}>
        <Choice label="For" votes={VOTES.for} className={styles.for} />
        <Choice
          label="Against"
          votes={VOTES.against}
          className={styles.against}
        />
        <Choice
          label="Abstain"
          votes={VOTES.abstain}
          className={styles.abstain}
        />
      </div>
      <p className={styles.delegations}>
        Plus <b>62</b> delegations, also relayed for free.
      </p>

      <div className={styles.lists}>
        <section>
          <h2>Most votes on one proposal</h2>
          <ul className={styles.proposals}>
            {TOP_PROPOSALS.map((p) => (
              <li key={p.id}>
                <div>
                  <h3>
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.title}
                    </a>
                  </h3>
                  <p>
                    Proposal {p.id}, {p.date}
                  </p>
                </div>
                <div className={styles.count}>
                  <Tally count={p.votes} />
                </div>
                <strong>{p.votes}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Six years of comp.vote</h2>
          <ol className={styles.history}>
            {HISTORY.map((h) => (
              <li key={h.year}>
                <time>{h.year}</time>
                <div>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Layout>
  );
}

function Choice({ label, votes, className }) {
  const count = votes.toLocaleString("en-US");

  return (
    <section className={className}>
      <h2>
        <b>{count}</b> {label}
      </h2>
      <div
        className={styles.tallies}
        role="img"
        aria-label={`${count} ${label} votes, drawn as tally marks`}
      >
        <Tally count={votes} />
      </div>
    </section>
  );
}
