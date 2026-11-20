import { useState } from "react";

const bookingLink = "mailto:stargazerjosie@gmail.com?subject=Booking%20a%20session%20with%20Josie";

const services = [
  {
    number: "01",
    eyebrow: "In person · The Netherlands",
    title: "Face-to-face reading",
    description:
      "A personal session for clarity around your life path, career, love, relationships or spiritual journey.",
    duration: "30–60 min",
    price: "€77",
  },
  {
    number: "02",
    eyebrow: "Worldwide · Video",
    title: "Online reading",
    description:
      "Meet one-to-one by video call, or receive a thoughtful pre-recorded reading to revisit in your own time.",
    duration: "From 1 min",
    price: "From €7",
  },
  {
    number: "03",
    eyebrow: "Online or in person",
    title: "Meditation",
    description:
      "Learn to ground, breathe and listen within through a private or small-group guided meditation.",
    duration: "Tailored to you",
    price: "On request",
  },
];

function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          <span className="wordmark-star" aria-hidden="true">
            ✦
          </span>
          Josie Stargazer
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Main navigation">
          <a href="#sessions" onClick={closeMenu}>
            Sessions
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
          <a className="nav-cta" href={bookingLink} onClick={closeMenu}>
            Book a session <ExternalArrow />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <img
          className="hero-image"
          src="/images/josie-hero.jpg"
          alt="Josie Stargazer in warm natural light"
        />
        <div className="hero-shade" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-content">
          <p className="kicker light">Intuitive guidance · Meditation · Clarity</p>
          <h1>
            Come home
            <br />
            <em>to yourself.</em>
          </h1>
          <p className="hero-intro">
            Personal readings and meditations that bring clarity, perspective and positive energy to
            your path.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href={bookingLink}>
              Book your session <ExternalArrow />
            </a>
            <a className="text-link light" href="#sessions">
              Explore sessions <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-note">
          <span>Online worldwide</span>
          <span>In person in NL</span>
        </div>
      </section>

      <section className="intro-section" aria-label="Introduction">
        <div className="intro-mark" aria-hidden="true">
          ✦
        </div>
        <p className="kicker">A little space to pause</p>
        <h2>
          You already carry the answers.
          <br />
          <em>Sometimes, you just need a mirror.</em>
        </h2>
        <p className="intro-copy">
          Together we create a calm, open space for whatever is moving in your life. With intuition,
          cards and grounded guidance, Josie helps you see your next step more clearly.
        </p>
      </section>

      <section className="services-section" id="sessions">
        <div className="section-heading">
          <div>
            <p className="kicker">Ways to connect</p>
            <h2>Choose your session</h2>
          </div>
          <p>
            Each session is a personal conversation — warm, practical and shaped around what you
            need now.
          </p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-number">{service.number}</div>
              <div className="service-main">
                <p className="kicker">{service.eyebrow}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="service-meta">
                <div>
                  <span>Duration</span>
                  <strong>{service.duration}</strong>
                </div>
                <div>
                  <span>Investment</span>
                  <strong>{service.price}</strong>
                </div>
              </div>
              <a className="circle-link" href={bookingLink} aria-label={`Book ${service.title}`}>
                <ExternalArrow />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-section">
        <div className="feature-image-wrap">
          <img src="/images/reading.jpg" alt="A quiet intuitive reading surrounded by nature" />
          <div className="feature-badge">
            <span aria-hidden="true">✦</span>
            <small>Optional ritual</small>
            <strong>Stones · Oils · Music</strong>
          </div>
        </div>
        <div className="feature-content">
          <p className="kicker light">More than a reading</p>
          <h2>
            Make space for
            <br />
            <em>what wants to emerge.</em>
          </h2>
          <p>
            Your questions can touch on life path, soul mission, work, love or spiritual growth. For
            in-person sessions, you may add a small ritual with stones, minerals, candles, oils and
            music.
          </p>
          <div className="feature-price">
            <span>Ritual add-on</span>
            <strong>€7</strong>
          </div>
          <a className="button button-outline" href={bookingLink}>
            Ask Josie a question <ExternalArrow />
          </a>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-copy">
          <p className="kicker">Meet your guide</p>
          <h2>
            Hi, I’m Josie.
            <br />
            <em>Intuitive, guide and stargazer.</em>
          </h2>
          <p className="large-copy">
            My work is about returning to what is real: your breath, your inner knowing and the
            quiet wisdom underneath the noise.
          </p>
          <p>
            I blend intuitive messages, cards and meditation with a grounded, compassionate
            approach. No fixed answers — just honest perspective and a little more light for the
            road ahead.
          </p>
          <a
            className="text-link"
            href="https://www.instagram.com/josiestargazer/"
            target="_blank"
            rel="noreferrer"
          >
            Follow @josiestargazer <ExternalArrow />
          </a>
        </div>
        <div className="about-image-wrap">
          <div className="portrait-frame">
            <img src="/images/josie-portrait.jpg" alt="Portrait of Josie Stargazer" />
          </div>
          <p className="hand-note">Trust the timing</p>
        </div>
      </section>

      <section className="testimonial" aria-label="Reflection">
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>
          Clarity doesn’t always arrive as an answer.
          <br />
          Sometimes it arrives as <em>peace.</em>
        </blockquote>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-glow" />
        <p className="kicker light">Ready when you are</p>
        <h2>
          Let’s look at the stars
          <br />
          <em>together.</em>
        </h2>
        <p>
          Tell me a little about what’s on your mind and which kind of session feels right. I’ll
          reply personally with the next available moments.
        </p>
        <a className="button button-light" href={bookingLink}>
          stargazerjosie@gmail.com <ExternalArrow />
        </a>
      </section>

      <footer>
        <a className="wordmark footer-wordmark" href="#top">
          <span className="wordmark-star" aria-hidden="true">
            ✦
          </span>
          Josie Stargazer
        </a>
        <p>Intuitive readings & meditation · The Netherlands & worldwide</p>
        <div className="footer-links">
          <a href="https://www.instagram.com/josiestargazer/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={bookingLink}>Email</a>
          <span>© 2026</span>
        </div>
      </footer>
    </main>
  );
}
