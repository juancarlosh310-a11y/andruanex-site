import React from "react";

const services = [
  {
    title: "Physical Security Assessments",
    body: "Evaluate perimeter protection, access control, and guard operations to identify vulnerabilities.",
  },
  {
    title: "Physical Penetration Testing",
    body: "Controlled resilience testing measuring detection, delay, and response performance.",
  },
  {
    title: "Security Operations Optimization",
    body: "Improve incident reporting, escalation protocols, and operational discipline.",
  },
  {
    title: "Access Governance & Audits",
    body: "Reduce exposure through structured credential management and access control reviews.",
  },
];

const methodology = [
  {
    step: "01",
    title: "Scope",
    body: "Define objectives and operational constraints.",
  },
  {
    step: "02",
    title: "Validate",
    body: "Evaluate real-world security performance.",
  },
  {
    step: "03",
    title: "Deliver",
    body: "Provide prioritized remediation strategies.",
  },
];

const industries = [
  {
    title: "Data Centers",
    body: "Uptime-critical environments requiring layered security.",
  },
  {
    title: "Studios & Production Lots",
    body: "High-visibility campuses with complex access systems.",
  },
  {
    title: "Corporate Campuses",
    body: "Enterprise environments requiring access governance.",
  },
];

const trustItems = [
  {
    title: "Risk-Focused",
    body: "Decisions anchored in operational impact.",
  },
  {
    title: "Operational Validation",
    body: "Measure detection, delay, and response.",
  },
  {
    title: "Executive-Ready Reporting",
    body: "Clear findings for leadership teams.",
  },
];

export default function App() {
  return (
    <>
      <style>{`
        :root {
          --navy: #0b2545;
          --navy-2: #13345d;
          --charcoal: #111827;
          --charcoal-2: #1f2937;
          --white: #f8fafc;
          --silver: #cbd5e1;
          --gold: #c6a96b;
          --border: rgba(203, 213, 225, 0.14);
          --panel: rgba(17, 24, 39, 0.72);
          --panel-2: rgba(15, 23, 42, 0.78);
          --shadow: 0 20px 60px rgba(0, 0, 0, 0.28);
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background: radial-gradient(circle at top, var(--navy-2), var(--navy));
          color: var(--white);
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button,
        input,
        textarea {
          font: inherit;
        }

        .site {
          min-height: 100vh;
          color: var(--white);
          background:
            radial-gradient(circle at 15% 10%, rgba(255,255,255,0.1), transparent 26%),
            radial-gradient(circle at 85% 5%, rgba(255,255,255,0.08), transparent 24%),
            linear-gradient(180deg, rgba(255,255,255,0.02), rgba(0,0,0,0.08));
        }

        .container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        .nav {
          position: sticky;
          top: 0;
          z-index: 20;
          backdrop-filter: blur(16px);
          background: rgba(11, 37, 69, 0.72);
          border-bottom: 1px solid rgba(203, 213, 225, 0.1);
        }

        .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          min-height: 80px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          letter-spacing: 0.18em;
          white-space: nowrap;
        }

        .logo-mark {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.06));
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          color: var(--gold);
          font-weight: 800;
          letter-spacing: 0;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
          color: var(--silver);
        }

        .nav-links a {
          font-size: 14px;
          font-weight: 500;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          border: 1px solid transparent;
          padding: 14px 20px;
          min-height: 48px;
          font-weight: 600;
          transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease, color 0.2s ease;
          cursor: pointer;
        }

        .button:hover {
          transform: translateY(-1px);
        }

        .button-primary {
          background: var(--white);
          color: var(--charcoal);
        }

        .button-secondary {
          background: rgba(248, 250, 252, 0.06);
          border-color: rgba(203, 213, 225, 0.2);
          color: var(--white);
        }

        .hero {
          padding: 96px 0 72px;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.9fr;
          gap: 36px;
          align-items: center;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border-radius: 999px;
          border: 1px solid rgba(203, 213, 225, 0.18);
          background: rgba(248, 250, 252, 0.06);
          color: var(--silver);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .hero h1 {
          margin: 18px 0 0;
          font-size: clamp(42px, 6vw, 68px);
          line-height: 1.02;
          letter-spacing: -0.04em;
          max-width: 900px;
        }

        .hero p {
          margin: 20px 0 0;
          max-width: 760px;
          color: var(--silver);
          font-size: clamp(18px, 2vw, 22px);
          line-height: 1.7;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 28px;
        }

        .hero-panel {
          padding: 28px;
          border-radius: 28px;
          background: linear-gradient(180deg, rgba(17,24,39,0.8), rgba(15,23,42,0.88));
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .hero-panel-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
        }

        .hero-panel-copy {
          margin: 10px 0 0;
          color: var(--silver);
          font-size: 15px;
          line-height: 1.7;
        }

        .bullet-list {
          display: grid;
          gap: 12px;
          margin: 22px 0 0;
        }

        .bullet {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          color: var(--silver);
          font-size: 15px;
          line-height: 1.6;
        }

        .bullet-dot {
          width: 22px;
          height: 22px;
          margin-top: 1px;
          flex: 0 0 22px;
          border-radius: 999px;
          display: grid;
          place-items: center;
          background: rgba(198, 169, 107, 0.14);
          color: var(--gold);
          font-size: 12px;
          font-weight: 700;
          border: 1px solid rgba(198, 169, 107, 0.25);
        }

        .section {
          padding: 36px 0 0;
        }

        .section-block {
          padding: 84px 0;
        }

        .section-title {
          margin: 0;
          font-size: clamp(30px, 4vw, 44px);
          line-height: 1.1;
          letter-spacing: -0.03em;
        }

        .section-copy {
          margin: 14px 0 0;
          max-width: 760px;
          color: var(--silver);
          font-size: 18px;
          line-height: 1.75;
        }

        .trust {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .panel {
          border-radius: 24px;
          background: var(--panel);
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .trust-card,
        .card,
        .approach-card,
        .contact-card {
          padding: 28px;
        }

        .trust-card h3,
        .card h3,
        .approach-card h3 {
          margin: 0;
          font-size: 21px;
          line-height: 1.3;
        }

        .trust-card p,
        .card p,
        .approach-card p {
          margin: 12px 0 0;
          color: var(--silver);
          font-size: 16px;
          line-height: 1.75;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-top: 36px;
        }

        .grid.grid-3 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .approach-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
          margin-top: 36px;
        }

        .step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(198, 169, 107, 0.12);
          color: var(--gold);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.12em;
          border: 1px solid rgba(198, 169, 107, 0.22);
        }

        .approach-card h3 {
          margin-top: 18px;
        }

        .contact-wrap {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 20px;
          margin-top: 36px;
        }

        .contact-form {
          display: grid;
          gap: 14px;
        }

        .input,
        .textarea {
          width: 100%;
          border-radius: 16px;
          border: 1px solid rgba(203, 213, 225, 0.18);
          background: rgba(248, 250, 252, 0.06);
          color: var(--white);
          padding: 14px 16px;
          outline: none;
        }

        .input::placeholder,
        .textarea::placeholder {
          color: rgba(203, 213, 225, 0.76);
        }

        .textarea {
          min-height: 148px;
          resize: vertical;
        }

        .contact-meta {
          display: grid;
          gap: 12px;
          margin-top: 18px;
          color: var(--silver);
          font-size: 15px;
          line-height: 1.6;
        }

        .contact-meta strong {
          color: var(--white);
        }

        .footer {
          padding: 28px 0 48px;
          color: rgba(203, 213, 225, 0.75);
          font-size: 14px;
          text-align: center;
        }

        @media (max-width: 980px) {
          .hero-grid,
          .contact-wrap,
          .trust,
          .approach-grid,
          .grid,
          .grid.grid-3 {
            grid-template-columns: 1fr;
          }

          .nav-inner {
            flex-wrap: wrap;
            justify-content: center;
            padding: 14px 0;
          }

          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
          }

          .hero {
            padding: 72px 0 48px;
          }
        }

        @media (max-width: 640px) {
          .container {
            width: min(100% - 24px, 1180px);
          }

          .nav-links {
            gap: 16px;
          }

          .hero h1 {
            font-size: 40px;
          }

          .hero p,
          .section-copy {
            font-size: 17px;
          }

          .section-block {
            padding: 64px 0;
          }

          .trust-card,
          .card,
          .approach-card,
          .contact-card,
          .hero-panel {
            padding: 22px;
          }
        }
      `}</style>

      <div className="site">
        <header className="nav">
          <div className="container nav-inner">
            <a className="logo" href="#top">
              <img src="/LOGO.png" alt="Andruanex logo" className="logo-mark" />
              <span>ANDRUANEX</span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#services">Services</a>
              <a href="#approach">Approach</a>
              <a href="#industries">Industries</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="nav-actions">
              <a className="button button-primary" href="#contact">
                Request Assessment
              </a>
            </div>
          </div>
        </header>

        <main id="top">
          <section className="hero">
            <div className="container hero-grid">
              <div>
                <span className="eyebrow">Premium Security Consulting</span>
                <h1>Security Consulting Built for Real-World Risk</h1>
                <p>
                  Andruanex helps organizations assess, validate, and strengthen
                  physical security across people, process, and technology.
                </p>
                <div className="hero-buttons">
                  <a className="button button-primary" href="#contact">
                    Request Security Assessment
                  </a>
                  <a className="button button-secondary" href="#services">
                    View Capabilities
                  </a>
                </div>
              </div>

              <aside className="hero-panel panel">
                <h2 className="hero-panel-title">What Clients Receive</h2>
                <p className="hero-panel-copy">
                  Defensible findings, executive-ready reporting, and practical
                  remediation guidance designed for sensitive environments.
                </p>
                <div className="bullet-list">
                  {[
                    "Risk-ranked vulnerabilities",
                    "Operational performance validation",
                    "Clear remediation priorities",
                    "Leadership-ready documentation",
                  ].map((item) => (
                    <div className="bullet" key={item}>
                      <span className="bullet-dot">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </section>

          <section className="section">
            <div className="container trust">
              {trustItems.map((item) => (
                <div className="trust-card panel" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section-block" id="services">
            <div className="container">
              <h2 className="section-title">Focused Security Capabilities</h2>
              <p className="section-copy">
                Structured engagements designed to strengthen physical security
                performance across high-value and operationally sensitive sites.
              </p>
              <div className="grid">
                {services.map((service) => (
                  <article className="card panel" key={service.title}>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-block" id="approach">
            <div className="container">
              <h2 className="section-title">A Structured Security Methodology</h2>
              <p className="section-copy">
                A consulting model built to align scope, validate performance,
                and deliver actionable outcomes for leadership teams.
              </p>
              <div className="approach-grid">
                {methodology.map((item) => (
                  <article className="approach-card panel" key={item.step}>
                    <span className="step-number">{item.step}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-block" id="industries">
            <div className="container">
              <h2 className="section-title">Built for Sensitive Environments</h2>
              <p className="section-copy">
                Andruanex supports organizations operating in environments where
                resilience, discretion, and security governance matter most.
              </p>
              <div className="grid grid-3">
                {industries.map((industry) => (
                  <article className="card panel" key={industry.title}>
                    <h3>{industry.title}</h3>
                    <p>{industry.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-block" id="contact">
            <div className="container">
              <h2 className="section-title">Request a Consultation</h2>
              <p className="section-copy">
                Contact Andruanex to discuss your security objectives and
                engagement scope.
              </p>
              <div className="contact-wrap">
                <div className="contact-card panel">
                  <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <input className="input" type="text" placeholder="Name" aria-label="Name" />
                    <input className="input" type="email" placeholder="Email" aria-label="Email" />
                    <textarea className="textarea" placeholder="Message" aria-label="Message" />
                    <button className="button button-primary" type="submit">
                      Send Request
                    </button>
                  </form>
                </div>

                <aside className="contact-card panel">
                  <h3>Direct Contact</h3>
                  <div className="contact-meta">
                    <div>
                      <strong>Email:</strong> juan@andruanexgroup.com
                    </div>
                    <div>
                      <strong>Focus:</strong> Physical security consulting,
                      penetration testing, and operational risk assessment.
                    </div>
                    <div>
                      <strong>Availability:</strong> By consultation and scoped
                      engagement.
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="container">© 2026 Andruanex Group</div>
        </footer>
      </div>
    </>
  );
}
