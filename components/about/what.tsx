/* eslint-disable @next/next/no-img-element */
export default function What() {
  return (
<section className="backing band-dark" id="backing" aria-labelledby="backing-title">
      <div className="container backing-grid">
        <div>
          <p className="eyebrow ruled">The backing</p>
          <h2 id="backing-title" tabIndex={-1}>Backed by physical gold.</h2>
          <p className="section-intro">Krapa Gold is backed by physical gold held in bank custody. We check reserves against recorded customer holdings.</p>
          <button className="action action-outline" type="button" data-review="Learn about backing">Learn about backing</button>
        </div>
        <ul className="backing-points">
          <li><img src="/krapa/backing.png" alt="" /><div><h3>Physical backing</h3><p>Backed by physical gold.</p></div></li>
          <li><img src="/krapa/custody.png" alt="" /><div><h3>Bank custody</h3><p>Held in bank custody.</p></div></li>
          <li><img src="/krapa/reserve.png" alt="" /><div><h3>Reserve checks</h3><p>Physical gold held in reserve against customer holdings.</p></div></li>
        </ul>
      </div>
    </section>
  );
}

