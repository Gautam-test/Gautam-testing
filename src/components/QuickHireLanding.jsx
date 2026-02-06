const roles = [
  'AI Engineer',
  'Developer',
  'Quality Assurance',
  'Designer',
  'Security Engineer',
  'DevOps Engineer',
  'Content Writer',
  'IT Support Engineer',
  'CRM Developer'
];

const highlights = [
  '500+ vetted professionals',
  'Enterprise-grade support',
  'Secure contract management'
];

export default function QuickHireLanding() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">QuickHire</div>

        <nav className="nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#book">Book Your Resource</a>
          <a href="#how">How It Works</a>
        </nav>

        <div className="header-actions">
          <label className="search" htmlFor="search">
            <span>🔍</span>
            <input id="search" type="text" placeholder="Search for Developer" />
          </label>
          <button className="btn-outline">Sign In</button>
        </div>
      </header>

      <main className="hero-layout">
        <section className="hero-copy">
          <h1>
            Fast Execution With Complete <span>Peace of Mind</span>
          </h1>
          <p>
            QuickHire helps you hire verified, full-time professionals who can start immediately,
            guided by a committed Project Manager to ensure smooth delivery.
          </p>

          <div className="cta-row">
            <button className="btn-primary">Hire in 10 Minutes</button>
            <button className="btn-secondary">How It works</button>
          </div>

          <div className="highlights">
            {highlights.map((item) => (
              <p key={item}>✳ {item}</p>
            ))}
          </div>
        </section>

        <section className="talent-card">
          <h2>
            Discover The <span>Tech Talent</span> You Need
          </h2>
          <p className="subtitle">Availability Are Based On Indian Standard Time (IST)</p>

          <div className="roles-grid">
            {roles.map((role) => (
              <article key={role} className="role-item">
                <div className="role-icon">⌁</div>
                <h3>{role}</h3>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
