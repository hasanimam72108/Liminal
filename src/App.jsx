import { useEffect, useState } from "react";

const archiveData = [
  {
    title: "Glassmaker Row",
    city: "Oslo",
    era: "1986 — 2021",
    descriptor: "A block of foundries, cafés, and midnight solder smoke.",
    accent: "amber",
    tags: ["sound", "light", "neon"],
    quote: "The street used to hum like a violin string wrapped in fog.",
  },
  {
    title: "Rhinestone Docks",
    city: "Busan",
    era: "1992 — 2018",
    descriptor:
      "Tidal warehouses where fishmongers traded in gossip and sea mist.",
    accent: "cyan",
    tags: ["water", "trade", "memory"],
    quote: "Every night the cranes sounded like a choir lifting off the pier.",
  },
  {
    title: "Cinder Arcade",
    city: "Mexico City",
    era: "1978 — 2024",
    descriptor:
      "A maze of ticket booths, tin ceilings, and late-night dancers.",
    accent: "coral",
    tags: ["crowd", "cinema", "dust"],
    quote: "The walls remembered every song ever played under a single bulb.",
  },
];

const stats = [
  { value: "18K", label: "sound clips archived" },
  { value: "342", label: "neighborhoods mapped" },
  { value: "4.9/5", label: "community rating" },
];

const method = [
  {
    number: "01",
    title: "Listen in the field",
    text: "Our scouts record the ambient choreography of a place: footsteps, gulls, radios, doors, wind, and weather.",
  },
  {
    number: "02",
    title: "Map the atmosphere",
    text: "We translate the textures into a spatial archive: scent, tone, light levels, and the exact mood of a block.",
  },
  {
    number: "03",
    title: "Keep it live",
    text: "Each archive becomes a living memory object—an interactive record for cities, families, and future generations.",
  },
];

const journal = [
  {
    title: "A train station learning to vanish",
    meta: "Field note • Ljubljana",
    body: "The old platform lights flickered like a heartbeat. We recorded the pause between announcements, the rusted announcements, the last departures before the renovation.",
  },
  {
    title: "The street that still smelled of cardamom",
    meta: "Memory log • Istanbul",
    body: "Three shops, one bakery, and an alley that changed color when the rain settled. We captured the conversation of the wet cobbles and the hum of the neighborhood before it turned into a luxury strip.",
  },
  {
    title: "An abandoned cinema with a pulse",
    meta: "Archive reel • Santiago",
    body: "Dust, velvet curtains, and a projector that kept clicking even after the last ticket sold. We preserved the silence between frames as a kind of afterimage.",
  },
];

const soundBars = [22, 34, 18, 48, 31, 52, 29, 47, 39, 24, 55, 33];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.2 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const activeArchive = archiveData[activeIndex];

  return (
    <div className="page-shell">
      <div className="bg-orb orb-one" aria-hidden="true" />
      <div className="bg-orb orb-two" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <header className="topbar reveal">
        <div className="brand" aria-label="Liminal brand">
          <span className="brand-mark">L</span>
          <span>Liminal</span>
        </div>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#archive">Archive</a>
          <a href="#method">Method</a>
          <a href="#journal">Journal</a>
          <a href="#reserve">Reserve</a>
        </nav>

        <button className="button button-secondary" type="button">
          Request a scan
        </button>
      </header>

      <main>
        <section className="hero reveal">
          <div className="hero-copy">
            <p className="eyebrow">The archive of disappearing places</p>
            <h1>We preserve the atmosphere of a place before it fades.</h1>
            <p className="hero-text">
              Liminal records the sounds, textures, and emotional weather of
              neighborhoods on the edge of change, so they remain vivid long
              after the buildings are gone.
            </p>

            <div className="hero-actions">
              <button className="button" type="button">
                See the archive
              </button>
              <button className="button button-ghost" type="button">
                Book a listening session
              </button>
            </div>

            <div className="mini-metrics" aria-label="Liminal metrics">
              {stats.map((item) => (
                <div key={item.label} className="metric">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-label="Liminal archive preview">
            <div className="floating-window">
              <div className="window-header">
                <span />
                <span />
                <span />
              </div>

              <div className="window-map">
                <div className="glow-ring" />
                <div className="map-node map-node-a" />
                <div className="map-node map-node-b" />
                <div className="map-node map-node-c" />
              </div>

              <div className="sound-panel">
                <div className="signal-copy">
                  <span>Current archive</span>
                  <strong>Glassmaker Row</strong>
                </div>
                <div className="bars" aria-hidden="true">
                  {soundBars.map((bar, index) => (
                    <span key={index} style={{ height: `${bar}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="archive" className="archive reveal">
          <div className="section-heading">
            <p className="eyebrow">Selected memories</p>
            <h2>Places with a pulse, not just a postcode.</h2>
          </div>

          <div className="archive-layout">
            <div className="archive-list" aria-label="Archive list">
              {archiveData.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  className={`archive-card ${index === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className={`tag tag-${item.accent}`}>{item.city}</span>
                  <strong>{item.title}</strong>
                  <span>{item.era}</span>
                </button>
              ))}
            </div>

            <article className="archive-detail">
              <div
                className={`detail-visual detail-${activeArchive.accent}`}
                aria-hidden="true"
              />
              <div className="detail-content">
                <div className="detail-meta">
                  <span>{activeArchive.city}</span>
                  <span>{activeArchive.era}</span>
                </div>
                <h3>{activeArchive.title}</h3>
                <p>{activeArchive.descriptor}</p>
                <div className="detail-tags">
                  {activeArchive.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <blockquote>{activeArchive.quote}</blockquote>
              </div>
            </article>
          </div>
        </section>

        <section id="method" className="method reveal">
          <div className="section-heading narrow">
            <p className="eyebrow">How the archive works</p>
            <h2>Memory is not a photo; it is a condition of the air.</h2>
          </div>

          <div className="method-grid">
            {method.map((step) => (
              <div key={step.number} className="method-card">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="journal" className="journal reveal">
          <div className="section-heading">
            <p className="eyebrow">Field journal</p>
            <h2>Fragments lifted from places before they are rewritten.</h2>
          </div>

          <div className="journal-list">
            {journal.map((entry) => (
              <article key={entry.title} className="journal-card">
                <p className="journal-meta">{entry.meta}</p>
                <h3>{entry.title}</h3>
                <p>{entry.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="reserve" className="reserve reveal">
          <div className="reserve-panel">
            <div>
              <p className="eyebrow">Reserve a listening session</p>
              <h2>
                Commission the memory of a place that still deserves to be
                heard.
              </h2>
            </div>
            <button className="button" type="button">
              Start with a brief
            </button>
          </div>
        </section>
      </main>

      <footer className="footer reveal">
        <div className="brand" aria-label="Liminal footer brand">
          <span className="brand-mark">L</span>
          <span>Liminal</span>
        </div>
        <p>Designing living memory for cities in motion.</p>
      </footer>
    </div>
  );
}
