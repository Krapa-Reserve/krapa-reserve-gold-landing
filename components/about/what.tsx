export default function What() {
  return (
    <section className="backing band-dark" id="backing" aria-labelledby="backing-title">
      <div className="container backing-grid">
        <div>
          <p className="eyebrow ruled">The backing</p>
          <h2 id="backing-title" tabIndex={-1}>Backed by <span>physical gold.</span></h2>
          <p className="section-intro">We keep a separate record of each customer’s gold holdings.</p>
          <button className="action action-outline" type="button" data-review="Learn about backing">Learn about backing</button>
        </div>
        <ul className="backing-points">
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9h18v-2l-9-4-9 4v2Zm2 0v10m5-10v10m4-10v10m5-10v10M3 19h18v2H3z" />
            </svg>
            <div>
              <h3>Vault Custody</h3>
              <p>The physical gold is held in bank custody.</p>
            </div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 21s8-3 8-9V6l-8-3-8 3v6c0 6 8 9 8 9Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <div>
              <h3>Audited Reserves</h3>
              <p>Each month, we compare the gold held in reserve with recorded customer holdings.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
