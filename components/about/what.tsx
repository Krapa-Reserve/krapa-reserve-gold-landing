export default function What() {
  return (
    <section className="backing band-dark" id="backing" aria-labelledby="backing-title">
      <div className="container backing-grid">
        <div>
          <p className="eyebrow ruled">The backing</p>
          <h2 id="backing-title" tabIndex={-1}>Backed by <span>physical gold.</span></h2>
          <p className="section-intro">Krapa Gold connects digital ownership to something tangible. For every digital asset we issue, we hold real gold in reserve.</p>
          <button className="action action-outline" type="button" data-review="Learn about backing">Learn about backing</button>
        </div>
        <ul className="backing-points">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8.5 12 3l9 5.5H3Zm2.5 0V21m13-12.5V21M3 21h18M9.5 21v-7a2.5 2.5 0 0 1 5 0v7" />
            </svg>
            <div>
              <h3>Vault Custody</h3>
              <p>The physical gold is held securely by a licensed institutional custodian.</p>
            </div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s8-3 8-9V6l-8-3-8 3v6c0 6 8 9 8 9Z" />
              <path d="m8.5 11.5 2.4 2.4 4.6-4.6" />
            </svg>
            <div>
              <h3>Audited Reserves</h3>
              <p>We reconcile our gold reserves against digital assets in circulation.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
