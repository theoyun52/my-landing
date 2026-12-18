import content from './content.js'
import './App.css'
import Waitlist from './components/Waitlist.jsx'

function ArrowIcon() {
  return (
    <span className="arrow-icon" aria-hidden="true">
      ↗
    </span>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">
            h
          </span>
          {content.brand}
        </a>
        <nav className="site-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href={content.updates.actionHref}>
            {content.hero.action}
            <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section section-shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href={content.hero.actionHref}>
              {content.hero.action}
              <ArrowIcon />
            </a>
            <div className="hero-note">
              <span className="note-line" aria-hidden="true" />
              <span>{content.footer}</span>
            </div>
          </div>

          <div
            className="hero-visual"
            role="img"
            aria-label={content.hero.visualLabel}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="price-card">
              <div className="price-card-heading">
                <span className="chart-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 17.5 9 12l3.5 3.5L20 7" />
                    <path d="M14.5 7H20v5.5" />
                  </svg>
                </span>
                <span>{content.hero.chartLabel}</span>
                <span className="status-dot" aria-hidden="true" />
              </div>
              <svg className="price-chart" viewBox="0 0 420 166" aria-hidden="true">
                <path className="chart-grid" d="M0 26H420M0 78H420M0 130H420" />
                <path className="chart-area" d="M0 123C35 116 38 87 76 94S119 119 151 93 203 44 235 62s51 24 77 5 54-22 72-13 22-18 36-32v144H0Z" />
                <path className="chart-line" d="M0 123C35 116 38 87 76 94S119 119 151 93 203 44 235 62s51 24 77 5 54-22 72-13 22-18 36-32" />
                <circle className="chart-point" cx="420" cy="22" r="6" />
              </svg>
              <p className="chart-caption">{content.hero.chartCaption}</p>
            </div>
            <div className="ingredient-card">
              <div className="ingredient-art" aria-hidden="true">
                <span className="produce tomato" />
                <span className="produce onion" />
                <span className="produce rice" />
              </div>
              <div className="ingredient-labels">
                {content.hero.ingredients.map((ingredient) => (
                  <span key={ingredient}>{ingredient}</span>
                ))}
              </div>
            </div>
            <span className="visual-spark spark-one" aria-hidden="true">✳</span>
            <span className="visual-spark spark-two" aria-hidden="true">✳</span>
          </div>
          <span className="hero-decoration decoration-one" aria-hidden="true" />
          <span className="hero-decoration decoration-two" aria-hidden="true" />
        </section>

        <section className="content-section problem-section" id={content.problem.id}>
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">{content.problem.eyebrow}</p>
              <h2>{content.problem.title}</h2>
              <p>{content.problem.description}</p>
            </div>
            <div className="problem-grid">
              {content.problem.items.map((item, index) => (
                <article className="problem-card" key={item}>
                  <span className="card-index">0{index + 1}</span>
                  <span className={`problem-symbol problem-symbol-${index + 1}`} aria-hidden="true">
                    {['↗', '◷', '−'][index]}
                  </span>
                  <h3>{item}</h3>
                  <span className="card-accent" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section solution-section" id={content.solution.id}>
          <div className="section-shell solution-layout">
            <div className="section-heading">
              <p className="eyebrow">{content.solution.eyebrow}</p>
              <h2>{content.solution.title}</h2>
              <p>{content.solution.description}</p>
            </div>
            <div className="steps-list">
              {content.solution.items.map((item, index) => (
                <article className="step-card" key={item.title}>
                  <span className="step-number">0{index + 1}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span className="step-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id={content.faq.id}>
          <div className="section-shell solution-layout">
            <div className="section-heading">
              <p className="eyebrow">{content.faq.eyebrow}</p>
              <h2>{content.faq.title}</h2>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section benefits-section" id={content.benefits.id}>
          <div className="section-shell benefits-layout">
            <div className="section-heading">
              <p className="eyebrow">{content.benefits.eyebrow}</p>
              <h2>{content.benefits.title}</h2>
              <p>{content.benefits.description}</p>
            </div>
            <ul className="benefit-list">
              {content.benefits.items.map((item, index) => (
                <li key={item}>
                  <span className="benefit-check" aria-hidden="true">
                    {['01', '02', '03'][index]}
                  </span>
                  <span>{item}</span>
                  <span className="benefit-arrow" aria-hidden="true">↗</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="closing-section" id={content.updates.id}>
          <div className="closing-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="closing-content">
            <p className="eyebrow">{content.updates.eyebrow}</p>
            <h2>{content.updates.title}</h2>
            <p>{content.updates.description}</p>
            <a className="button button-light" href={content.updates.actionHref}>
              {content.updates.action}
              <ArrowIcon />
            </a>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">h</span>
          {content.brand}
        </a>
        <p>{content.footer}</p>
        <a className="back-to-top" href="#top" aria-label={content.backToTopLabel}>↑</a>
      </footer>
    </>
  )
}

export default App
