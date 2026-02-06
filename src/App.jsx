import './App.css';

const featureCards = [
  'Discover Talent',
  'Onboard Fast',
  'Top Vetted Experts',
  'Flexible Models',
  'Start in 10 Minutes',
  'Scale On Demand',
];

const serviceCards = [
  'AI Engineer',
  'Frontend Developer',
  'Backend Developer',
  'QA Engineer',
  'DevOps Engineer',
  'Product Designer',
];

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <div className="hero__left">
          <p className="tag">Home Without Login</p>
          <h1>
            Get On-Demand Tech &amp; Software Experts in <span>Just 10 Minutes</span>
          </h1>
          <p className="subtitle">
            Tell us what you need, and get matched instantly with pre-vetted specialists.
          </p>
          <div className="ctaRow">
            <button className="btn btn--primary">Hire in 10 Minutes</button>
            <button className="btn btn--ghost">View Talent Pool</button>
          </div>
        </div>
        <div className="hero__right">
          {featureCards.map((item) => (
            <article className="miniCard" key={item}>
              <h3>{item}</h3>
              <p>QuickHire verified network</p>
            </article>
          ))}
        </div>
      </header>

      <section className="strip">
        <h2>From Chaos To Selection Of Tech Talent — Zero Delays.</h2>
        <div className="pillRow">
          <span className="pill">Screened in-house</span>
          <span className="pill">Skills verified</span>
          <span className="pill">Global time zones</span>
        </div>
      </section>

      <section className="why">
        <div className="arrow" aria-hidden>
          ➜
        </div>
        <div>
          <h2>Why QuickHire?</h2>
          <ul>
            <li><strong>No Freelancers:</strong> Work with reliable, long-term contributors.</li>
            <li><strong>Full-time Employees:</strong> Dedicated experts embedded in your team.</li>
            <li><strong>Expert in 10 Minutes:</strong> Start interviews with strong candidates quickly.</li>
          </ul>
        </div>
      </section>

      <section className="resources">
        <h2>Book Your Resource</h2>
        <div className="grid">
          {serviceCards.map((item) => (
            <article className="serviceCard" key={item}>
              <p className="dot" />
              <h3>{item}</h3>
              <p>3+ years experience • pre-verified profile</p>
              <button className="linkBtn">Book Now</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
